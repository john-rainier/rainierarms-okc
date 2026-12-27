import { DEFAULT_HERO_SLIDES } from "@/lib/hero-slides";
import { BUILD_GALLERY, SHOWCASE } from "@/lib/showcase";
import {
  STORE_EMAIL,
  STORE_HOURS,
  STORE_PHONE_DISPLAY,
} from "@/lib/site-config";

export const SETTINGS_ID = "okcStoreSettings";

export const DEFAULT_HERO_COPY = {
  eyebrow: "Oklahoma City Retail Showroom & Gunsmith",
  headline: "Oklahoma City Gun Store, Gunsmithing & FFL Transfers",
  subheadline:
    "Rainier Arms Oklahoma City is a store built by and for firearm enthusiasts. We expanded from Washington into Oklahoma City in 2023 and opened a two-story flagship showroom near Will Rogers World Airport.",
} as const;

export const LIVE_STORE_SETTINGS = {
  announcementEnabled: false,
  hoursOverride: STORE_HOURS.display,
  phoneOverride: STORE_PHONE_DISPLAY,
  emailOverride: STORE_EMAIL,
  heroEyebrowOverride: DEFAULT_HERO_COPY.eyebrow,
  heroHeadlineOverride: DEFAULT_HERO_COPY.headline,
  heroSubheadlineOverride: DEFAULT_HERO_COPY.subheadline,
} as const;

export const PHOTO_SLOTS = [
  { title: "Homepage — Hero Background, Slide 1 (Building Exterior)", value: "hero-1" },
  { title: "Homepage — Hero Background, Slide 2 (Packed Showroom Floor)", value: "hero-2" },
  { title: "Homepage — Hero Background, Slide 3 (Optics Counter)", value: "hero-3" },
  { title: "Homepage — Hero Background, Slide 4 (Staccato & NFA)", value: "hero-4" },
  { title: "Homepage — About Us Photo", value: "home-about" },
  { title: "Homepage — Oklahoma City 2023 Photo", value: "home-flagship" },
  { title: "Homepage — The Showroom Photo", value: "home-showroom" },
  { title: "Homepage — Top Brands Photo", value: "home-brands" },
  { title: "Homepage — Suppressed Rifles Card", value: "home-suppressors" },
  { title: "Homepage — 2011s, Lights & Optics Card", value: "home-staccato" },
  { title: "Homepage — Gunsmithing Photo", value: "home-gunsmithing" },
  { title: "Homepage — Cars & Calibers Photo", value: "home-community" },
  { title: "Homepage — Gallery Photo 1 (Showroom Floor)", value: "gallery-1" },
  { title: "Homepage — Gallery Photo 2 (Suppressors)", value: "gallery-2" },
  { title: "Homepage — Gallery Photo 3 (FDE Suppressed Build)", value: "gallery-3" },
  { title: "Homepage — Gallery Photo 4 (Staccato Lineup)", value: "gallery-4" },
  { title: "Homepage — Gallery Photo 5 (Custom 2011)", value: "gallery-5" },
  { title: "Homepage — Gallery Photo 6 (Engraved 2011)", value: "gallery-6" },
  { title: "Homepage — Gallery Photo 7 (Staccato Pair)", value: "gallery-7" },
  { title: "Homepage — Gallery Photo 8 (Demo Booths)", value: "gallery-8" },
  { title: "Homepage — Gallery Photo 9 (HUXWRX Demo)", value: "gallery-9" },
  { title: "Showroom — Page Hero Background", value: "showroom-hero" },
  { title: "Showroom — Custom ARs Photo", value: "showroom-1" },
  { title: "Showroom — Suppressed Hosts Photo", value: "showroom-2" },
  { title: "Showroom — Studio Builds Photo", value: "showroom-3" },
  { title: "Showroom — Showroom Rifles Photo", value: "showroom-4" },
  { title: "Showroom — Staccato Photo", value: "showroom-5" },
  { title: "Showroom — Custom 2011s Photo", value: "showroom-6" },
  { title: "Events — Page Hero Background", value: "events-hero" },
] as const;

export type PhotoSlot = (typeof PHOTO_SLOTS)[number]["value"];

export type LiveFeaturedPhoto = {
  slot: PhotoSlot;
  title: string;
  src: string;
  alt: string;
  caption?: string;
  displayOrder: number;
};

function slotTitle(slot: PhotoSlot): string {
  return PHOTO_SLOTS.find((item) => item.value === slot)?.title ?? slot;
}

function photo(
  slot: PhotoSlot,
  image: { src: string; alt: string },
  displayOrder: number,
  caption?: string,
): LiveFeaturedPhoto {
  return {
    slot,
    title: slotTitle(slot),
    src: image.src,
    alt: image.alt,
    caption,
    displayOrder,
  };
}

export const LIVE_FEATURED_PHOTOS: LiveFeaturedPhoto[] = [
  ...DEFAULT_HERO_SLIDES.map((slide, index) =>
    photo(slide.slot, slide, (index + 1) * 10, slide.label),
  ),
  photo("home-about", SHOWCASE.packedShowroomFloor, 50),
  photo("home-flagship", SHOWCASE.showroomCounter, 60),
  photo("home-showroom", SHOWCASE.packedShowroomCounter, 70),
  photo("home-brands", SHOWCASE.customAr, 80),
  photo("home-suppressors", SHOWCASE.customArSuppressed, 90),
  photo("home-staccato", SHOWCASE.staccatoSilverOptics, 100),
  photo("home-gunsmithing", SHOWCASE.showroomSuppressed2, 110),
  photo("home-community", SHOWCASE.carsCalibers1, 120),
  ...BUILD_GALLERY.map((image, index) =>
    photo(`gallery-${index + 1}` as PhotoSlot, image, 130 + index * 10, image.label),
  ),
  photo("showroom-hero", SHOWCASE.showroomCounter, 220),
  photo("showroom-1", SHOWCASE.customAr, 230),
  photo("showroom-2", SHOWCASE.customArSuppressed, 240),
  photo("showroom-3", SHOWCASE.customArStudio, 250),
  photo("showroom-4", SHOWCASE.showroomSuppressed2, 260),
  photo("showroom-5", SHOWCASE.staccatoPair, 270),
  photo("showroom-6", SHOWCASE.engraved2011, 280),
  photo("events-hero", SHOWCASE.carsCalibers1, 290),
];

export function photoDocumentId(slot: string): string {
  return `okc-photo-${slot}`;
}

export function filenameFromSrc(src: string): string {
  const parts = src.split("/");
  return parts[parts.length - 1] || "okc-photo.jpg";
}
