import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  ShoppingBag,
  CalendarDays,
  PanelsTopLeft,
  Package,
  ChartNoAxesCombined,
  ShoppingCart,
  Plus,
  Minus,
  RotateCcw,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { money } from "@/lib/config";
import { products } from "@/lib/demo";
import { useText } from "./common";
const Chart = dynamic(() => import("./SalesChart"), {
  ssr: false,
  loading: () => <div style={{ height: 245 }} />,
});
const empty = products.map(() => 0);
const initial = products.map((p) => p.stock);
type Order = { quantities: number[]; total: number; time?: string };
const seed: Order[] = [
  { quantities: [0, 1, 0], total: products[1].cost },
  { quantities: [0, 0, 1], total: products[2].cost },
  { quantities: [1, 0, 0], total: products[0].cost },
];
const slots = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];
export default function Demo({ tab, go }: { tab: number; go: (value: number) => void }) {
  const { lang, t } = useText();
  const [basket, setBasket] = useState(empty),
    [stock, setStock] = useState(initial),
    [orders, setOrders] = useState(seed),
    [success, done] = useState(false),
    [time, setTime] = useState("");
  const tabs = t(
    "Интернет-магазин|Онлайн-запись|CRM|Склад|Аналитика",
    "Интернет-дүкөн|Онлайн жазылуу|CRM|Кампа|Талдоо",
    "Online store|Booking|CRM|Inventory|Analytics",
  ).split("|");
  const total = basket.reduce((sum, n, i) => sum + n * products[i].cost, 0);
  const sales = [0];
  for (const o of orders) if (!o.time) sales.push(sales[sales.length - 1] + o.total);
  function change(i: number, n: number) {
    done(false);
    setBasket(
      basket.map((amount, index) => (index === i ? Math.min(stock[i], Math.max(0, amount + n)) : amount)),
    );
  }
  function submit(booking = false) {
    if (booking ? !time : !total) return;
    setOrders([
      ...orders,
      booking ? { quantities: empty, total: 0, time } : { quantities: basket, total },
    ]);
    if (!booking) {
      setStock(stock.map((n, i) => n - basket[i]));
      setBasket(empty);
    }
    done(true);
    setTime("");
  }
  function reset() {
    setBasket(empty);
    setTime("");
    setOrders(seed);
    setStock(initial);
    done(false);
    go(0);
  }
  const names = t(
    "Наушники|Колонка|Смарт-часы",
    "Кулакчын|Динамик|Акылдуу саат",
    "Headphones|Speaker|Smart watch",
  ).split("|");
  const latest = orders[orders.length - 1];
  const alert = success && Boolean(latest.time) === (tab === 1) && (
    <div role="status" className="success">
      <CheckCircle size={19} />
      <span>
        {latest.time
          ? t("Запись создана", "Жазылдыңыз", "Booked") + " · " + latest.time
          : t("Заказ оформлен", "Буйрутма берилди", "Order placed") + " #" + orders.length}
      </span>
      <button onClick={() => go(2)}>
        CRM <ArrowRight size={16} />
      </button>
    </div>
  );
  return (
    <section id="demo" className="section wrap" data-tag="section">
      <div className="center">
        <span className="tag">
          <i />
          {t("Интерактивное демо", "Интерактивдүү демо", "Interactive demo")}
        </span>
        <h2>
          {t(
            "Посмотрите, как может работать ваш сайт",
            "Сайтыңыз кантип иштей аларын көрүңүз",
            "See how your website could work",
          )}
        </h2>
      </div>
      <div className="demo panel" data-tag="div">
        <div className="tabs">
          {[ShoppingBag, CalendarDays, PanelsTopLeft, Package, ChartNoAxesCombined].map((Icon, i) => (
            <button
              key={i}
              aria-pressed={i === tab}
              onClick={() => {
                go(i);
                done(false);
              }}
            >
              <Icon size={18} />
              {tabs[i]}
            </button>
          ))}
        </div>
        <div className="demo-in" key={tab}>
          {tab === 0 && (
            <div className="shop-grid">
              <div className="catalogue">
                {products.map((p, i) => (
                  <article key={p.title}>
                    <div className="item-image">
                      <Image
                        src={"/" + p.image + ".webp"}
                        width={230}
                        height={230}
                        unoptimized
                        alt={names[i]}
                      />
                    </div>
                    <small>{names[i]}</small>
                    <h3>{p.title}</h3>
                    <div className="flex items-center justify-between">
                      <b>{money(p.cost, lang)}</b>
                      <button
                        className="add primary"
                        aria-label={t("Добавить", "Кошуу", "Add") + " " + p.title}
                        onClick={() => change(i, 1)}
                        disabled={basket[i] === stock[i]}
                      >
                        <Plus size={20} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
              <div className="cart">
                <h3 className="flex items-center gap-3">
                  <ShoppingCart size={21} />
                  {t("Корзина", "Себет", "Cart")}
                </h3>
                <div className="cart-body">
                  {!total
                    ? alert || (
                        <p>
                          {t(
                            "Добавьте товар и оформите тестовый заказ. Проверьте, как изменятся CRM, склад и график.",
                            "Товар кошуп, сыноо буйрутмасын бериңиз. CRM, кампа жана график кандай өзгөрөрүн көрүңүз.",
                            "Add an item and place a test order. Check the CRM, stock and sales chart for changes.",
                          )}
                        </p>
                      )
                    : products.map(
                        (p, i) =>
                          basket[i] > 0 && (
                            <div className="row" key={i}>
                              <span>{p.title}</span>
                              <div className="counter">
                                <button aria-label={"− " + p.title} onClick={() => change(i, -1)}>
                                  <Minus size={16} />
                                </button>
                                <span>{basket[i]}</span>
                                <button
                                  aria-label={"+ " + p.title}
                                  onClick={() => change(i, 1)}
                                  disabled={basket[i] === stock[i]}
                                >
                                  <Plus size={16} />
                                </button>
                              </div>
                            </div>
                          ),
                      )}
                </div>
                <div className="row">
                  <span>{t("Итого", "Жалпы", "Total")}</span>
                  <b>{money(total, lang)}</b>
                </div>
                <button className="primary btn" onClick={() => submit()} disabled={!total}>
                  {t("Оформить тестовый заказ", "Сыноо буйрутмасын берүү", "Place test order")}
                </button>
              </div>
            </div>
          )}
          {tab === 1 && (
            <div className="booking">
              <h3>{t("Консультация · завтра", "Кеңеш алуу · эртең", "Consultation · tomorrow")}</h3>
              <p>
                {t(
                  "Выберите свободное время в Бишкеке",
                  "Бишкек убактысы боюнча бош убакытты тандаңыз",
                  "Choose a time in Bishkek",
                )}
              </p>
              <div>
                {slots.map((slot) => (
                  <button
                    key={slot}
                    aria-pressed={slot === time}
                    disabled={orders.some((o) => o.time === slot)}
                    onClick={() => {
                      setTime(slot);
                      done(false);
                    }}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              {alert || (
                <button className="primary btn" disabled={!time} onClick={() => submit(true)}>
                  {t("Записаться", "Жазылуу", "Book slot")}
                </button>
              )}
            </div>
          )}
          {tab === 2 && (
            <>
              <h3>{t("Заказы и записи", "Буйрутмалар жана жазылуулар", "Orders and appointments")}</h3>
              <div className="orders">
                {orders
                  .slice()
                  .reverse()
                  .map((o, i) => (
                    <div className="row" key={i}>
                      <span>#{orders.length - i}</span>
                      <b>
                        {o.time
                          ? t("Консультация завтра", "Эртең кеңеш алуу", "Consultation tomorrow")
                          : o.quantities
                              .map((n, j) => (n ? products[j].title + " × " + n : ""))
                              .filter(Boolean)
                              .join(", ")}
                      </b>
                      <span>{o.time || money(o.total, lang)}</span>
                      <small>
                        {i < orders.length - seed.length
                          ? t("Новая заявка", "Жаңы өтүнмө", "New request")
                          : t("Принят", "Кабыл алынды", "Accepted")}
                      </small>
                    </div>
                  ))}
              </div>
            </>
          )}
          {tab === 3 && (
            <>
              <h3>{t("Остатки товаров", "Товардын калдыгы", "Current stock")}</h3>
              {products.map((p, i) => (
                <div key={i} className="row stock">
                  <Image width={58} height={58} src={"/" + p.image + ".webp"} unoptimized alt="" />
                  <b>{p.title}</b>
                  <progress value={stock[i]} max={p.stock} />
                  <strong>
                    {stock[i]} {t("шт.", "даана", "pcs")}
                  </strong>
                </div>
              ))}
            </>
          )}
          {tab === 4 && (
            <>
              <h3>
                {t(
                  "Сумма продаж по заказам",
                  "Буйрутмалар боюнча сатуу суммасы",
                  "Cumulative sales by order",
                )}{" "}
                · {money(sales[sales.length - 1], lang)}
              </h3>
              <Chart sales={sales} />
            </>
          )}
        </div>
        <div className="demo-footer">
          <span>
            {t(
              "Тестовые данные. Без оплаты и отправки заказов.",
              "Сыноо маалыматы. Төлөм алынбайт, буйрутма жөнөтүлбөйт.",
              "Demo data only. No payments or real orders.",
            )}
          </span>
          <button onClick={reset}>
            <RotateCcw size={15} />
            {t("Сбросить", "Баштапкы абалга келтирүү", "Reset")}
          </button>
        </div>
      </div>
    </section>
  );
}
