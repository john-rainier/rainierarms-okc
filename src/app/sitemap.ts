import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site-config";

const pages = [
  "",
  "/showroom/",
  "/brands/",
  "/staccato/",
  "/suppressors/",
  "/ffl-transfers/",
  "/gunsmithing/",
  "/events/",
  "/about/",
  "/contact/",
  "/faq/",
  "/our-stores/",
  "/blog/",
  "/apply/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...pages.map((path) => ({
      url: `${SITE_URL}${path || "/"}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...getAllPosts().map((post) => ({
      url: `${SITE_URL}/${post.slug}/`,
      lastModified: new Date(post.modified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
