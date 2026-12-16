import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { price, site, tr, whatsapp, waNumber } from "@/lib/config";
import { language } from "@/lib/server";
import { servicePagePath, servicePages } from "@/lib/service-pages";

type Props = { params: Promise<{ service: string }> };

async function getService(params: Props["params"]) {
  const { service } = await params;
  return servicePages.find(({ slug }) => slug === service) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [service, lang] = await Promise.all([getService(params), language()]);
  const t = tr(lang);
  const title = `${t(...service.title)} — ${site.brand}`;
  const description = t(...service.description);
  const canonical = servicePagePath(service.slug);
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, siteName: site.brand, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ServicePage({ params }: Props) {
  const [service, lang] = await Promise.all([getService(params), language()]);
  const t = tr(lang);
  const title = t(...service.title);
  const message = t("Здравствуйте! Хочу обсудить услугу", "Саламатсызбы! Кызматты талкуулагым келет", "Hi! I’d like to discuss");
  const demoLabel = service.priceId === "shop"
    ? t("Открыть демо магазина", "Дүкөндүн демосун ачуу", "Open the store demo")
    : t("Рассказать о проекте", "Долбоор тууралуу айтып берүү", "Tell us about your project");

  return (
    <main className="legal-page wrap">
      <nav className="legal-nav" aria-label={t("Навигация по услугам", "Кызматтар боюнча багыттоо", "Service navigation")}>
        <a href="/" className="brand"><span>&lt;</span>{site.brand.toLowerCase()}<span>&gt;</span></a>
        <a href="/#services" className="textlink">{t("Все услуги", "Бардык кызматтар", "All services")}</a>
      </nav>
      <article className="panel legal-content">
        <h1>{title}</h1>
        <p>{t(...service.description)}</p>
        <section>
          <h2>{t("Что входит", "Эмне камтылат", "What’s included")}</h2>
          <p>{t(...service.scope)}</p>
        </section>
        <section>
          <h2>{t("Стоимость", "Баасы", "Pricing")}</h2>
          <p><strong>{price(service.priceId, lang)}</strong></p>
          <p>{t("Уточним стоимость после обсуждения страниц и функций.", "Барактарды жана функцияларды талкуулагандан кийин баасын тактайбыз.", "We confirm the price after discussing the pages and features.")}</p>
          <a href="/#cost">{t("Открыть калькулятор", "Калькуляторду ачуу", "Open the estimator")}</a>
        </section>
        <section>
          <h2>{t("Пример", "Мисал", "Example")}</h2>
          <p>{t(...service.example)}</p>
          <a href={service.demo}>{demoLabel}</a>
        </section>
        <section>
          <h2>{t("Обсудить проект", "Долбоорду талкуулоо", "Discuss your project")}</h2>
          {waNumber ? <a href={whatsapp(`${message} «${title}».`)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            : <a href="/#contacts">{t("Перейти к контактам", "Байланыштарга өтүү", "Open contacts")}</a>}
        </section>
      </article>
    </main>
  );
}
