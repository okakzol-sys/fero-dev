import { useEffect, useState } from "react";
import { ArrowRight, X, LoaderCircle } from "lucide-react";
import { hints, localAnswer } from "@/lib/faq";
import { site } from "@/lib/config";
import { Chat, useText } from "./common";
export default function Assistant() {
  const { t, lang } = useText();
  const prompts = hints(lang);
  const [query, setQuery] = useState(""),
    [asked, setAsked] = useState(""),
    [result, setResult] = useState<string | null>(null),
    [busy, setBusy] = useState(false),
    [index, setIndex] = useState(0),
    [focus, setFocus] = useState(false);
  useEffect(() => {
    if (!focus && !query && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = setInterval(() => setIndex((i) => (i + 1) % 6), 4000);
      return () => clearInterval(id);
    }
  }, [focus, query]);
  async function ask() {
    const question = query.trim() || prompts[index];
    setAsked(question);
    setQuery(question);
    const answer = localAnswer(question, lang);
    setResult(answer);
    if (answer || !site.assistantEndpoint) return;
    setBusy(true);
    try {
      const r = await fetch(site.assistantEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, lang }),
        signal: AbortSignal.timeout(10000),
      });
      if (r.ok) {
        const data = await r.json();
        if (typeof data.answer === "string" && data.answer.trim()) setResult(data.answer);
      }
    } catch {
    } finally {
      setBusy(false);
    }
  }
  return (
    <aside className="assistant" data-tag="aside">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask();
        }}
      >
        <label htmlFor="question">
          <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
            <defs>
              <linearGradient id="star" x1="0" x2="1" y2="1">
                <stop stopColor="#e9f4ff" />
                <stop offset=".45" stopColor="#8cb0ff" />
                <stop offset="1" stopColor="#234aff" />
              </linearGradient>
            </defs>
            <path
              fill="url(#star)"
              d="M17 7C19 19 21 21 33 23Q35 24 33 25C21 27 19 29 17 41Q16 43 15 41C13 29 11 27 0 25Q-1 24 0 23C11 21 13 19 15 7Q16 5 17 7ZM33 0Q34 9 42 10Q34 11 33 20Q32 11 24 10Q32 9 33 0Z"
            />
          </svg>
          <span>
            <b>{t("Есть вопрос?", "Сурооңуз барбы?", "Have a question?")}</b>{" "}
            {t("Спросите прямо здесь", "Ушул жерден сураңыз", "Ask right here")}
          </span>
        </label>
        <div className="question">
          <input
            id="question"
            aria-describedby={query ? undefined : "hint"}
            disabled={busy}
            maxLength={500}
            autoComplete="off"
            value={query}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            onChange={(e) => setQuery(e.target.value)}
          />
          {!query && (
            <span id="hint" key={index}>
              {prompts[index]}
            </span>
          )}
          <button
            type="submit"
            className="primary"
            disabled={busy}
            aria-label={t("Спросить", "Суроо берүү", "Ask")}
          >
            {busy ? <LoaderCircle className="animate-spin" /> : <ArrowRight />}
          </button>
        </div>
      </form>
      {asked && (
        <div className="answer" role="status">
          <button
            className="close"
            onClick={() => {
              setAsked("");
              setQuery("");
            }}
            aria-label={t("Закрыть", "Жабуу", "Close")}
          >
            <X />
          </button>
          <b>{asked}</b>
          <p>
            {busy
              ? "…"
              : result ||
                t(
                  "В базе нет точного ответа. Обсудим ваш вопрос в WhatsApp?",
                  "Базада так жооп жок. WhatsApp аркылуу талкуулайлыбы?",
                  "There’s no exact match in the FAQ. Discuss your question on WhatsApp?",
                )}
          </p>
          {!busy && (
            <Chat className="textlink" message={asked}>
              WhatsApp
            </Chat>
          )}
        </div>
      )}
    </aside>
  );
}
