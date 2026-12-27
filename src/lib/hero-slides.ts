import { SHOWCASE } from "@/lib/showcase";

export const DEFAULT_HERO_SLIDES = [
  {
    slot: "hero-1",
    src: SHOWCASE.buildingFront.src,
    alt: SHOWCASE.buildingFront.alt,
    label: "EXTERIOR // 3208 COOKE WAY",
    frame: "hero-frame-a",
    kenBurns: "hero-kenburns-a",
  },
  {
    slot: "hero-2",
    src: SHOWCASE.packedShowroomFloor.src,
    alt: SHOWCASE.packedShowroomFloor.alt,
    label: "SHOWROOM // FLAGSHIP FLOOR",
    frame: "hero-frame-b",
    kenBurns: "hero-kenburns-b",
  },
  {
    slot: "hero-3",
    src: SHOWCASE.showroomCounter.src,
    alt: SHOWCASE.showroomCounter.alt,
    label: "OPTICS & PARTS // GLASS COUNTER",
    frame: "hero-frame-c",
    kenBurns: "hero-kenburns-c",
  },
  {
    slot: "hero-4",
    src: SHOWCASE.staccatoSuppressed.src,
    alt: SHOWCASE.staccatoSuppressed.alt,
    label: "STACCATO & NFA // 2011S",
    frame: "hero-frame-d",
    kenBurns: "hero-kenburns-d",
  },
] as const;
