import type { MetadataRoute } from "next";

const BASE = "https://www.brownanalyticsclub.org";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", "/team"].map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
