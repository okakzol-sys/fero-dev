import { useEffect, useRef, useState } from "react";
import { Lang, languages } from "@/lib/config";
import { useText, Brand } from "./common";
import { Menu, X, ChevronDown, Check, ArrowUpRight } from "lucide-react";
const anchors = ["home", "services", "smart", "automation", "cost", "process", "contacts"];
export default function Header({ change }: { change: (l: Lang) => void }) {
  const { t, lang } = useText();
  const [time, setTime] = useState("––:––"),
    [menu, setMenu] = useState(false),
    [drop, setDrop] = useState(false),
    [code, setCode] = useState(false),
    [active, setActive] = useState("home"),
    [stuck, setStuck] = useState(false);
  const header = useRef<HTMLElement>(null);
  const nav = t(
    "Главная|Услуги|Смартсайт|Автоматизация|Стоимость|Этапы работы|Контакты",
    "Башкы бет|Кызматтар|Смартсайт|Автоматташтыруу|Баасы|Иш этаптары|Байланыш",
    "Home|Services|Smart site|Automation|Pricing|Process|Contact",
  ).split("|");
  function dismiss() {
    setMenu(false);
    setDrop(false);
  }
  function toggle(value: boolean) {
    setCode(value);
    document.documentElement.classList.toggle("code", value);
    try {
      localStorage.setItem("code", String(value));
    } catch {}
  }
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Bishkek",
      hour: "2-digit",
      minute: "2-digit",
    });
    function clock() {
      setTime(format.format(new Date()));
    }
    clock();
    const timer = setInterval(clock, 10000);
    try {
      toggle(localStorage.getItem("code") === "true");
    } catch {}
    function scroll() {
      setStuck(window.scrollY > 25);
      setActive(
        anchors
          .filter(
            (a) =>
              (document.getElementById(a)?.getBoundingClientRect().top ?? 1e5) <
              window.innerHeight * 0.39,
          )
          .pop() || "home",
      );
    }
    function click(e: Event) {
      if (!header.current?.contains(e.target as Node)) dismiss();
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") dismiss();
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerdown", click);
    document.addEventListener("keydown", key);
    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerdown", click);
      document.removeEventListener("keydown", key);
    };
  }, []);
  const button = t("Обсудить проект", "Долбоорду талкуулоо", "Discuss a project");
  return (
    <header ref={header} className={stuck || menu ? "solid" : ""}>
      <div className="head flex items-center justify-between">
        <div onClick={dismiss}>
          <Brand />
        </div>
        <nav id="navigation" className={menu ? "open" : ""}>
          {anchors.map((a, i) => (
            <a
              key={a}
              aria-current={a === active ? "location" : undefined}
              href={"#" + a}
              onClick={dismiss}
            >
              {nav[i]}
            </a>
          ))}
          <a className="nav-cta" href="#contacts" onClick={dismiss}>
            {button} <ArrowUpRight size={17} />
          </a>
          <span className="mobile-time">
            {t("Бишкек", "Бишкек", "Bishkek")} · {time} GMT+6
          </span>
        </nav>
        <div className="tools flex items-center">
          <span className="clock" title={t("Бишкек", "Бишкек", "Bishkek")}>
            <i />
            {time} <span>GMT+6</span>
          </span>
          <button className="switch" role="switch" aria-checked={code} onClick={() => toggle(!code)}>
            <i />
            {t("Код", "Код", "Code")}
          </button>
          <div className="lang">
            <button
              aria-expanded={drop}
              onClick={() => {
                setDrop(!drop);
                setMenu(false);
              }}
            >
              {lang === "ky" ? "KG" : lang.toUpperCase()}
              <ChevronDown size={14} />
            </button>
            {drop && (
              <div>
                {(Object.keys(languages) as Lang[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => {
                      change(l);
                      dismiss();
                    }}
                  >
                    {languages[l]}
                    {l === lang && <Check size={16} />}
                  </button>
                ))}
              </div>
            )}
          </div>
          <a href="#contacts" className="head-cta btn" onClick={dismiss}>
            {button}
            <ArrowUpRight size={16} />
          </a>
          <button
            className="burger"
            aria-controls="navigation"
            aria-label={t("Меню", "Меню", "Menu")}
            aria-expanded={menu}
            onClick={() => {
              setMenu(!menu);
              setDrop(false);
            }}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
