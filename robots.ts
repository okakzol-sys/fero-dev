import { origin } from "@/lib/server";
export default async function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: (await origin()) + "/sitemap.xml" };
}
