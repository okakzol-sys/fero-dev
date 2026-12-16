"use client";
import { useEffect, useState } from "react";
import { type Lang, tr } from "@/lib/config";
import styles from "./Analytics.module.css";

const id = "G-PVW93JG4P2";
const key = "fero-analytics-consent-v1";
const disableAnalyticsKey = `ga-disable-${id}` as const;
type Choice = "yes" | "no" | null;
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; [disableAnalyticsKey]?: boolean };
function startAnalytics() {
  const w = window as AnalyticsWindow;
  if (document.getElementById("fero-ga")) return;
  w[disableAnalyticsKey] = false;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer!.push(arguments); };
  w.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  w.gtag("js", new Date());
  w.gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false, send_page_view: false, page_location: location.origin + location.pathname });
  w.gtag("event", "page_view", { page_location: location.origin + location.pathname, page_referrer: document.referrer ? new URL(document.referrer).origin : "" });
  const script = document.createElement("script");
  script.id = "fero-ga";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);
}
function stopAnalytics() {
  const w = window as AnalyticsWindow;
  w[disableAnalyticsKey] = true;
  w.gtag?.("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${location.hostname}; SameSite=Lax`;
  }
}
export default function Analytics({ initial }: { initial: Lang }) {
  const [lang, setLang] = useState(initial);
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const t = tr(lang);
  useEffect(() => {
    const sync = () => { const l = document.documentElement.lang; setLang(l === "ky" || l === "en" ? l : "ru"); };
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    sync();
    try {
      const stored = localStorage.getItem(key);
      if (stored === "yes" || stored === "no") { setChoice(stored); if (stored === "yes") startAnalytics(); }
      else setOpen(true);
    } catch { setOpen(true); }
    setReady(true);
    return () => observer.disconnect();
  }, []);
  function choose(value: "yes" | "no") {
    try { localStorage.setItem(key, value); } catch {}
    if (value === "yes") startAnalytics();
    else { stopAnalytics(); if (choice === "yes") { location.reload(); return; } }
    setChoice(value);
    setOpen(false);
  }
  if (!ready) return null;
  return <aside className={styles.root} aria-label={t("Настройки cookies", "Cookie жөндөөлөрү", "Cookie preferences")}>
    {open ? <div className={styles.panel}>
      <strong>{t("Аналитические cookies", "Аналитикалык cookie файлдары", "Analytics cookies")}</strong>
      <p>{t("С вашего согласия Google Analytics измеряет посещаемость. Отказ не ограничивает работу сайта.", "Макулдугуңуз менен Google Analytics сайтка кирүүлөрдү өлчөйт. Баш тартуу сайттын ишин чектебейт.", "With your consent, Google Analytics measures visits. Declining does not limit site functionality.")} <a href="/cookies">{t("Подробнее", "Толук маалымат", "Learn more")}</a></p>
      <div className={styles.actions}><button type="button" onClick={() => choose("no")}>{t("Отклонить", "Баш тартуу", "Decline")}</button><button type="button" onClick={() => choose("yes")}>{t("Разрешить", "Уруксат берүү", "Allow")}</button></div>
    </div> : <button className={styles.settings} type="button" onClick={() => setOpen(true)}>{t("Настройки cookies", "Cookie жөндөөлөрү", "Cookie preferences")}</button>}
  </aside>;
}
