import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "@/sanity/env";

const builder = createImageUrlBuilder({ projectId, dataset });

export type SanityImage = {
  asset?: { _ref?: string; _id?: string; url?: string };
  hotspot?: { x?: number; y?: number };
  crop?: { top?: number; bottom?: number; left?: number; right?: number };
  alt?: string;
};

export function urlForImage(source: SanityImageSource | null | undefined): string | null {
  if (!source) return null;
  try {
    return builder.image(source).auto("format").fit("max").width(2400).url();
  } catch {
    return null;
  }
}

export function hotspotObjectPosition(image?: SanityImage | null): string | undefined {
  const x = image?.hotspot?.x;
  const y = image?.hotspot?.y;
  if (typeof x !== "number" || typeof y !== "number") return undefined;
  return `${Math.round(x * 100)}% ${Math.round(y * 100)}%`;
}
