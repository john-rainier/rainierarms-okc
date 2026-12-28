import postsData from "@/content/posts.json";

export type BlogCategory = {
  name: string;
  slug: string;
};

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  date: string;
  modified: string;
  excerpt: string;
  contentHtml: string;
  featuredImage: string;
  categories: BlogCategory[];
  tags: BlogCategory[];
};

const posts = postsData as BlogPost[];

export function getAllPosts(): BlogPost[] {
  return posts;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getPostBySlug(slug);
  if (!current) return posts.slice(0, limit);
  const currentCats = new Set(current.categories.map((c) => c.slug));
  const scored = posts
    .filter((post) => post.slug !== slug)
    .map((post) => ({
      post,
      score: post.categories.filter((c) => currentCats.has(c.slug)).length,
    }))
    .sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date));
  return scored.slice(0, limit).map((item) => item.post);
}

export function formatPostDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Chicago",
  }).format(new Date(iso));
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function stripFeaturedImageFromHtml(html: string, featuredImage: string): string {
  if (!html || !featuredImage) return html;

  const src = escapeRegExp(featuredImage);
  let next = html.replace(new RegExp(`<img\\b[^>]*\\bsrc=["']${src}["'][^>]*/?>`, "gi"), "");

  next = next.replace(
    /<div class="gallery-col col"[\s\S]*?(?=<div class="gallery-col col"|$)/gi,
    (block) => (block.includes(featuredImage) && !/<img\b/i.test(block) ? "" : block),
  );
  next = next.replace(
    /<p>\s*<div class="img has-hover[\s\S]*?<\/style>\s*<\/div>/gi,
    (block) => (/<img\b/i.test(block) ? block : ""),
  );
  next = next.replace(/<a\b[^>]*>\s*<\/a>/gi, "");
  next = next.replace(/<figure\b[^>]*>\s*(?:<figcaption\b[^>]*>[\s\S]*?<\/figcaption>)?\s*<\/figure>/gi, "");
  next = next.replace(/<p\b[^>]*>\s*<\/p>/gi, "");
  next = next.replace(/<h([1-6])\b[^>]*>\s*<\/h\1>/gi, "");

  return next;
}
