import type { MetadataRoute } from "next";
import { listedProducts, productHref } from "@/lib/catalog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/produse`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/vizita`, changeFrequency: "monthly", priority: 0.6 },
    ...listedProducts.map((p) => ({ url: `${site.url}${productHref(p.slug)}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
