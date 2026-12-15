import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowLeft, RotateCcw, Calculator as Calc } from "lucide-react";
import { Id, packages, site, number, price, waNumber } from "@/lib/config";
import { icons, services } from "@/lib/services";
import { useText, Chat, Mark } from "./common";
const included: Partial<Record<Id, number[]>> = {
  shop: [0, 1, 2, 3, 6],
  crm: [5, 7, 9],
  app: [5],
  automation: [8, 9],
  smart: [11],
};
function Price({ id }: { id: Id }) {
  const { lang, t } = useText();
  const amount = site.prices[id];
  const reduced = useReducedMotion();
  const [value, setValue] = useState(amount ?? 0);
  useEffect(() => {
    if (!amount || reduced) {
      setValue(amount ?? 0);
      return;
    }
    const playback = animate(0, amount, {
      duration: 0.46,
      ease: "easeOut",
      onUpdate: (n) => setValue(Math.round(n)),
    });
    return () => playback.stop();
  }, [id, amount, reduced]);
  return (
    <strong className="estimate">
      {amount
        ? price(id, lang).replace(number(amount), number(value))
        : t("Рассчитывается индивидуально", "Жекече эсептелет", "Quoted individually")}
    </strong>
  );
}
export default function Calculator() {
  const { lang, t } = useText(),
    catalog = services(lang);
  const [step, setStep] = useState(0),
    [product, choose] = useState<Id>("landing"),
    [selected, setFeatures] = useState<number[]>([]),
    [material, setMaterial] = useState(0),
    [deadline, setDeadline] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const titles = t(
    "Какой продукт вам нужен?|Какие функции необходимы?|Есть ли готовые материалы?|Когда необходим запуск?|Предварительная стоимость",
    "Кандай продукт керек?|Кандай функциялар керек?|Даяр материалдар барбы?|Качан ишке киргизүү керек?|Алдын ала баа",
    "What do you need?|Which features do you need?|Do you have content ready?|When do you need to launch?|Preliminary estimate",
  ).split("|");
  const features = t(
    "Каталог товаров|Корзина|Заказы через WhatsApp|Оформление заказа на сайте|Онлайн-оплата|Личный кабинет|Админ-панель|CRM|Автоматический учёт склада|Аналитика|Несколько языков|AI-ассистент|Онлайн-запись",
    "Товарлар каталогу|Себет|WhatsApp аркылуу буйрутмалар|Сайтта буйрутма берүү|Онлайн төлөм|Жеке кабинет|Башкаруу панели|CRM|Кампаны автоматтык эсепке алуу|Талдоо|Бир нече тил|AI жардамчысы|Онлайн жазылуу",
    "Product catalogue|Cart|WhatsApp orders|Website checkout|Online payments|User account|Admin panel|CRM|Automatic stock tracking|Analytics|Multiple languages|AI assistant|Online booking",
  ).split("|");
  const materials = t(
    "Есть фотографии и тексты|Есть только фотографии|Есть только логотип|Нужно подготовить всё",
    "Сүрөттөр жана тексттер бар|Сүрөттөр гана бар|Логотип гана бар|Баарын даярдоо керек",
    "I have photos and copy|I only have photos|I only have a logo|I need everything prepared",
  ).split("|");
  const times = t(
    "Как можно скорее|В течение месяца|Не спешу",
    "Мүмкүн болушунча эрте|Бир айдын ичинде|Шашылыш эмес",
    "As soon as possible|Within a month|No rush",
  ).split("|");
  const labels = t(
    "Продукт|Функции|Материалы|Запуск",
    "Продукт|Функциялар|Материалдар|Ишке киргизүү",
    "Product|Features|Materials|Launch",
  ).split("|");
  const individual = t("Рассчитывается индивидуально", "Жекече эсептелет", "Quoted individually");
  const base = t("Базовая стоимость", "Негизги баа", "Base price");
  const subscription = t(
    "Подписка после запуска",
    "Ишке киргенден кийинки жазылуу",
    "Subscription after launch",
  );
  const isIncluded = (i: number) => included[product]?.includes(i);
  const extras = selected.filter((n) => !isIncluded(n)).map((n) => features[n]);
  const values = [
    catalog[product].name,
    selected.map((n) => features[n]).join(", ") || t("Базовый пакет", "Негизги топтом", "Base package"),
    materials[material],
    times[deadline],
  ];
  const summary = values.map((v, i) => labels[i] + " — " + v);
  const note = t(
    "Расчёт предварительный. Итог зависит от объёма задач и интеграций.",
    "Бул алдын ала эсеп. Акыркы баа иштин көлөмүнө жана интеграцияларга жараша болот.",
    "This is a preliminary estimate. Final pricing depends on scope and integrations.",
  );
  const quote = site.prices[product] === null ? individual : price(product, lang);
  const extraText = extras.length ? extras.join(", ") + " — " + individual : "";
  const message = [
    t(
      "Здравствуйте! Хочу обсудить расчёт.",
      "Саламатсызбы! Эсепти талкуулагым келет.",
      "Hi! I’d like to discuss this estimate.",
    ),
    ...summary,
    titles[4] + " — " + quote,
    extraText,
    product === "smart" ? subscription + " — " + price("smart", lang, true) : "",
  ]
    .filter(Boolean)
    .join("\n");
  function move(to: number) {
    setStep(to);
    if (box.current && box.current.getBoundingClientRect().top < 80)
      box.current.scrollIntoView({ block: "start" });
    box.current?.focus({ preventScroll: true });
  }
  function reset() {
    choose("landing");
    setMaterial(0);
    setDeadline(0);
    setFeatures([]);
    move(0);
  }
  return (
    <section className="section wrap" id="cost" data-tag="section">
      <h2>{t("Рассчитайте стоимость", "Баасын эсептеңиз", "Estimate your project")}</h2>
      <div className={"panel calculator step" + step} ref={box} tabIndex={-1}>
        <div className="calc-main">
          <div className="steps" aria-label={titles[step]}>
            {titles.map((v, i) => (
              <button
                key={i}
                disabled={i > step}
                aria-current={i === step ? "step" : undefined}
                aria-label={v}
                onClick={() => move(i)}
              />
            ))}
          </div>
          <small>
            {t("Шаг", "Кадам", "Step")} {step + 1} / 5
          </small>
          <h3 aria-live="polite">{titles[step]}</h3>
          <div key={step} className={"options " + (step > 1 ? "single" : "")}>
            {step === 0 &&
              packages.map((id) => {
                const Icon = icons[id];
                return (
                  <button key={id} aria-pressed={product === id} onClick={() => choose(id)}>
                    <Icon />
                    <span>
                      {catalog[id].name}
                      <small>{price(id, lang)}</small>
                    </span>
                    <Mark active={product === id} />
                  </button>
                );
              })}
            {step === 1 &&
              features.map((f, i) => {
                const active = selected.includes(i);
                return (
                  <button
                    key={i}
                    aria-pressed={active}
                    onClick={() =>
                      setFeatures(active ? selected.filter((n) => n !== i) : [...selected, i])
                    }
                  >
                    <Mark active={active} />
                    <span>
                      {f}
                      {isIncluded(i) && <small>{t("Включено", "Камтылган", "Included")}</small>}
                    </span>
                  </button>
                );
              })}
            {(step === 2 || step === 3) &&
              (step === 2 ? materials : times).map((text, i) => {
                const active = i === (step === 2 ? material : deadline);
                return (
                  <button
                    key={i}
                    aria-pressed={active}
                    onClick={() => (step === 2 ? setMaterial(i) : setDeadline(i))}
                  >
                    <Mark active={active} />
                    {text}
                  </button>
                );
              })}
            {step === 4 &&
              values.map((v, i) => (
                <button key={i} onClick={() => move(i)}>
                  <span>
                    <small>{labels[i]}</small>
                    {v}
                  </span>
                  <ArrowRight />
                </button>
              ))}
          </div>
          <div className="calc-nav">
            {step > 0 && (
              <button className="textlink" onClick={() => move(step - 1)}>
                <ArrowLeft size={17} />
                {t("Назад", "Артка", "Back")}
              </button>
            )}
            {step < 4 ? (
              <button className="primary btn ml-auto" onClick={() => move(step + 1)}>
                {step === 3
                  ? t("Показать расчёт", "Эсепти көрсөтүү", "View estimate")
                  : t("Далее", "Кийинки", "Next")}
                <ArrowRight size={18} />
              </button>
            ) : (
              <button className="textlink" onClick={reset}>
                <RotateCcw size={16} />
                {t("Начать заново", "Кайра баштоо", "Start over")}
              </button>
            )}
          </div>
        </div>
        <aside className="summary">
          <Calc />
          <small>{base}</small>
          <Price id={product} />
          <p>{catalog[product].name}</p>
          {site.prices[product] !== null && extraText && <p className="extra">{extraText}</p>}
          {product === "smart" && (
            <div className="extra">
              <small>{subscription}</small>
              <b>{price("smart", lang, true)}</b>
            </div>
          )}
          <p className="note">{note}</p>
          {step === 4 && (
            <>
              <Chat className="primary btn" message={message}>
                {t(
                  "Отправить расчёт в WhatsApp",
                  "Эсепти WhatsApp аркылуу жөнөтүү",
                  "Send estimate via WhatsApp",
                )}
              </Chat>
              {!waNumber && (
                <small>
                  {t(
                    "Выберите получателя в WhatsApp.",
                    "WhatsApp аркылуу алуучуну тандаңыз.",
                    "Pick the recipient in WhatsApp.",
                  )}
                </small>
              )}
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
