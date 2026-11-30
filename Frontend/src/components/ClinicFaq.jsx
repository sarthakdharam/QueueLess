import { useId, useState } from "react";
import { api } from "../api/client.js";
import { useAppLanguage, useTranslate } from "../i18n.jsx";
import "./clinic-faq.css";

export default function ClinicFaq({ clinicId }) {
  const { language } = useAppLanguage();
  const t = useTranslate();
  const questionId = useId();
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function ask(event) {
    event.preventDefault();
    if (busy || question.trim().length < 3) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const { data } = await api.post(
        `/public/clinics/${clinicId}/faq`,
        { question: question.trim(), language },
        { successToast: false },
      );
      setResult(data);
    } catch (requestError) {
      setError(requestError.response?.status === 429
        ? "Too many questions. Try again in a minute."
        : "The clinic assistant is unavailable. Try again later.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <details className="clinic-faq">
      <summary>{t("Ask the clinic")}</summary>
      <form className="clinic-faq-form" onSubmit={ask}>
        <label htmlFor={questionId}>{t("Ask about hours, check-in, or clinic policies. Leave out personal details.")}</label>
        <div className="clinic-faq-controls">
          <input
            id={questionId}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            required
            maxLength={300}
            minLength={3}
            placeholder={t("What happens if I miss my turn?")}
          />
          <button className="button button-dark" disabled={busy || question.trim().length < 3}>
            {t(busy ? "Looking for an answer…" : "Ask")}
          </button>
        </div>
      </form>
      {error && <p className="form-error" role="alert">{t(error)}</p>}
      {result && (
        <div className="clinic-faq-result" aria-live="polite">
          {result.mode === "excerpt" && <strong>{t("Approved FAQ excerpt")}</strong>}
          <p>{result.answer || t("The clinic FAQ does not cover this question. Please contact reception.")}</p>
          {result.source && (
            <details>
              <summary>{t("Source")} · {result.source.title}</summary>
              <p>{result.source.excerpt}</p>
            </details>
          )}
          {import.meta.env.DEV && result.retrieval && (
            <details>
              <summary>Retrieval details</summary>
              <p>{result.retrieval.source.title}</p>
              {result.retrieval.strategy === "semantic" ? (
                <p>Semantic similarity · {result.retrieval.score.toFixed(2)}</p>
              ) : (
                <p>Matched phrase · {result.retrieval.matchedPhrase}</p>
              )}
            </details>
          )}
        </div>
      )}
    </details>
  );
}
