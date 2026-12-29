import "server-only";

import type { PortableTextBlock } from "@portabletext/types";
import { DEFAULT_HERO_SLIDES } from "@/lib/hero-slides";
import { BUILD_GALLERY, SHOWCASE, type ShowcaseImage } from "@/lib/showcase";
import {
  STORE_EMAIL,
  STORE_HOURS,
  STORE_PHONE_DISPLAY,
  STORE_PHONE_TEL,
} from "@/lib/site-config";
import {
  HOLIDAY_BANNER_MESSAGE,
  isHolidayAnnouncement,
  isHolidayBannerActive,
} from "@/lib/holiday-banner";
import { pageMetadata } from "@/lib/metadata";
import { DEFAULT_HERO_COPY } from "@/sanity/liveContent";
import { getAllPosts, type BlogPost } from "@/lib/posts";
import { sanityFetch } from "@/sanity/lib/fetch";
import { hotspotObjectPosition, urlForImage, type SanityImage } from "@/sanity/lib/image";
import {
  EVENTS_QUERY,
  FEATURED_PHOTOS_QUERY,
  POST_SLUGS_QUERY,
  POSTS_QUERY,
  STORE_SETTINGS_QUERY,
} from "@/sanity/lib/queries";

export type StoreSettings = {
  announcementEnabled?: boolean;
  announcementMessage?: string;
  announcementLinkLabel?: string;
  announcementLinkUrl?: string;
  hoursOverride?: string;
  phoneOverride?: string;
  emailOverride?: string;
  heroEyebrowOverride?: string;
  heroHeadlineOverride?: string;
  heroSubheadlineOverride?: string;
  seo?: SeoFields | null;
};

export type SeoFields = {
  title?: string;
  description?: string;
  focusKeyword?: string;
  ogImage?: SanityImage | null;
};

export type StoreContact = {
  phoneDisplay: string;
  phoneTel: string;
  hoursDisplay: string;
  hoursShort: string;
  hoursOverridden: boolean;
  phoneOverridden: boolean;
  emailDisplay: string;
  emailOverridden: boolean;
};

export type FeaturedPhoto = {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
};

export type OkcEvent = {
  id: string;
  title: string;
  slug: string;
  dateTimeText?: string;
  summary?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  featured: boolean;
  image?: FeaturedPhoto;
  seo?: SeoFields | null;
};

export type CmsBlogPost = BlogPost & {
  author?: string;
  body?: PortableTextBlock[];
  seo?: SeoFields | null;
  source: "static" | "sanity";
};

type FeaturedPhotoDoc = {
  slot?: string;
  alt?: string;
  caption?: string;
  image?: SanityImage;
};

type EventDoc = {
  _id: string;
  title?: string;
  slug?: string;
  dateTimeText?: string;
  summary?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  featured?: boolean;
  coverImage?: SanityImage & { alt?: string };
  seo?: SeoFields | null;
};

type NewsDoc = {
  _id: string;
  title?: string;
  slug?: string;
  author?: string;
  publishedAt?: string;
  excerpt?: string;
  coverImage?: SanityImage & { alt?: string };
  body?: PortableTextBlock[];
  seo?: SeoFields | null;
};

function filled(value?: string | null): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function isDefaultHours(value?: string): boolean {
  if (!value) return true;
  return value === STORE_HOURS.display || value === STORE_HOURS.short;
}

function isDefaultPhone(value?: string): boolean {
  return !value || value === STORE_PHONE_DISPLAY;
}

function isDefaultEmail(value?: string): boolean {
  return !value || value.toLowerCase() === STORE_EMAIL.toLowerCase();
}

export function phoneToTel(display: string): string {
  const digits = display.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  if (display.trim().startsWith("+") && digits.length > 0) return `+${digits}`;
  return STORE_PHONE_TEL;
}

export async function getStoreSettings(): Promise<StoreSettings | null> {
  return sanityFetch<StoreSettings | null>(STORE_SETTINGS_QUERY);
}

export async function getStoreContact(): Promise<StoreContact> {
  const settings = await getStoreSettings();
  const phoneOverride = filled(settings?.phoneOverride);
  const hoursOverride = filled(settings?.hoursOverride);
  const emailOverride = filled(settings?.emailOverride);
  const phoneDisplay = phoneOverride ?? STORE_PHONE_DISPLAY;
  const hoursAreDefault = isDefaultHours(hoursOverride);
  const phoneIsDefault = isDefaultPhone(phoneOverride);
  const emailIsDefault = isDefaultEmail(emailOverride);
  return {
    phoneDisplay,
    phoneTel: phoneIsDefault ? STORE_PHONE_TEL : phoneToTel(phoneDisplay),
    hoursDisplay: hoursAreDefault ? STORE_HOURS.display : hoursOverride!,
    hoursShort: hoursAreDefault ? STORE_HOURS.short : hoursOverride!,
    hoursOverridden: !hoursAreDefault,
    phoneOverridden: !phoneIsDefault,
    emailDisplay: emailIsDefault ? STORE_EMAIL : emailOverride!,
    emailOverridden: !emailIsDefault,
  };
}

const LEGACY_HERO_SUBHEADLINE =
  "Rainier Arms Oklahoma City is a store built by and for firearm enthusiasts. We expanded from Washington into Oklahoma City in 2023 and opened a two-story flagship showroom near Will Rogers World Airport.";

export async function getHeroCopy(): Promise<{
  eyebrow: string;
  headline: string;
  subheadline: string;
  overridden: boolean;
}> {
  const settings = await getStoreSettings();
  const eyebrow = filled(settings?.heroEyebrowOverride);
  const headline = filled(settings?.heroHeadlineOverride);
  const rawSubheadline = filled(settings?.heroSubheadlineOverride);
  const subheadline =
    !rawSubheadline || rawSubheadline === LEGACY_HERO_SUBHEADLINE
      ? DEFAULT_HERO_COPY.subheadline
      : rawSubheadline;
  return {
    eyebrow: eyebrow ?? DEFAULT_HERO_COPY.eyebrow,
    headline: headline ?? DEFAULT_HERO_COPY.headline,
    subheadline,
    overridden: Boolean(
      (eyebrow && eyebrow !== DEFAULT_HERO_COPY.eyebrow) ||
        (headline && headline !== DEFAULT_HERO_COPY.headline) ||
        (rawSubheadline &&
          rawSubheadline !== DEFAULT_HERO_COPY.subheadline &&
          rawSubheadline !== LEGACY_HERO_SUBHEADLINE),
    ),
  };
}

export async function getAnnouncement(): Promise<{
  message: string;
  linkLabel?: string;
  linkUrl?: string;
  holiday?: boolean;
} | null> {
  if (isHolidayBannerActive()) {
    return { message: HOLIDAY_BANNER_MESSAGE, holiday: true };
  }

  const settings = await getStoreSettings();
  const message = filled(settings?.announcementMessage);
  if (!settings?.announcementEnabled || !message) return null;
  if (isHolidayAnnouncement(message)) return null;
  return {
    message,
    linkLabel: filled(settings.announcementLinkLabel),
    linkUrl: filled(settings.announcementLinkUrl),
  };
}

function toFeaturedPhoto(doc: FeaturedPhotoDoc, fallbackAlt: string): FeaturedPhoto | null {
  const src = urlForImage(doc.image);
  if (!src) return null;
  return {
    src,
    alt: filled(doc.alt) ?? fallbackAlt,
    caption: filled(doc.caption),
    objectPosition: hotspotObjectPosition(doc.image),
  };
}

export async function getFeaturedPhotoMap(): Promise<Record<string, FeaturedPhoto>> {
  const docs = (await sanityFetch<FeaturedPhotoDoc[]>(FEATURED_PHOTOS_QUERY)) ?? [];
  const map: Record<string, FeaturedPhoto> = {};
  for (const doc of docs) {
    const slot = filled(doc.slot);
    if (!slot || map[slot]) continue;
    const photo = toFeaturedPhoto(doc, "Rainier Arms OKC");
    if (photo) map[slot] = photo;
  }
  return map;
}

export function resolvePhoto(
  photos: Record<string, FeaturedPhoto>,
  slot: string,
  fallback: { src: string; alt: string },
): FeaturedPhoto {
  return photos[slot] ?? { src: fallback.src, alt: fallback.alt };
}

export function photoIdentity(src: string): string {
  const sanityAsset = src.match(/\/([a-f0-9]{40}-[^/?#]+)/i);
  if (sanityAsset) return sanityAsset[1].toLowerCase();
  return src.split("?")[0] ?? src;
}

export function takeUniquePhoto(
  used: Set<string>,
  photo: FeaturedPhoto,
  fallback: { src: string; alt: string },
): FeaturedPhoto {
  const resolvedId = photoIdentity(photo.src);
  const next =
    used.has(resolvedId) || used.has(photo.src)
      ? { src: fallback.src, alt: fallback.alt }
      : photo;
  used.add(photoIdentity(next.src));
  used.add(next.src);
  return next;
}

export function resolveGallery(photos: Record<string, FeaturedPhoto>): ShowcaseImage[] {
  return BUILD_GALLERY.map((image, index) => {
    const override = photos[`gallery-${index + 1}`];
    if (!override) return image;
    return {
      src: override.src,
      alt: override.alt,
      label: override.caption || image.label,
    };
  });
}

export async function getActiveEvents(): Promise<OkcEvent[]> {
  const docs = (await sanityFetch<EventDoc[]>(EVENTS_QUERY)) ?? [];
  return docs
    .filter((doc) => filled(doc.title) && filled(doc.slug))
    .map((doc) => {
      const imageSrc = urlForImage(doc.coverImage);
      return {
        id: doc._id,
        title: doc.title!.trim(),
        slug: doc.slug!.trim(),
        dateTimeText: filled(doc.dateTimeText),
        summary: filled(doc.summary),
        ctaLabel: filled(doc.ctaLabel),
        ctaUrl: filled(doc.ctaUrl),
        featured: Boolean(doc.featured),
        seo: doc.seo,
        image: imageSrc
          ? {
              src: imageSrc,
              alt: filled(doc.coverImage?.alt) ?? doc.title!.trim(),
              objectPosition: hotspotObjectPosition(doc.coverImage),
            }
          : undefined,
      };
    });
}

function toCmsPost(doc: NewsDoc): CmsBlogPost | null {
  const slug = filled(doc.slug);
  const title = filled(doc.title);
  if (!slug || !title) return null;
  const published = filled(doc.publishedAt) ?? new Date().toISOString();
  const imageSrc = urlForImage(doc.coverImage) ?? SHOWCASE.buildingFront.src;
  return {
    id: Number.parseInt(doc._id.replace(/\D/g, "").slice(0, 9), 10) || 0,
    slug,
    title,
    date: published,
    modified: published,
    excerpt: filled(doc.excerpt) ?? title,
    contentHtml: "",
    featuredImage: imageSrc,
    categories: [{ name: "OKC News", slug: "okc-news" }],
    tags: [],
    author: filled(doc.author),
    body: doc.body,
    seo: doc.seo,
    source: "sanity",
  };
}

export async function getSanityPosts(): Promise<CmsBlogPost[]> {
  const docs = (await sanityFetch<NewsDoc[]>(POSTS_QUERY)) ?? [];
  return docs.map(toCmsPost).filter((post): post is CmsBlogPost => post !== null);
}

export async function getMergedPosts(): Promise<CmsBlogPost[]> {
  const sanityPosts = await getSanityPosts();
  const staticPosts: CmsBlogPost[] = getAllPosts().map((post) => ({
    ...post,
    source: "static" as const,
  }));

  if (sanityPosts.length === 0) return staticPosts;

  const sanitySlugs = new Set(sanityPosts.map((post) => post.slug));
  return [...sanityPosts, ...staticPosts.filter((post) => !sanitySlugs.has(post.slug))];
}

export async function getMergedPostBySlug(slug: string): Promise<CmsBlogPost | undefined> {
  const posts = await getMergedPosts();
  return posts.find((post) => post.slug === slug);
}

export async function getMergedRelatedPosts(slug: string, limit = 3): Promise<CmsBlogPost[]> {
  const posts = await getMergedPosts();
  const current = posts.find((post) => post.slug === slug);
  if (!current) return posts.slice(0, limit);
  const currentCats = new Set(current.categories.map((category) => category.slug));
  return posts
    .filter((post) => post.slug !== slug)
    .map((post) => ({
      post,
      score: post.categories.filter((category) => currentCats.has(category.slug)).length,
    }))
    .sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date))
    .slice(0, limit)
    .map((item) => item.post);
}

export async function getSanityPostSlugs(): Promise<string[]> {
  const docs = (await sanityFetch<{ slug?: string }[]>(POST_SLUGS_QUERY)) ?? [];
  return docs.map((doc) => filled(doc.slug)).filter((slug): slug is string => Boolean(slug));
}

export function metadataWithSeo(
  base: Parameters<typeof pageMetadata>[0],
  seo?: SeoFields | null,
) {
  const title = filled(seo?.title);
  const description = filled(seo?.description);
  const image = urlForImage(seo?.ogImage) ?? undefined;
  const keywords = filled(seo?.focusKeyword);

  return pageMetadata({
    ...base,
    title: title ?? base.title,
    description: description ?? base.description,
    image: image ?? base.image,
    absoluteTitle: title ? true : base.absoluteTitle,
    keywords,
  });
}

export { DEFAULT_HERO_SLIDES };
