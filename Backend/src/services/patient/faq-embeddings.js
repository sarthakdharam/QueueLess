const documentVectors = new Map();

async function embed(model, input) {
  const response = await fetch("http://127.0.0.1:11434/api/embed", {
    method: "POST",
    redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model, input }),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error("Local embedding request failed.");
  const { embeddings } = await response.json();
  if (embeddings?.length !== input.length) throw new Error("Invalid local embeddings.");
  return embeddings.map((vector) => {
    if (!Array.isArray(vector) || !vector.every(Number.isFinite))
      throw new Error("Invalid local embedding vector.");
    const length = Math.hypot(...vector);
    if (!length) throw new Error("Empty local embedding vector.");
    return vector.map((component) => component / length);
  });
}

function getDocumentVectors(model, input) {
  const key = JSON.stringify([model, input]);
  if (documentVectors.has(key)) return documentVectors.get(key);
  if (documentVectors.size >= 32) documentVectors.delete(documentVectors.keys().next().value);
  const pending = embed(model, input).catch((error) => {
    if (documentVectors.get(key) === pending) documentVectors.delete(key);
    throw error;
  });
  documentVectors.set(key, pending);
  return pending;
}

export async function retrieveSemanticFaq(model, question, sources) {
  if (!sources.length) return undefined;
  const embeddingGemma = /^embeddinggemma(?::|$)/i.test(model);
  const documents = sources.map(({ title, excerpt, search_phrases }) => embeddingGemma
    ? `title: ${title} | text: ${search_phrases.join(". ")}`
    : `${title}\n${excerpt}`);
  try {
    const [vectors, [query]] = await Promise.all([
      getDocumentVectors(model, documents),
      embed(model, [embeddingGemma ? `task: search result | query: ${question}` : question]),
    ]);
    const ranked = sources.map((source, index) => ({
      source,
      score: vectors[index].length === query.length
        ? vectors[index].reduce((sum, component, i) => sum + component * query[i], 0)
        : -1,
    })).sort((a, b) => b.score - a.score);
    const best = ranked[0];
    const runnerUp = ranked.find(({ source }) => source.slug !== best.source.slug);
    const minimumScore = embeddingGemma ? 0.40 : 0.72;
    const minimumLead = embeddingGemma ? 0.05 : 0.06;
    if (best.score < minimumScore || (runnerUp && best.score - runnerUp.score < minimumLead))
      return undefined;
    const { slug, title, excerpt } = best.source;
    return { slug, title, excerpt, strategy: "semantic", score: best.score };
  } catch {
    return undefined;
  }
}
