import type { MetadataRoute } from "next";
import { getMergedPosts } from "@/lib/cms";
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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const posts = await getMergedPosts();
  return [
    ...pages.map((path) => ({
      url: `${SITE_URL}${path || "/"}`,
      lastModified: path === "/gunsmithing/" ? new Date("2026-12-28") : now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/${post.slug}/`,
      lastModified: new Date(post.modified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
