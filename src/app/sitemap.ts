import { routes } from "@/lib/seo";
import { site } from "@/content/site";
export default function sitemap() {
  return Object.keys(routes).map((p) => ({ url: new URL(p, site.url).href }));
}
