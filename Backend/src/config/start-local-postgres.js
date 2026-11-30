import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { createConnection } from "node:net";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { AppDataSource } from "./data-source.js";

function isListening(port) {
  return new Promise((resolve) => {
    const socket = createConnection({ host: "127.0.0.1", port });
    const finish = (listening) => {
      socket.destroy();
      resolve(listening);
    };
    socket.setTimeout(1000, () => finish(false));
    socket.once("connect", () => finish(true));
    socket.once("error", () => finish(false));
  });
}

const { host, port } = AppDataSource.options;
const workspacePostgres = fileURLToPath(
  new URL("../../../Database/.local-postgres/", import.meta.url),
);
const data = join(workspacePostgres, "data");
const versionFile = join(data, "PG_VERSION");

if (
  process.platform === "win32" &&
  ["127.0.0.1", "localhost"].includes(host) &&
  port === 5433 &&
  existsSync(versionFile) &&
  !(await isListening(port))
) {
  const version = readFileSync(versionFile, "utf8").trim();
  if (!/^\d+$/.test(version)) throw new Error("Invalid local PostgreSQL version.");
  const ctl = join(process.env.ProgramFiles || "C:/Program Files", "PostgreSQL", version, "bin", "pg_ctl.exe");
  const result = spawnSync(
    existsSync(ctl) ? ctl : "pg_ctl.exe",
    ["start", "-D", data, "-l", join(workspacePostgres, "postgres.log"), "-w"],
    { stdio: "inherit", windowsHide: true },
  );
  if (result.status !== 0 && !(await isListening(port))) {
    console.error(result.error?.code === "ENOENT"
      ? `PostgreSQL ${version} pg_ctl.exe was not found.`
      : "The local PostgreSQL instance could not start. See Database/.local-postgres/postgres.log.");
    process.exitCode = 1;
  }
}
