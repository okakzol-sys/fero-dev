import { useState } from "react";
import { ShoppingBag, Layers, Boxes, BellRing, ChartSpline, Plus } from "lucide-react";
import { useText, Reveal } from "./common";
import { questions } from "@/lib/faq";
export function Automation() {
  const { t } = useText();
  const steps = t(
    "Клиент оформляет заказ|Заказ поступает в систему|Остатки товаров обновляются|Владелец получает уведомление|Данные попадают в аналитику",
    "Кардар буйрутма берет|Буйрутма системага түшөт|Товарлардын калдыгы жаңыланат|Ээсине билдирме келет|Маалымат талдоого түшөт",
    "Customer places an order|The system records the order|Stock levels update|The owner gets a notification|Sales data reaches analytics",
  ).split("|");
  return (
    <section id="automation" className="wrap section" data-tag="section">
      <h2>
        {t(
          "Пусть сайт берёт рутину на себя",
          "Күнүмдүк ишти сайтка тапшырыңыз",
          "Let your website handle routine work",
        )}
      </h2>
      <p className="lead">
        {t(
          "Не нужно переписывать заказ из чата в таблицу и отдельно проверять склад. Менеджер видит, что собрать, а вы — сколько товара осталось и что продаётся лучше.",
          "Буйрутманы чаттан таблицага көчүрүп, кампаны өзүнчө текшерүүнүн кереги жок. Менеджер керектүү товарды, ал эми сиз калдыктарды жана эң өтүмдүү товарларды көрөсүз.",
          "Skip copying orders from chat into spreadsheets and checking stock separately. Staff see what to pack, while you can track remaining stock and bestsellers.",
        )}
      </p>
      <ol className="flow">
        {[ShoppingBag, Layers, Boxes, BellRing, ChartSpline].map((Icon, i) => (
          <li key={i} style={{ "--i": i } as React.CSSProperties}>
            <span>
              <Icon />
            </span>
            <b>{steps[i]}</b>
          </li>
        ))}
      </ol>
    </section>
  );
}
export function Process() {
  const { t } = useText();
  const steps = t(
    "Обсуждение задачи|Определение стоимости и сроков|Создание структуры|Разработка дизайна|Программирование|Тестирование|Запуск и передача доступов",
    "Маселени талкуулоо|Бааны жана мөөнөттү аныктоо|Түзүмүн түзүү|Дизайнды иштеп чыгуу|Программалоо|Тестирлөө|Ишке киргизүү жана кирүү укуктарын өткөрүү",
    "Project discussion|Budget and timeline|Information architecture|Interface design|Development|Testing|Launch and handover",
  ).split("|");
  return (
    <section id="process" className="section duo wrap" data-tag="section">
      <h2>{t("Этапы работы", "Иш этаптары", "How we work")}</h2>
      <div className="timeline">
        {steps.map((s, i) => (
          <Reveal key={i} delay={i * 0.035}>
            <span>0{i + 1}</span>
            {s}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
export function FAQ() {
  const { t, lang } = useText(),
    [open, set] = useState(-1);
  return (
    <section id="faq" className="section duo wrap" data-tag="section">
      <h2>{t("Часто задаваемые вопросы", "Көп берилген суроолор", "Frequently asked questions")}</h2>
      <div className="faq">
        {questions(lang).map(([q, a], i) => (
          <div key={i}>
            <button
              aria-expanded={open === i}
              aria-controls={"faq" + i}
              onClick={() => set(open === i ? -1 : i)}
            >
              {q}
              <Plus />
            </button>
            <div id={"faq" + i} aria-hidden={i !== open} className={open === i ? "expanded" : ""}>
              <p>{a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
