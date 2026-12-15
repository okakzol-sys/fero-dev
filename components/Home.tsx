"use client";
import { useState, useEffect } from "react";
import { MotionConfig } from "motion/react";
import { Id, Lang, tr, waNumber, whatsapp } from "@/lib/config";
import { Locale, Whats } from "./common";
import Header from "./Header";
import Hero from "./Hero";
import Assistant from "./Assistant";
import { Services, Smart } from "./Services";
import Calculator from "./Calculator";
import Demo from "./Demo";
import { Process, FAQ, Automation } from "./Details";
import Contacts from "./Contacts";
export default function Home({ initial }: { initial: Lang }) {
  const [lang, setLang] = useState(initial);
  const [product, choose] = useState<Id | "">(""),
    [tab, go] = useState(0);
  const t = tr(lang);
  function change(l: Lang) {
    setLang(l);
    document.documentElement.lang = l;
    document.cookie = "language=" + l + "; Path=/; Max-Age=31536000; SameSite=Lax";
  }
  useEffect(() => {
    if (!matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) return;
    function move(e: PointerEvent) {
      const target = (e.target as Element).closest<HTMLElement>(".btn,.service");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--dx", String((e.clientX - rect.left) / rect.width - 0.5));
      target.style.setProperty("--dy", String((e.clientY - rect.top) / rect.height - 0.5));
    }
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);
  return (
    <Locale.Provider value={lang}>
      <MotionConfig reducedMotion="user">
        <a className="skip" href="#home">
          {t("К содержанию", "Мазмунга өтүү", "Skip to content")}
        </a>
        <Header change={change} />
        <main>
          <Hero />
          <Assistant key={lang} />
          <Services order={choose} />
          <Demo tab={tab} go={go} />
          <Smart booking={() => go(1)} />
          <Automation />
          <Calculator />
          <Process />
          <FAQ />
          <Contacts product={product} choose={choose} />
        </main>
        {waNumber && (
          <a
            href={whatsapp(
              t(
                "Здравствуйте! Хочу обсудить проект.",
                "Саламатсызбы! Долбоорду талкуулагым келет.",
                "Hi! I’d like to discuss a project.",
              ),
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="float"
          >
            <Whats size={29} />
          </a>
        )}
      </MotionConfig>
    </Locale.Provider>
  );
}
