import type { Metadata } from "next";
import { site, tr } from "@/lib/config";
import { language, origin } from "@/lib/server";
import "@fontsource-variable/inter";
import "./globals.css";
import Analytics from "@/components/Analytics";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await language(),
    t = tr(lang);
  const title =
    t(
      "Создание сайтов в Бишкеке и автоматизация бизнеса",
      "Бишкекте сайттарды түзүү жана бизнести автоматташтыруу",
      "Web development and business automation in Bishkek",
    ) +
    " — " +
    site.brand;
  const description = t(
    "Разработка сайтов и мобильных приложений в Бишкеке и по Кыргызстану. Закажите интернет-магазин, создание CRM или автоматизацию бизнеса. Рассчитайте стоимость онлайн.",
    "Кыргызстанда сайттарды, интернет-дүкөндөрдү, CRM жана мобилдик тиркемелерди иштеп чыгуу. Баасын онлайн эсептеңиз.",
    "Websites, online stores, CRM platforms and mobile apps for businesses in Kyrgyzstan. Explore a live demo and estimate your project.",
  );
  return {
    metadataBase: new URL(await origin()),
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: {
      title,
      description,
      siteName: site.brand,
      type: "website",
      url: "/",
      locale: { ru: "ru_KG", ky: "ky_KG", en: "en_US" }[lang],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
export default async function Layout({ children }: { children: React.ReactNode }) {
  const lang = await language();
  return (
    <html lang={lang}>
      <body>{children}<Analytics initial={lang} /></body>
    </html>
  );
}
