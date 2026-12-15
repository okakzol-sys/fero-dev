import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  ChartNoAxesCombined,
  LayoutGrid,
  Users,
  Package,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Heart,
  ChevronDown,
  Signal,
  Wifi,
  BatteryFull,
  Layers,
  Smartphone,
  Palette,
  ReceiptText,
  Check,
  LockKeyhole,
} from "lucide-react";
import Image from "next/image";
import { useText, Chat } from "./common";
import { money, price, site } from "@/lib/config";
import { products } from "@/lib/demo";
function Waves() {
  return (
    <div className="cosmos" aria-hidden="true">
      <div className="grid-lines" />
      <div className="aura" />
      <svg viewBox="0 0 1600 700" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="wave">
            <stop stopColor="#2854ff" />
            <stop offset=".18" stopColor="#658dff" />
            <stop offset=".4" stopColor="#294fff" stopOpacity=".14" />
            <stop offset=".6" stopColor="#294fff" stopOpacity=".14" />
            <stop offset=".84" stopColor="#658dff" />
            <stop offset="1" stopColor="#2d5bff" />
          </linearGradient>
        </defs>
        {Array.from({ length: 42 }, (_, i) => (
          <path
            key={i}
            d={`M-50 ${238 + i * 7} C305 ${672 - i * 4} 478 ${425 + i * 5} 798 ${546 + i * 2} S1340 ${660 - i * 8} 1650 ${190 + i * 8}`}
            stroke="url(#wave)"
            strokeWidth={i % 12 === 0 ? 1.5 : 0.75}
            opacity={0.6 - i * 0.012}
          />
        ))}
        {Array.from({ length: 22 }, (_, i) => (
          <path
            key={"b" + i}
            d={`M-30 ${524 - i * 8} C375 ${302 + i * 7} 486 717 782 ${632 + i * 2} S1240 ${309 + i * 9} 1630 ${466 - i * 8}`}
            stroke="url(#wave)"
            opacity=".21"
            strokeWidth=".8"
          />
        ))}
        {Array.from({ length: 132 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 727 + 64) % 1600}
            cy={((i * i * 37) % 602) + 10}
            r={i % 8 === 0 ? 1.7 : 0.9}
            fill="#87acff"
            opacity={0.2 + (0.65 * (i % 9)) / 9}
          />
        ))}
      </svg>
      {[
        ["6%", "22%"],
        ["24%", "18%"],
        ["76%", "58%"],
        ["91%", "15%"],
        ["13%", "77%"],
        ["94%", "71%"],
      ].map(([left, top]) => (
        <i key={left} style={{ left, top }} />
      ))}
    </div>
  );
}
const curve =
  "M0 92 C10 93 9 77 19 79 S32 97 41 82 L53 68 Q59 61 66 66 T79 67 L96 44 Q100 39 107 47 L118 61 Q123 65 130 62 L151 44 Q156 39 161 44 L170 49 Q175 51 185 40 L204 16 Q208 10 216 15 L224 22 Q231 30 242 16 L255 3";
function Dashboard() {
  const { t, lang } = useText();
  return (
    <div className="monitor">
      <div className="window">
        <div className="toolbar flex items-center">
          <i />
          <i />
          <i />
          <span>
            <LockKeyhole />
            {site.brand.toLowerCase()}
          </span>
          <strong>+</strong>
        </div>
        <div className="flex">
          <div className="sidebar">
            <LayoutGrid />
            <ChartNoAxesCombined />
            <ShoppingBag />
            <Users />
            <Package />
            <Settings />
          </div>
          <div className="insights">
            <div className="flex items-center justify-between">
              <b>{t("Аналитика", "Талдоо", "Analytics")}</b>
              <small>
                {t("7 дней", "7 күн", "7 days")} <ChevronDown />
              </small>
            </div>
            <div className="plot">
              <span>{t("Выручка", "Түшүм", "Revenue")}</span>
              <div className="flex items-center">
                <strong>{money(128450, lang)}</strong>
                <em>
                  <ArrowUpRight />
                  18.4%
                </em>
              </div>
              <svg viewBox="-4 -10 264 139" className="chart" fill="none">
                <defs>
                  <linearGradient id="area" x2="0" y2="1">
                    <stop stopColor="#3365ff" stopOpacity=".7" />
                    <stop offset="1" stopColor="#345bff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[12, 42, 72, 102].map((y) => (
                  <path
                    key={y}
                    d={"M0 " + y + "h255"}
                    stroke="#515b89"
                    strokeOpacity=".52"
                    strokeDasharray="4 4"
                  />
                ))}
                <path d={curve + " V116 H0Z"} fill="url(#area)" />
                <path d={curve} stroke="#5286ff" strokeWidth="3.3" />
                <circle cx="206" cy="15" r="10" fill="#396cff66" />
                <circle cx="206" cy="15" r="5" stroke="white" strokeWidth="2" fill="#396cff" />
                {[12, 13, 14, 15, 16, 17, 18].map((n, i) => (
                  <text key={i} x={i * 40 + 2} y="125" fill="#a5adbd" fontSize="10">
                    {n}
                  </text>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="notice flex items-center">
        <span>
          <ShoppingBag />
        </span>
        <div>
          <b>{t("Новый заказ", "Жаңы буйрутма", "New order")}</b>
          <small>+ {money(products[0].cost, lang)}</small>
        </div>
        <i>
          <Check />
        </i>
      </div>
    </div>
  );
}
function Phone() {
  const { t, lang } = useText();
  return (
    <div className="phone">
      <div className="shell">
        <div className="display">
          <div className="status flex items-center justify-between">
            <b>9:41</b>
            <i />
            <span className="flex">
              <Signal />
              <Wifi />
              <BatteryFull />
            </span>
          </div>
          <div className="pnav flex items-center justify-between">
            <ArrowLeft />
            <b>{t("Каталог", "Каталог", "Catalogue")}</b>
            <Heart />
          </div>
          <div className="headset">
            <Image src="/headset.webp" alt="" width={300} height={300} priority unoptimized />
          </div>
          <div className="swatch">
            <i />
            <i />
            <i />
          </div>
          <b className="pname">{products[0].title}</b>
          <span className="pcost">{money(products[0].cost, lang)}</span>
          <div className="buy">
            <ShoppingBag />
            {t("В корзину", "Себетке", "Add to cart")}
          </div>
          <div className="homebar" />
        </div>
      </div>
      <div className="basket">
        <ShoppingCart />
        <b>1</b>
      </div>
    </div>
  );
}
export default function Hero() {
  const { t, lang } = useText();
  const benefits = t(
    "Индивидуальный дизайн|Адаптация под смартфоны|Прозрачная стоимость|Разработка под ключ",
    "Жеке дизайн|Телефонго ылайыкташтыруу|Түшүнүктүү баа|Толук иштеп чыгуу",
    "Custom design|Mobile-friendly layout|Transparent pricing|End-to-end development",
  ).split("|");
  return (
    <section
      id="home"
      className="hero"
      data-tag="section"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const el = e.currentTarget,
          rect = el.getBoundingClientRect();
        el.style.setProperty("--x", ((e.clientX - rect.left) / rect.width - 0.5).toFixed(3));
        el.style.setProperty("--y", ((e.clientY - rect.top) / rect.height - 0.5).toFixed(3));
      }}
    >
      <Waves />
      <div className="hero-in">
        <div className="intro">
          <span className="pill">
            <i />
            {t(
              "Веб-разработка и автоматизация бизнеса",
              "Веб-иштеп чыгуу жана бизнести автоматташтыруу",
              "Web development and business automation",
            )}
          </span>
          <h1 data-tag="h1">
            {t("Создаём сайты", "Бизнесиңиз үчүн", "We build websites")} <br />
            {t("и цифровые решения", "сайттарды жана санарип", "and digital solutions")} <br />
            <span className="gradient">
              {t("для вашего бизнеса", "чечимдерди түзөбүз", "for your business")}
            </span>
          </h1>
          <p>
            {t(
              "Сайты " +
                price("landing", lang) +
                ", интернет‑магазины, CRM‑системы и мобильные приложения. От разработки дизайна до полноценного запуска.",
              `Сайттар ${price("landing", lang)}, интернет-дүкөндөр, CRM системалары жана мобилдик тиркемелер. Дизайндан баштап толук ишке киргизүүгө чейин.`,
              `Websites ${price("landing", lang)}, online stores, CRM systems and mobile apps. From initial design to launch.`,
            )}
          </p>
          <div className="actions flex justify-center">
            <a href="#cost" className="primary btn">
              {t("Рассчитать стоимость", "Баасын эсептөө", "Calculate cost")}
              <ArrowRight size={20} />
            </a>
            <Chat
              message={t(
                "Здравствуйте! Хочу обсудить проект.",
                "Саламатсызбы! Долбоорду талкуулагым келет.",
                "Hello! I’d like to discuss a project.",
              )}
            >
              {t("Обсудить в WhatsApp", "WhatsApp’та талкуулоо", "Chat on WhatsApp")}
            </Chat>
          </div>
        </div>
        <a
          href="#demo"
          className="devices"
          aria-label={t(
            "Открыть интерактивное демо",
            "Интерактивдүү демону ачуу",
            "Open interactive demo",
          )}
        >
          <div aria-hidden="true">
            <Dashboard />
            <Phone />
          </div>
        </a>
        <div className="benefits flex justify-center">
          {[Palette, Smartphone, ReceiptText, Layers].map((Icon, i) => (
            <div key={i}>
              <Icon />
              {benefits[i]}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
