export const SHOWCASE = {
  buildingFront: {
    src: "/images/showcase/okc-building-exterior-front.jpg",
    alt: "Front of the Rainier Arms OKC building with the Rainier Arms sign and 3208 address",
  },
  buildingWide: {
    src: "/images/showcase/okc-building-exterior-wide.jpg",
    alt: "Wide sunny view of the Rainier Arms OKC building, sign, and parking lot",
  },
  buildingEntrance: {
    src: "/images/showcase/okc-building-exterior-entrance.jpg",
    alt: "Corner view of the Rainier Arms OKC entrance and storefront sign",
  },
  carsCalibers1: {
    src: "/images/showcase/okc-building-cars-and-calibers-1.jpg",
    alt: "Cars and Calibers crowd and sports cars along the Rainier Arms OKC building",
  },
  carsCalibers2: {
    src: "/images/showcase/okc-building-cars-and-calibers-2.jpg",
    alt: "Wide Cars and Calibers lot view with tents, cars, and the OKC building edge",
  },
  customAr: {
    src: "/images/showcase/okc-custom-ar-build-1.jpg",
    alt: "Custom AR with textured finish resting on a weathered ammo crate",
  },
  customArSuppressed: {
    src: "/images/showcase/okc-custom-ar-suppressed-1.jpg",
    alt: "Tan suppressed AR with holographic sight and suppressed pistol on a wood bench",
  },
  customArStudio: {
    src: "/images/showcase/okc-custom-ar-suppressed-2.jpg",
    alt: "FDE suppressed AR with optic and light in a studio shot on black",
  },
  showroomSuppressed2: {
    src: "/images/showcase/okc-showroom-suppressed-rifle-2.jpg",
    alt: "Black suppressed AR with magnifier and light on a showroom counter stand",
  },
  packedShowroomFloor: {
    src: "/images/okc-hero-showroom-crowd.jpg",
    alt: "Customers packed across the two-story Rainier Arms OKC showroom floor, counters, and mezzanine",
  },
  packedShowroomCounter: {
    src: "/images/okc-counter-crowd.jpg",
    alt: "Customers packed around the counter inside the Rainier Arms OKC showroom during an event day",
  },
  custom2011: {
    src: "/images/showcase/okc-custom-2011-pistol-1.jpg",
    alt: "Black custom 2011 with red dot and gold magazine on a star-cut metal plate",
  },
  staccatoSuppressed: {
    src: "/images/showcase/okc-staccato-suppressed-1.jpg",
    alt: "Staccato 2011 P with red dot, light, and suppressor on a wood bench",
  },
  staccatoSilverOptics: {
    src: "/images/showcase/okc-2011-silver-optics.jpg",
    alt: "Silver-slide, black-frame 2011 pistol with a red dot optic and weapon light at Rainier Arms OKC",
  },
  engraved2011: {
    src: "/images/showcase/okc-engraved-2011-pistol-1.jpg",
    alt: "Engraved blue 2011 pistol with a Trijicon SRO red dot",
  },
  staccatoPair: {
    src: "/images/showcase/okc-staccato-pair-1.jpg",
    alt: "Two Staccato 2011 pistols, one with a weapon light, on a dark mat",
  },
  showroomCounter: {
    src: "/images/showcase/okc-showroom-counter-1.jpg",
    alt: "OKC showroom glass counter packed with optics and accessories",
  },
  mezzanine: {
    src: "/images/okc-mezzanine.jpg",
    alt: "Two-story Rainier Arms OKC interior looking down from the mezzanine onto the showroom floor",
  },
  staccatoLineup: {
    src: "/images/okc-staccato-lineup.jpg",
    alt: "Staccato 2011 pistols lined up on a demo table inside Rainier Arms OKC",
  },
  suppressors: {
    src: "/images/okc-suppressors.jpg",
    alt: "Suppressors and a suppressed rifle displayed on the Rainier Arms OKC counter",
  },
  showroomRifleCrowd: {
    src: "/images/okc-showroom-rifle-crowd.jpg",
    alt: "Customers gathered around a scoped rifle on the packed Rainier Arms OKC showroom floor",
  },
  staccatoBooths: {
    src: "/images/okc-staccato-sico-booths.jpg",
    alt: "Staccato, SilencerCo, and Trijicon demo booths set up inside the Rainier Arms OKC showroom",
  },
  huxwrxDemoTable: {
    src: "/blog-media/2025-07-huxwrx-demo-8.jpg",
    alt: "HUXWRX suppressors and a suppressed rifle displayed on a demo table inside Rainier Arms OKC",
  },
} as const;

export type ShowcaseImage = {
  src: string;
  alt: string;
  label: string;
};

export const BUILD_GALLERY: ShowcaseImage[] = [
  { ...SHOWCASE.showroomRifleCrowd, label: "Showroom floor" },
  { ...SHOWCASE.suppressors, label: "Suppressors" },
  { ...SHOWCASE.customArStudio, label: "FDE suppressed build" },
  { ...SHOWCASE.staccatoLineup, label: "Staccato lineup" },
  { ...SHOWCASE.custom2011, label: "Custom 2011" },
  { ...SHOWCASE.engraved2011, label: "Engraved 2011" },
  { ...SHOWCASE.buildingEntrance, label: "Storefront" },
  { ...SHOWCASE.staccatoBooths, label: "Demo booths" },
  { ...SHOWCASE.huxwrxDemoTable, label: "HUXWRX demo" },
];

export const SHOWROOM_GALLERY: ShowcaseImage[] = [
  { ...SHOWCASE.showroomRifleCrowd, label: "Showroom floor" },
  { ...SHOWCASE.suppressors, label: "Suppressors" },
  { ...SHOWCASE.packedShowroomFloor, label: "Packed floor" },
  { ...SHOWCASE.staccatoLineup, label: "Staccato lineup" },
  { ...SHOWCASE.custom2011, label: "Custom 2011" },
  { ...SHOWCASE.staccatoSuppressed, label: "Suppressed Staccato" },
  { ...SHOWCASE.mezzanine, label: "Two-story floor" },
  { ...SHOWCASE.staccatoBooths, label: "Demo booths" },
  { ...SHOWCASE.huxwrxDemoTable, label: "HUXWRX demo" },
];
