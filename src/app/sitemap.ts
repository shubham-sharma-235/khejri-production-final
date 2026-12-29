import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { packages } from "@/data/packages";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/tours", priority: 0.95, changeFrequency: "weekly" },
    { path: "/gallery", priority: 0.5, changeFrequency: "monthly" },
    { path: "/reviews", priority: 0.5, changeFrequency: "monthly" },
    { path: "/plan-your-trip", priority: 0.8, changeFrequency: "yearly" },
    { path: "/about", priority: 0.6, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" },
    { path: "/cancellation-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/cookie-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/image-credits", priority: 0.1, changeFrequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((r) => ({ url: `${base}${r.path === "/" ? "" : r.path}`, priority: r.priority, changeFrequency: r.changeFrequency })),
    ...packages.map((p) => ({
      url: `${base}/tours/${p.slug}`,
      priority: p.collection === "golden-triangle-tours" ? 0.85 : 0.7,
      changeFrequency: "monthly" as const,
    })),
  ];
}
