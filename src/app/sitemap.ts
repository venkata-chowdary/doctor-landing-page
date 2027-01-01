import { services } from "@/data/services";
import { siteUrl } from "@/data/site";

export default function sitemap() {
  return ["/", services.pageHref].map((path) => ({ url: new URL(path, siteUrl).href }));
}
