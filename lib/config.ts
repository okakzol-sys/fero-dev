export const site = {
  brand: "FERO.DEV",
  url: process.env.NEXT_PUBLIC_SITE_URL || "",
  // Use international telephone numbers. Social links must be full HTTPS URLs.
  contacts: { whatsapp: "996225412612", phone: "+996225412612", telegram: "", instagram: "" },
  prices: {
    landing: 25000,
    company: 54000,
    estate: 81000,
    shop: null,
    smart: 54000,
    crm: null,
    app: 225000,
    automation: null,
    support: 5000,
  },
  smartMonthly: 8910,
  // Optional same-origin POST endpoint receiving { question, lang } and returning { answer }.
  assistantEndpoint: "",
};
export type Id = keyof typeof site.prices;
export const ids = Object.keys(site.prices) as Id[];
export const packages: Id[] = [
  "landing",
  "company",
  "estate",
  "smart",
  "app",
  "shop",
  "crm",
  "automation",
];
export const waNumber = site.contacts.whatsapp.replace(/\D/g, "");
export function whatsapp(message: string) {
  return "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(message);
}
export type Lang = "ru" | "ky" | "en";
export const languages = { ru: "Русский", ky: "Кыргызча", en: "English" };
export const tr = (language: Lang) => (ru: string, ky: string, en: string) => ({ ru, ky, en })[language];
export const number = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
export const money = (n: number, lang: Lang) => number(n) + "\u00a0" + (lang === "en" ? "KGS" : "сом");
export function price(id: Id, lang: Lang, subscription = false) {
  const t = tr(lang);
  const amount = subscription ? site.smartMonthly : site.prices[id];
  if (amount === null) return t("Индивидуальный расчёт", "Жеке эсептелет", "Custom quote");
  return (
    t("от ", "", "from ") +
    money(amount, lang) +
    (lang === "ky" ? "дон баштап" : "") +
    (id === "support" || subscription ? t(" в месяц", " айына", " per month") : "")
  );
}
