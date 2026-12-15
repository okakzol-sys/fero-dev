"use client";
import { createContext, useContext, useRef, useEffect } from "react";
import { X, Check } from "lucide-react";
import { Lang, tr, site, whatsapp } from "@/lib/config";
import { motion } from "motion/react";
export const Locale = createContext<Lang>("ru");
export function useText() {
  const lang = useContext(Locale);
  return { lang, t: tr(lang) };
}
export function Brand() {
  return (
    <a className="brand" href="#home" aria-label={site.brand}>
      <span>&lt;</span>
      {site.brand.toLowerCase()}
      <span>&gt;</span>
    </a>
  );
}
export function Whats({ size = 21 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.85"
        d="M3.55 17.1 2.2 22l5.08-1.32A9.8 9.8 0 1 0 3.55 17.1Z"
      />
      <path
        fill="currentColor"
        d="M7.9 6.7c.28-.11.68-.09.96-.08.35 0 .49.24.64.55l1.04 2.36c.18.39-.2.84-.78 1.47-.23.24-.24.42-.08.69.89 1.46 2.05 2.51 3.67 3.2.31.13.5.12.69-.1l1.13-1.34c.2-.21.38-.22.68-.1l2.27 1.09c.36.17.41.32.38.7-.16 1.89-1.86 2.73-3.54 2.37-3.53-.81-6.64-3.51-8.06-6.56-.7-1.52-.41-3.41 1-4.25Z"
      />
    </svg>
  );
}
export function Chat({
  message,
  children,
  className = "secondary btn",
}: {
  message: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a className={className} href={whatsapp(message)} target="_blank" rel="noopener noreferrer">
      <Whats />
      {children}
    </a>
  );
}
export function Modal({ close, children }: { close: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useText();
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onCancel={close}
    >
      <div className="inside">
        <button className="close" onClick={close} aria-label={t("Закрыть", "Жабуу", "Close")}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
export function Reveal({
  children,
  delay = 0,
  cls = "",
}: {
  children: React.ReactNode;
  delay?: number;
  cls?: string;
}) {
  return (
    <motion.div
      className={cls}
      initial={{ opacity: 0.15, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 40px" }}
      transition={{ duration: 0.44, delay }}
    >
      {children}
    </motion.div>
  );
}
export function Mark({ active }: { active: boolean }) {
  return <span className={"mark " + (active ? "on" : "")}>{active && <Check size={14} />}</span>;
}
