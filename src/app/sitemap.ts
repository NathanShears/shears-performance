import type { MetadataRoute } from "next";

import { routes, site } from "@/content/site";

/**
 * Generated from `routes` so a new page is listed the moment it is routed —
 * there is no second list to remember to update.
 *
 * `priority` and `changeFrequency` are hints Google largely ignores; they are
 * here to express intent for the crawlers that do read them.
 */
const WEIGHTS: Record<string, { priority: number; changeFrequency: "monthly" | "yearly" }> = {
  [routes.home]: { priority: 1, changeFrequency: "monthly" },
  [routes.how]: { priority: 0.9, changeFrequency: "monthly" },
  [routes.who]: { priority: 0.9, changeFrequency: "monthly" },
  [routes.contact]: { priority: 0.8, changeFrequency: "yearly" },
  [routes.about]: { priority: 0.7, changeFrequency: "yearly" },
  [routes.testimonials]: { priority: 0.6, changeFrequency: "monthly" },
  [routes.local]: { priority: 0.8, changeFrequency: "monthly" },
  [routes.anxiety]: { priority: 0.7, changeFrequency: "monthly" },
  [routes.confidence]: { priority: 0.7, changeFrequency: "monthly" },
  [routes.motivation]: { priority: 0.7, changeFrequency: "monthly" },
  [routes.focus]: { priority: 0.7, changeFrequency: "monthly" },
  [routes.privacy]: { priority: 0.3, changeFrequency: "yearly" },
};

/**
 * Date each page's content last changed, so the sitemap tells search engines
 * which pages are genuinely new. Update a route's date when its content changes.
 */
const LAST_MODIFIED: Record<string, string> = {
  [routes.home]: "2026-12-19",
  [routes.how]: "2026-12-19",
  [routes.who]: "2026-12-19",
  [routes.about]: "2026-12-19",
  [routes.testimonials]: "2026-12-19",
  [routes.contact]: "2026-12-19",
  [routes.local]: "2026-12-20",
  [routes.anxiety]: "2026-12-23",
  [routes.confidence]: "2026-12-23",
  [routes.motivation]: "2026-12-23",
  [routes.focus]: "2026-12-23",
  [routes.privacy]: "2026-12-19",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(routes).map((path) => ({
    url: new URL(path, site.meta.url).toString(),
    lastModified: new Date(LAST_MODIFIED[path] ?? "2026-12-19"),
    ...(WEIGHTS[path] ?? { priority: 0.5, changeFrequency: "monthly" as const }),
  }));
}
