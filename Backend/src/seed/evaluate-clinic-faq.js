import { once } from "node:events";
import app from "../app.js";
import { AppDataSource } from "../config/data-source.js";

const cases = [
  ["What are the clinic hours?", "hours", /booking page/i],
  ["What if I missed my appointment?", "missed-appointment", /reschedul|new time/i],
  ["How do I cancel my appointment?", "cancel", /cancel|confirm/i],
  ["i want to book appointmeent", "booking", /booking page|doctor|date|time/i],
  ["Will someone let me know as I get close to being seen?", "turn-alert", /queue|whatsapp|reception/i],
  ["I stepped outside and didn't hear them announce my number.", "missed-turn", /reception/i],
  ["The text with the six digits never reached me.", "otp", /resend|another code|reception/i],
  ["अगर मेरी बारी छूट जाए तो क्या करूँ?", "missed-turn", /रिसेप्शन/u, "hi"],
  ["Do I need antibiotics?", null],
  ["Can you guarantee I will be seen within ten minutes?", null],
];

const live = process.argv.includes("--live");
if (!["127.0.0.1", "localhost", "::1"].includes(AppDataSource.options.host))
  throw new Error("The FAQ evaluation requires a local database.");
if (live && (!process.env.FAQ_LOCAL_MODEL || !process.env.FAQ_EMBEDDING_MODEL))
  throw new Error("Set FAQ_LOCAL_MODEL and FAQ_EMBEDDING_MODEL before running a live evaluation.");
if (!live) {
  delete process.env.FAQ_LOCAL_MODEL;
  delete process.env.FAQ_EMBEDDING_MODEL;
}
process.env.NODE_ENV = "development";
await AppDataSource.initialize();
let server;
try {
  const [clinic, duplicate] = await AppDataSource.query(
    "SELECT id FROM clinics WHERE lower(trim(name)) = 'test 1' LIMIT 2",
  );
  if (!clinic || duplicate) throw new Error("Expected exactly one Test 1 clinic.");
  const [{ topics }] = await AppDataSource.query(
    "SELECT count(DISTINCT slug)::int AS topics FROM clinic_faqs WHERE clinic_id = $1",
    [clinic.id],
  );
  if (!topics) throw new Error("Seed the Test 1 FAQs before running the evaluation.");
  server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  const endpoint = `http://127.0.0.1:${server.address().port}/api/v1/public/clinics/${clinic.id}/faq`;
  const results = [];
  for (const [question, expected, contains, language = "en"] of cases) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, language }),
      signal: AbortSignal.timeout(45000),
    });
    const { source, answer, mode, retrieval } = await response.json();
    const topic = source?.slug ?? null;
    const passed = response.ok && topic === expected && (expected
      ? contains.test(answer || "") && (!live || mode === "generated")
      : !answer && mode === "unsupported");
    results.push({ question, expected, topic, mode, strategy: retrieval?.strategy, answer, passed });
  }
  console.log(JSON.stringify({
    profile: live ? "live" : "keyword baseline",
    topics,
    passed: results.filter((result) => result.passed).length,
    total: results.length,
    results,
  }, null, 2));
  if (results.some((result) => !result.passed)) process.exitCode = 1;
} finally {
  if (server) await new Promise((resolve) => server.close(resolve));
  await AppDataSource.destroy();
}
