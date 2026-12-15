import { origin } from "@/lib/server";
import { legalRoutes } from "@/lib/legal";
export default async function sitemap() {
  const base = await origin();
  return ["/", ...legalRoutes.map((item) => `/${item}`)].map(path => ({ url: base + path }));
}
