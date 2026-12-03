import type { MetadataRoute } from "next";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ href: "/" }, ...nav].map((page) => ({ url: `${site.url}${page.href === "/" ? "" : page.href}`, changeFrequency: "weekly", priority: page.href === "/" ? 1 : 0.8 }));
}
