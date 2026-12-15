import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { language } from "@/lib/server";
import { site, tr, whatsapp, waNumber } from "@/lib/config";
import { legalRoutes, legalTitles, legalSections, LegalRoute } from "@/lib/legal";

type Props = { params: Promise<{ legal: string }> };
function route(value: string): LegalRoute {
  if (!legalRoutes.includes(value as LegalRoute)) notFound();
  return value as LegalRoute;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const kind = route((await params).legal);
  const title = legalTitles(await language())[kind];
  return { title: `${title} — ${site.brand}`, alternates: { canonical: `/${kind}` }, openGraph: { title, url: `/${kind}` } };
}
export default async function LegalPage({ params }: Props) {
  const kind = route((await params).legal), lang = await language(), t = tr(lang);
  const titles = legalTitles(lang);
  return <main className="legal-page wrap">
    <nav className="legal-nav" aria-label={t("Документы", "Документтер", "Legal documents")}>
      <a href="/" className="brand"><span>&lt;</span>{site.brand.toLowerCase()}<span>&gt;</span></a>
      <a href="/" className="textlink">{t("← На главную", "← Башкы бетке", "← Back to home")}</a>
    </nav>
    <article className="panel legal-content">
      <h1>{titles[kind]}</h1>
      <p className="legal-date">{t("Редакция от 15 декабря 2026 г.", "2026-жылдын 15-декабрындагы редакция", "Version: 15 December 2026")}</p>
      {legalSections(kind, lang).map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
      <section><h2>{t("Контакты", "Байланыш", "Contact")}</h2><p>{site.brand}{site.contacts.phone && <> — <a href={"tel:" + site.contacts.phone.replace(/[^\d+]/g, "")}>{site.contacts.phone}</a></>}{waNumber && <> · <a href={whatsapp(t("Вопрос о персональных данных", "Жеке маалымат боюнча суроо", "Privacy inquiry"))} target="_blank" rel="noopener noreferrer">WhatsApp</a></>}</p>{kind === "privacy" && <p><a href="https://dpa.gov.kg/" target="_blank" rel="noopener noreferrer">{t("Агентство по защите персональных данных КР", "КР жеке маалыматтарды коргоо агенттиги", "Kyrgyz data protection authority")}</a> · <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">{t("Политика WhatsApp", "WhatsApp саясаты", "WhatsApp privacy policy")}</a></p>}</section>
    </article>
    <nav className="legal-links" aria-label={t("Другие документы", "Башка документтер", "Other documents")}>{legalRoutes.map(item => <a key={item} href={`/${item}`} aria-current={item === kind ? "page" : undefined}>{titles[item]}</a>)}</nav>
  </main>;
}
