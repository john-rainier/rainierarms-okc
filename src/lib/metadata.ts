import type { Metadata } from "next";
import { SITE_NAME, SITE_SHORT_NAME, SITE_URL } from "@/lib/site-config";

const DEFAULT_OG_IMAGE = {
  url: "/images/showcase/okc-building-exterior-front.jpg",
  width: 1600,
  height: 1092,
};

export function canonicalPath(path: string): string {
  if (!path || path === "/") return "/";
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

export function absoluteUrl(path: string): string {
  const canonical = canonicalPath(path);
  return canonical === "/" ? `${SITE_URL}/` : `${SITE_URL}${canonical}`;
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  image,
  absoluteTitle = false,
  type = "website",
  publishedTime,
  modifiedTime,
  keywords,
}: PageMetadataInput): Metadata {
  const canonical = canonicalPath(path);
  const url = absoluteUrl(path);
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE_SHORT_NAME}`;
  const ogImage = image ? { url: image } : DEFAULT_OG_IMAGE;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical },
    openGraph: {
      type,
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [ogImage],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage.url],
    },
  };
}
