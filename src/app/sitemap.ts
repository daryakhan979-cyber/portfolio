import type { MetadataRoute } from "next";
import { publications } from "@/data/profile";
import { BUILD_DATE, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/cv/", ...(publications.length ? ["/publications/"] : [])];
  return pages.map((path) => ({
    url: absoluteUrl(path),
    lastModified: BUILD_DATE,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
