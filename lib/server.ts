import { headers, cookies } from "next/headers";
import { site, Lang } from "./config";
export async function language(): Promise<Lang> {
  const locale = (await cookies()).get("language")?.value;
  return locale === "ky" || locale === "en" ? locale : "ru";
}
export async function origin() {
  if (site.url) return new URL(site.url).origin;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const h = await headers();
  return (
    (h.get("x-forwarded-proto") === "http" ? "http" : "https") +
    "://" +
    (h.get("host") || "localhost:3000")
  );
}
