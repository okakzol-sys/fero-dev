import { FormEvent, useState } from "react";
import { servicePagePath, servicePages } from "@/lib/service-pages";
import { ArrowUp, Phone, Send, Camera, ChevronDown } from "lucide-react";
import { Id, site, ids, waNumber, whatsapp } from "@/lib/config";
import { consentText, legalRoutes, legalTitles } from "@/lib/legal";
import { services } from "@/lib/services";
import { useText, Brand, Whats } from "./common";
export default function Contacts({
  product,
  choose,
}: {
  product: Id | "";
  choose: (id: Id | "") => void;
}) {
  const { lang, t } = useText();
  const { phone, telegram, instagram } = site.contacts;
  const catalog = services(lang);
  const titles = legalTitles(lang);
  const [consent, setConsent] = useState(false);
  const [digits, setDigits] = useState(""),
    [errors, setErrors] = useState<string[]>([]);
  const labels = t(
    "Имя|Номер телефона|Сфера бизнеса|Тип сайта|Описание задачи",
    "Аты-жөнүңүз|Телефон номери|Иш чөйрөсү|Сайттын түрү|Тапшырманын сүрөттөлүшү",
    "Name|Phone number|Business sector|Website type|Project description",
  ).split("|");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const values = ["name", "phone", "sector", "product", "task"].map((k) =>
      String(data.get(k) ?? "").trim(),
    );
    const invalid = values
      .map((v, i) =>
        [
          v.length >= 2 && /\p{L}/u.test(v),
          digits.length === 9 && digits[0] !== "0",
          v.length >= 2,
          !!product,
          v.length >= 5,
        ][i]
          ? ""
          : String(i),
      )
      .filter(Boolean);
    if (!consent) invalid.push("5");
    setErrors(invalid);
    if (invalid.length) {
      form.querySelectorAll<HTMLElement>("input,select,textarea")[Number(invalid[0])].focus();
      return;
    }
    values[1] = "+996 " + digits;
    if (product) values[3] = catalog[product].name;
    const msg = [
      t(
        "Здравствуйте! Хочу обсудить проект.",
        "Саламатсызбы! Долбоорду талкуулагым келет.",
        "Hi! I’d like to discuss a project.",
      ),
      ...labels.map((v, i) => v + " — " + values[i]),
      consentText(lang),
    ].join("\n");
    window.open(whatsapp(msg), "_blank", "noopener,noreferrer");
  }
  return (
    <>
      <section id="contacts" className="section" data-tag="section">
        <div className="wrap duo">
          <div>
            <h2>
              {t("Давайте создадим сайт", "Келиңиз, бизнесиңиз үчүн", "Let’s build a website")}{" "}
              <span className="gradient">
                {t("для вашего бизнеса", "сайт түзөлү", "for your business")}
              </span>
            </h2>
            <p>
              {t(
                "Расскажите о задаче. Подготовим сообщение, которое вы сможете проверить перед отправкой.",
                "Тапшырмаңызды жазыңыз. Жөнөтөр алдында текшерүү үчүн билдирүү даярдайбыз.",
                "Tell us what you need. We’ll prepare a message for you to review before sending.",
              )}
            </p>
            <div className="social">
              {telegram && (
                <a href={telegram}>
                  <Send size={18} />
                  Telegram
                </a>
              )}
              {instagram && (
                <a href={instagram}>
                  <Camera size={18} />
                  Instagram
                </a>
              )}
              {phone && (
                <a href={"tel:" + phone.replace(/[^\d+]/g, "")}>
                  <Phone size={18} />
                  {phone}
                </a>
              )}
            </div>
          </div>
          <form
            onSubmit={submit}
            noValidate
            className="panel"
            data-tag="form"
            onChange={() => setErrors([])}
          >
            <label>
              {labels[0]}
              <input
                name="name"
                maxLength={70}
                autoComplete="name"
                required
                aria-invalid={errors.includes("0")}
              />
            </label>
            <label>
              {labels[1]}
              <span className="phone-input">
                <span>+996</span>
                <input
                  type="tel"
                  inputMode="tel"
                  name="phone"
                  autoComplete="tel-national"
                  placeholder="___ ___ ___"
                  value={digits.match(/.{1,3}/g)?.join(" ") || ""}
                  onChange={(e) => {
                    let v = e.target.value.replace(/\D/g, "");
                    if (v.startsWith("996") && v.length === 12) v = v.slice(3);
                    else if (v.length === 10 && v.startsWith("0")) v = v.slice(1);
                    setDigits(v.slice(0, 12));
                  }}
                  required
                  aria-invalid={errors.includes("1")}
                />
              </span>
            </label>
            <label>
              {labels[2]}
              <input name="sector" maxLength={100} required aria-invalid={errors.includes("2")} />
            </label>
            <label>
              {labels[3]}
              <span className="select-box">
                <span aria-hidden="true">
                  {product
                    ? catalog[product].name
                    : t("Выберите услугу", "Кызматты тандаңыз", "Choose a service")}
                </span>
                <ChevronDown size={16} />
                <select
                  aria-label={labels[3]}
                  name="product"
                  value={product}
                  required
                  onChange={(e) => choose(e.target.value as Id | "")}
                  aria-invalid={errors.includes("3")}
                >
                  <option value="" disabled>
                    {t("Выберите услугу", "Кызматты тандаңыз", "Choose a service")}
                  </option>
                  {ids.map((id) => (
                    <option key={id} value={id}>
                      {catalog[id].name}
                    </option>
                  ))}
                </select>
              </span>
            </label>
            <label>
              {labels[4]}
              <textarea
                name="task"
                maxLength={1200}
                required
                rows={4}
                aria-invalid={errors.includes("4")}
              />
            </label>
            <div className="consent-box">
              <label className="consent-label">
                <input type="checkbox" name="consent" required checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={errors.includes("5")} aria-describedby="consent-links" />
                <span>{consentText(lang)}</span>
              </label>
              <div id="consent-links"><a href="/privacy" target="_blank" rel="noopener noreferrer">{titles.privacy}</a> · <a href="/terms" target="_blank" rel="noopener noreferrer">{titles.terms}</a></div>
              {errors.includes("5") && <p role="alert">{t("Для продолжения отметьте согласие.", "Улантуу үчүн макулдукту белгилеңиз.", "Please give consent to continue.")}</p>}
            </div>
            {errors.some(error => error !== "5") && (
              <p role="alert">
                {t(
                  "Заполните отмеченные поля. Имя и сфера — от 2 символов, описание — от 5. После +996 укажите 9 цифр без начального нуля.",
                  "Белгиленген талааларды толтуруңуз. Аты жана тармагы кеминде 2, сүрөттөмө 5 белгиден турсун. +996дан кийин нөлсүз 9 сан жазыңыз.",
                  "Check the marked fields. Name and sector need 2 characters, description needs 5. Enter 9 digits after +996 without a leading zero.",
                )}
              </p>
            )}
            <button type="submit" className="primary btn">
              <Whats />
              {t(
                "Обсудить проект в WhatsApp",
                "Долбоорду WhatsApp аркылуу талкуулоо",
                "Discuss on WhatsApp",
              )}
            </button>
            {!waNumber && (
              <small>
                {t(
                  "Получателя можно выбрать в WhatsApp.",
                  "Алуучуну WhatsApp аркылуу тандаңыз.",
                  "Choose the recipient in WhatsApp.",
                )}
              </small>
            )}
          </form>
        </div>
      </section>
      <footer className="wrap">
        <Brand />
        <span>{t("Бишкек, Кыргызстан", "Бишкек, Кыргызстан", "Bishkek, Kyrgyzstan")}</span>
        <nav className="legal-links" aria-label={t("Документы", "Документтер", "Legal documents")}>
          {legalRoutes.map(item => <a key={item} href={`/${item}`}>{titles[item]}</a>)}
        </nav>
        <div className="legal-links" role="group" aria-label={t("Страницы услуг", "Кызмат барактары", "Service pages")}>
          {servicePages.map(({ slug, title }) => <a key={slug} href={servicePagePath(slug)}>{t(...title)}</a>)}
        </div>
        <a href="#home" className="textlink">
          {t("Наверх", "Жогору", "Back to top")}
          <ArrowUp size={17} />
        </a>
      </footer>
    </>
  );
}
