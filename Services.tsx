import { useState } from "react";
import { ArrowUpRight, Check, ArrowRight, Sparkles } from "lucide-react";
import { Id, ids, price } from "@/lib/config";
import { icons, services } from "@/lib/services";
import { Modal, Reveal, useText } from "./common";
function Art({ id }: { id: Id }) {
  const frame = (
    <g>
      <rect width="132" height="90" rx="9" fill="url(#panel)" stroke="#8eadff" />
      <path d="M0 16h132" stroke="#90b3ff" />
      {[10, 17, 24].map((x) => (
        <circle key={x} cx={x} cy="8" r="1.7" fill="#acc0ff" />
      ))}
    </g>
  );
  return (
    <svg className="art" viewBox="0 0 220 160" aria-hidden="true" fill="none">
      {id === "landing" && (
        <defs>
          <linearGradient id="panel" x1="0" x2="1" y2="1">
            <stop stopColor="#406fff" />
            <stop offset="1" stopColor="#0d193f" />
          </linearGradient>
          <linearGradient id="shade">
            <stop stopColor="#446fff" />
            <stop offset="1" stopColor="#1c2f70" />
          </linearGradient>
        </defs>
      )}
      {id === "landing" && (
        <g transform="translate(36 57) skewY(-14)">
          {frame}
          <rect x="12" y="28" width="49" height="6" rx="3" fill="#fff" />
          <path d="M12 44h34M12 50h40" stroke="#fff9" strokeWidth="2" />
          <rect x="12" y="62" width="31" height="12" rx="4" fill="#95b9ff" />
          <rect x="70" y="28" width="79" height="65" rx="8" fill="url(#shade)" stroke="#95b9ff" />
          <circle cx="109" cy="61" r="23" stroke="#c3d9ff" strokeWidth="7" strokeDasharray="93 5 40 7" />
        </g>
      )}
      {id === "company" && (
        <g transform="translate(22 53) skewY(-14)">
          <g opacity=".65" transform="translate(38 18)">
            {frame}
          </g>
          {frame}
          <circle cx="37" cy="51" r="20" stroke="#b3cbff" strokeWidth="1.5" />
          <ellipse cx="37" cy="51" rx="9" ry="20" stroke="#b3cbff" />
          <path d="M17 51H57M20 41H54M20 61H54" stroke="#b3cbff" />
          <path d="M68 39h48M68 48h30" strokeWidth="4" stroke="#c1d9ff" />
          <rect x="68" y="58" width="31" height="9" rx="4" fill="#6990ff" />
        </g>
      )}
      {["estate", "automation"].includes(id) &&
        [0, 1, 2].map((n) => {
          const height = id === "automation" ? 19 : [70, 42, 99][n];
          return (
            <g
              key={n}
              transform={
                id === "automation"
                  ? `translate(110 ${98 - 37 * n}) scale(1.63 1)`
                  : `translate(${59 + 52 * n} ${132 - Math.abs(1 - n) * 14 - height})`
              }
              stroke="#8eafff"
            >
              <path d={`M-28 0v${height}l28 14V14z`} fill="url(#panel)" />
              <path d={`M28 0v${height}L0 ${height + 14}V14Z`} fill="url(#shade)" />
              <path d="M-28 0 0-14 28 0 0 14Z" fill="#5c89ff" />
              {id !== "automation" &&
                Array.from({ length: Math.floor(height / 10) - 1 }, (_, i) => (
                  <path key={i} d={`M-22 ${13 + i * 10}l16 8m12 0 16-8`} opacity=".7" />
                ))}
            </g>
          );
        })}
      {id === "shop" && (
        <g transform="translate(26 10) rotate(-12 90 60)">
          <path d="M38 43H130L139 136H28Z" fill="url(#panel)" stroke="#89a8ff" strokeWidth="1.5" />
          <path d="M139 136 153 122 143 37 130 43Z" fill="#2749ab" stroke="#83a6ff" />
          <path d="M59 60V35a25 25 0 0 1 50 0V60" stroke="#b6ceff" strokeWidth="5" />
          <path d="M68 97h32M84 81v32" stroke="#b4cbff" strokeWidth="4" />
        </g>
      )}
      {id === "smart" && (
        <g>
          {[68, 54, 40].map((r) => (
            <circle cx="110" cy="80" key={r} r={r} stroke="#7296ff" opacity=".6" />
          ))}
          <path
            d="M110 10Q116 76 181 80Q116 84 110 150Q104 84 39 80Q104 76 110 10"
            fill="url(#panel)"
            stroke="#c4dcff"
          />
          <circle cx="158" cy="32" r="5" fill="#96b9ff" />
        </g>
      )}
      {id === "crm" && (
        <g transform="translate(40 50) skewY(-13)">
          {frame}
          {[1, 2, 3].map((i) => (
            <g key={i} transform={"translate(" + (i * 40 - 32) + " 27)"}>
              <rect width="34" height="52" rx="4" fill="#122761" />
              {[1, 2, 3].slice(i - 1).map((j) => (
                <rect y={4 + (j - 1) * 15} x="3" width="28" height="11" rx="3" key={j} fill="#759bff" />
              ))}
            </g>
          ))}
        </g>
      )}
      {id === "app" && (
        <g transform="translate(89 7) rotate(15)">
          <rect width="77" height="130" rx="15" fill="url(#panel)" stroke="#90afff" strokeWidth="2" />
          <path d="M25 10h27M24 121h29" stroke="#accdff" strokeWidth="4" strokeLinecap="round" />
          {[20, 49, 78].map((y) => (
            <rect key={y} y={y} x="10" width="57" height="23" rx="5" fill="#729affaa" stroke="#99bbff" />
          ))}
        </g>
      )}
      {id === "support" && (
        <g transform="rotate(-17 110 80)">
          <ellipse cx="110" cy="83" rx="71" ry="56" fill="url(#panel)" stroke="#abc6ff" />
          <circle cx="110" cy="80" r="39" fill="#0c193c" stroke="#a1beff" />
          <path d="m88 80 15 15 29-34" stroke="#719aff" strokeWidth="6" />
        </g>
      )}
    </svg>
  );
}
export function Services({ order }: { order: (id: Id) => void }) {
  const { lang, t } = useText(),
    catalog = services(lang);
  const [selected, select] = useState<Id | null>(null);
  const title = t(
    "Подписка после запуска",
    "Ишке киргенден кийинки жазылуу",
    "Subscription after launch",
  );
  return (
    <section className="wrap section" id="services" data-tag="section">
      <h2>{t("Услуги и стоимость", "Кызматтар жана баалар", "Services and pricing")}</h2>
      <div className="bento">
        {ids.map((id) => {
          const Icon = icons[id];
          return (
            <button key={id} className={"service " + id} data-tag="button" onClick={() => select(id)}>
              <span className="flex items-center justify-between">
                <span className="ico">
                  <Icon />
                </span>
                <ArrowUpRight />
              </span>
              <Art id={id} />
              <span className="service-name">{catalog[id].name}</span>
              <span className="about">{catalog[id].about}</span>
              <span className="rate">{price(id, lang)}</span>
              {id === "smart" && (
                <span className="monthly">
                  {title} — {price(id, lang, true)}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {selected && (
        <Modal close={() => select(null)}>
          <h3 id="modal-heading">{catalog[selected].name}</h3>
          <p>{catalog[selected].about}</p>
          <ul>
            {catalog[selected].features.map((f) => (
              <li key={f}>
                <Check />
                {f}
              </li>
            ))}
          </ul>
          <b className="rate">{price(selected, lang)}</b>
          {selected === "smart" && (
            <p>
              {title} — {price("smart", lang, true)}
            </p>
          )}
          <a
            className="btn primary"
            href="#contacts"
            onClick={() => {
              order(selected);
              select(null);
            }}
          >
            {t("Заказать услугу", "Кызматка буйрутма берүү", "Request this service")}
            <ArrowRight size={18} />
          </a>
        </Modal>
      )}
    </section>
  );
}
export function Smart({ booking }: { booking: () => void }) {
  const { t, lang } = useText();
  return (
    <section id="smart" className="wrap section duo" data-tag="section">
      <div>
        <span className="tag">
          <Sparkles size={16} />
          {t("Смартсайт", "Смартсайт", "Smart site")}
        </span>
        <h2>
          {t(
            "Сайт, который отвечает на вопросы",
            "Суроолорго жооп берген сайт",
            "A site that answers questions",
          )}
        </h2>
        <p>
          {t(
            "AI-ассистент сверяется с вашим каталогом, помогает выбрать товар и предлагает свободное время для записи. Вы определяете, когда передать разговор менеджеру.",
            "AI жардамчысы каталогуңуздан товар тандап, жазылууга бош убакытты сунуштайт. Маекти качан менеджерге өткөрүүнү сиз чечесиз.",
            "An AI assistant checks your catalogue, helps customers choose a product and offers available appointments. You decide when a manager takes over.",
          )}
        </p>
        <b className="rate">{price("smart", lang)}</b>
        <p className="monthly">
          {t("Подписка после запуска", "Ишке киргенден кийин жазылуу", "Subscription after launch")} —{" "}
          {price("smart", lang, true)}
        </p>
      </div>
      <Reveal cls="sample">
        <span className="flex items-center gap-2">
          <Sparkles size={18} />
          {t("Пример диалога", "Маектин мисалы", "Example conversation")}
        </span>
        <div>
          {t(
            "Можно записаться на консультацию завтра?",
            "Эртең кеңеш алууга жазылсам болобу?",
            "Can I book a consultation for tomorrow?",
          )}
        </div>
        <div>
          {t(
            "Да, есть два свободных окна. В какое время вам удобно?",
            "Ооба, эки бош убакыт бар. Кайсынысы ыңгайлуу?",
            "Yes, there are two slots available. Which time suits you?",
          )}
        </div>
        <a onClick={booking} href="#demo" className="textlink">
          {t("Попробовать в демо", "Демону колдонуп көрүү", "Try the demo")}
          <ArrowRight size={16} />
        </a>
      </Reveal>
    </section>
  );
}
