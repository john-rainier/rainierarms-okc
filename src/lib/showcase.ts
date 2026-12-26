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
  showroomSuppressed1: {
    src: "/images/showcase/okc-showroom-suppressed-rifle-1.jpg",
    alt: "Black suppressed rifle on a Rainier Arms counter mat with the gun wall behind",
  },
  showroomSuppressed2: {
    src: "/images/showcase/okc-showroom-suppressed-rifle-2.jpg",
    alt: "Black suppressed AR with magnifier and light on a showroom counter stand",
  },
  showroomRifle: {
    src: "/images/showcase/okc-showroom-rifle-display-1.jpg",
    alt: "Olive-stock AR with optic and light on the OKC showroom counter",
  },
  custom2011: {
    src: "/images/showcase/okc-custom-2011-pistol-1.jpg",
    alt: "Black custom 2011 with red dot and gold magazine on a star-cut metal plate",
  },
  staccatoSuppressed: {
    src: "/images/showcase/okc-staccato-suppressed-1.jpg",
    alt: "Staccato 2011 P with red dot, light, and suppressor on a wood bench",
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
} as const;

export type ShowcaseImage = {
  src: string;
  alt: string;
  label: string;
};

export const BUILD_GALLERY: ShowcaseImage[] = [
  { ...SHOWCASE.customAr, label: "Custom AR" },
  { ...SHOWCASE.customArSuppressed, label: "Suppressed AR" },
  { ...SHOWCASE.customArStudio, label: "FDE suppressed build" },
  { ...SHOWCASE.showroomSuppressed1, label: "Showroom suppressor host" },
  { ...SHOWCASE.showroomSuppressed2, label: "Magnifier and light" },
  { ...SHOWCASE.showroomRifle, label: "Counter rifle display" },
  { ...SHOWCASE.custom2011, label: "Custom 2011" },
  { ...SHOWCASE.staccatoSuppressed, label: "Suppressed Staccato" },
  { ...SHOWCASE.engraved2011, label: "Engraved 2011" },
  { ...SHOWCASE.staccatoPair, label: "Staccato pair" },
  { ...SHOWCASE.showroomCounter, label: "Optics counter" },
];
