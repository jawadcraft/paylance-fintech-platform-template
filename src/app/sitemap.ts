import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { features } from "@/data/features";

const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://paylance.jawadiftikhar.com").replace(/\/$/, "");
const lastModified = new Date("2026-12-10");

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/features",
    "/pricing",
    "/security",
    "/business",
    "/resources",
    "/blog",
    "/contact",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route ? `${route}/` : "/"}`,
      lastModified,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : route === "/dashboard" ? 0.6 : 0.8,
    })),
    ...features.map((feature) => ({
      url: `${base}/features/${feature.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...blogPosts.map((post) => ({
      url: `${base}/blog/${post.slug}/`,
      lastModified: new Date(post.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
