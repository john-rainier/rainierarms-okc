export type BrandEntry = {
  name: string;
  note: string;
};

export type BrandCategory = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  imageKey: "staccatoLineup" | "showroomRifleCrowd" | "suppressors" | "showroomCounter";
  href?: string;
  cta?: string;
  brands: BrandEntry[];
};

export const BRAND_CATEGORIES: BrandCategory[] = [
  {
    id: "pistols",
    kicker: "01  /  Pistols",
    title: "2011s, duty pistols, and carry guns",
    body: "The OKC pistol counter is built for comparison. Handle Staccato 2011s, Nighthawk Custom and Wilson Combat pistols, plus SIG Sauer and Glock models, then talk optics, lights, and holster fit with the floor team.",
    imageKey: "staccatoLineup",
    href: "/staccato/",
    cta: "Staccato in Oklahoma City",
    brands: [
      { name: "Staccato", note: "2011 pistols and optic-ready setups" },
      { name: "Nighthawk Custom", note: "High-end 1911 and 2011 pistols" },
      { name: "Wilson Combat", note: "Custom pistols and fighting handguns" },
      { name: "SIG Sauer", note: "Duty, carry, and competition pistols" },
      { name: "Glock", note: "Proven striker-fired pistols" },
    ],
  },
  {
    id: "rifles",
    kicker: "02  /  Rifles & Carbines",
    title: "Hard-use rifles from the names enthusiasts ask for",
    body: "Rainier Arms built its name on rifles. The OKC floor carries Daniel Defense, Knight's Armament, Noveske, LMT, Radian, and Rainier Arms carbines so you can compare furniture, barrels, and intended use in person.",
    imageKey: "showroomRifleCrowd",
    href: "/contact/",
    cta: "Plan your visit",
    brands: [
      { name: "Daniel Defense", note: "Duty-grade AR rifles and carbines" },
      { name: "Knight's Armament", note: "KAC rifles, rails, and suppressor hosts" },
      { name: "Noveske", note: "Premium AR rifles and complete uppers" },
      { name: "LMT", note: "Monolithic rifles and modular carbines" },
      { name: "Radian", note: "Ambidextrous rifles, lowers, and controls" },
      { name: "Rainier Arms", note: "House rifles, parts, and complete builds" },
    ],
  },
  {
    id: "suppressors",
    kicker: "03  /  Suppressors & NFA",
    title: "Cans, hosts, and Class 3 support",
    body: "Shop HUXWRX, SilencerCo, Dead Air, SureFire, and Rugged suppressors on a working NFA counter. We help you match caliber, host, and mount, then walk through current federal paperwork before you file.",
    imageKey: "suppressors",
    href: "/suppressors/",
    cta: "Suppressors & NFA in OKC",
    brands: [
      { name: "HUXWRX", note: "Flow-through rifle and pistol suppressors" },
      { name: "SilencerCo", note: "Proven cans for rifles and pistols" },
      { name: "Dead Air", note: "Hard-use rifle suppressors and mounts" },
      { name: "SureFire", note: "Suppressors, lights, and weapon systems" },
      { name: "Rugged", note: "Modular rifle and pistol suppressors" },
    ],
  },
  {
    id: "optics",
    kicker: "04  /  Optics & Accessories",
    title: "Glass, dots, and lights on a packed counter",
    body: "The glass cases hold Nightforce, Aimpoint, Trijicon, and EOTech optics, with SureFire lights and the mounts that finish a rifle or pistol. Compare eye relief, reticle, and durability before the gunsmith mounts anything.",
    imageKey: "showroomCounter",
    href: "/contact/",
    cta: "Plan your visit",
    brands: [
      { name: "Nightforce", note: "Precision rifle scopes" },
      { name: "Aimpoint", note: "Duty red dots and magnifiers" },
      { name: "Trijicon", note: "Riflescopes, ACOGs, and pistol optics" },
      { name: "EOTech", note: "Holographic sights and magnifiers" },
      { name: "SureFire", note: "Weapon lights and illumination" },
    ],
  },
];
