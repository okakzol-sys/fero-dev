import { origin } from "@/lib/server";
import { legalRoutes } from "@/lib/legal";
import { servicePagePath, servicePages } from "@/lib/service-pages";

export default async function sitemap() {
  const base = await origin();
  const paths = ["/", ...servicePages.map(({ slug }) => servicePagePath(slug)), ...legalRoutes.map((item) => `/${item}`)];
  return paths.map((path) => ({ url: base + path }));
}
