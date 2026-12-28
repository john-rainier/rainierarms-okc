export const GUNSMITHING_PRICE_SHEET_HREF = "/docs/okc-gunsmithing-price-sheet.pdf";
export const GUNSMITHING_PRICING_PATH = "/gunsmithing/pricing/";
export const GUNSMITHING_PRICE_CATALOG_ID =
  "https://rainierarmsokc.com/gunsmithing/pricing/#catalog";
export const GUNSMITHING_PRICES_AS_OF = "December 2026";
export const GUNSMITHING_PRICING_LASTMOD = "2026-12-28";

export type GunsmithingPriceValue =
  | { kind: "fixed"; amount: number; display: string }
  | { kind: "range"; min: number; max: number; display: string }
  | {
      kind: "pair";
      first: number;
      second: number;
      firstName: string;
      secondName: string;
      display: string;
    }
  | { kind: "addon"; min: number; max: number; display: string };

export type GunsmithingPriceItem = {
  name: string;
  price: GunsmithingPriceValue;
  note?: string;
};

export type GunsmithingPricePhoto = {
  src: string;
  alt: string;
  objectPosition?: string;
};

export type GunsmithingPriceGroup = {
  id: string;
  jumpLabel: string;
  eyebrow: string;
  heading: string;
  previewTitle: string;
  previewSummary: string;
  startingAt: string;
  previewImage: GunsmithingPricePhoto;
  bannerImage: GunsmithingPricePhoto;
  items: GunsmithingPriceItem[];
};

export const GUNSMITHING_PRICE_GROUPS: GunsmithingPriceGroup[] = [
  {
    id: "ar-15",
    jumpLabel: "AR-15",
    eyebrow: "01  /  AR-15",
    heading: "AR-15 Platform",
    previewTitle: "AR-15 Platform",
    previewSummary: "Lower and upper work, triggers, muzzle devices, and full custom builds.",
    startingAt: "$15",
    previewImage: {
      src: "/images/showcase/okc-custom-ar-suppressed-2.jpg",
      alt: "FDE AR-15 with optic, vertical grip, and suppressor photographed at Rainier Arms OKC",
      objectPosition: "center center",
    },
    bannerImage: {
      src: "/images/showcase/okc-custom-ar-build-1.jpg",
      alt: "Custom AR-15 with textured furniture resting on a weathered ammo crate at Rainier Arms OKC",
      objectPosition: "center 45%",
    },
    items: [
      { name: "Lower Assembly / Disassembly", price: { kind: "fixed", amount: 45, display: "$45" } },
      {
        name: "Upper Assembly (AR-15 / AR-10)",
        price: {
          kind: "pair",
          first: 125,
          second: 150,
          firstName: "Upper Assembly (AR-15)",
          secondName: "Upper Assembly (AR-10)",
          display: "$125 / $150",
        },
      },
      {
        name: "Upper Disassembly (AR-15 / AR-10)",
        price: { kind: "fixed", amount: 50, display: "$50" },
      },
      { name: "Gas Block Adjustment", price: { kind: "fixed", amount: 25, display: "$25" } },
      { name: "Trigger Install", price: { kind: "range", min: 45, max: 60, display: "$45–60" } },
      { name: "Gas Key Swap", price: { kind: "fixed", amount: 60, display: "$60" } },
      { name: "Standard Muzzle Device", price: { kind: "fixed", amount: 25, display: "$25" } },
      {
        name: "Suppressor Muzzle Device (Time & Rocksett)",
        price: { kind: "fixed", amount: 45, display: "$45" },
      },
      { name: "Mount Iron Sights", price: { kind: "fixed", amount: 15, display: "$15" } },
      { name: "Barrel Swap", price: { kind: "fixed", amount: 65, display: "$65" } },
      { name: "Full Custom Build", price: { kind: "fixed", amount: 150, display: "$150" } },
      { name: "A-Frame Removal", price: { kind: "fixed", amount: 45, display: "$45" } },
    ],
  },
  {
    id: "optics",
    jumpLabel: "Optics",
    eyebrow: "02  /  Optics",
    heading: "Optics & Sights",
    previewTitle: "Optics & Sights",
    previewSummary: "Mount magnified glass or a red dot, then sight the rifle or pistol in.",
    startingAt: "$25",
    previewImage: {
      src: "/images/showcase/okc-showroom-counter-1.jpg",
      alt: "Glass showroom counter packed with optics, red dots, and accessories at Rainier Arms OKC",
      objectPosition: "center 62%",
    },
    bannerImage: {
      src: "/images/showcase/okc-2011-silver-optics.jpg",
      alt: "Silver-slide 2011 pistol with a red dot optic and weapon light at Rainier Arms OKC",
      objectPosition: "center 48%",
    },
    items: [
      { name: "Mount & Level Magnified Optic", price: { kind: "fixed", amount: 25, display: "$25" } },
      { name: "Mount Red Dot", price: { kind: "fixed", amount: 25, display: "$25" } },
      { name: "Sight In Rifle / Pistol", price: { kind: "fixed", amount: 100, display: "$100" } },
    ],
  },
  {
    id: "handgun",
    jumpLabel: "Handgun",
    eyebrow: "03  /  Handgun",
    heading: "Handgun",
    previewTitle: "Handgun",
    previewSummary: "Red dots, iron sights, and trigger jobs for duty pistols and 2011s.",
    startingAt: "$15",
    previewImage: {
      src: "/images/showcase/okc-staccato-suppressed-1.jpg",
      alt: "Staccato 2011 P with red dot, weapon light, and suppressor on a wood bench at Rainier Arms OKC",
      objectPosition: "center 42%",
    },
    bannerImage: {
      src: "/images/showcase/okc-custom-2011-pistol-1.jpg",
      alt: "Black custom 2011 with red dot and gold magazine on a star-cut metal plate at Rainier Arms OKC",
      objectPosition: "center 40%",
    },
    items: [
      { name: "Red Dot Mounting", price: { kind: "fixed", amount: 15, display: "$15" } },
      { name: "Sights Install", price: { kind: "range", min: 45, max: 75, display: "$45–75" } },
      { name: "Trigger Install", price: { kind: "range", min: 40, max: 60, display: "$40–60" } },
      { name: "1911 / 2011 Trigger", price: { kind: "fixed", amount: 65, display: "$65" } },
    ],
  },
  {
    id: "cleaning",
    jumpLabel: "Cleaning",
    eyebrow: "04  /  Cleaning",
    heading: "Cleaning & Lube",
    previewTitle: "Cleaning & Lube",
    previewSummary: "Field-strip service, with deep clean and lube available as an add-on.",
    startingAt: "$25",
    previewImage: {
      src: "/images/showcase/okc-staccato-pair-1.jpg",
      alt: "Two Staccato 2011 pistols, one with a weapon light, resting on a dark mat at Rainier Arms OKC",
      objectPosition: "center center",
    },
    bannerImage: {
      src: "/images/okc-suppressors.jpg",
      alt: "Suppressors and a rifle laid out on the counter at Rainier Arms OKC",
      objectPosition: "center 48%",
    },
    items: [
      { name: "Field Strip & Clean", price: { kind: "range", min: 25, max: 60, display: "$25–60" } },
      {
        name: "Add Deep Clean & Lube (DCL)",
        price: { kind: "addon", min: 40, max: 100, display: "+$40–100" },
        note: "Additional charge on top of Field Strip & Clean",
      },
    ],
  },
  {
    id: "other",
    jumpLabel: "Other",
    eyebrow: "05  /  Other",
    heading: "Diagnostics & Headspacing",
    previewTitle: "Diagnostics & Headspacing",
    previewSummary: "Diagnostics, squib extraction, and headspacing for common rifle calibers.",
    startingAt: "$25",
    previewImage: {
      src: "/images/okc-showroom-empty.jpg",
      alt: "Empty two-story showroom floor and gunsmithing retail space at Rainier Arms OKC",
      objectPosition: "center 58%",
    },
    bannerImage: {
      src: "/images/okc-showroom-floor.jpg",
      alt: "Open showroom floor looking toward the mezzanine and rifle wall at Rainier Arms OKC",
      objectPosition: "center 48%",
    },
    items: [
      { name: "Diagnostic", price: { kind: "fixed", amount: 50, display: "$50" } },
      { name: "Squib Extraction", price: { kind: "fixed", amount: 25, display: "$25" } },
      {
        name: "Headspacing (.308, 6.5, 6 ARC, 5.56, .300 BLK)",
        price: { kind: "fixed", amount: 25, display: "$25" },
      },
    ],
  },
  {
    id: "frt",
    jumpLabel: "FRT",
    eyebrow: "06  /  FRT",
    heading: "FRT",
    previewTitle: "FRT",
    previewSummary: "Drop-in and fitted forced-reset trigger installs for compatible hosts.",
    startingAt: "$35",
    previewImage: {
      src: "/images/showcase/okc-engraved-2011-pistol-1.jpg",
      alt: "Engraved blue 2011 pistol with a Trijicon SRO red dot, shown in profile at Rainier Arms OKC",
      objectPosition: "center 46%",
    },
    bannerImage: {
      src: "/images/showcase/okc-engraved-2011-pistol-1.jpg",
      alt: "Engraved 2011 pistol with optic, ready for trigger and fire-control work at Rainier Arms OKC",
      objectPosition: "center 50%",
    },
    items: [
      { name: "Atrius Drop-In", price: { kind: "fixed", amount: 35, display: "$35" } },
      { name: "Atrius Fitting", price: { kind: "fixed", amount: 65, display: "$65" } },
      { name: "Cassette-Style Drop-In", price: { kind: "fixed", amount: 35, display: "$35" } },
    ],
  },
];

export function gunsmithingServiceCount(group: GunsmithingPriceGroup): number {
  return group.items.length;
}
