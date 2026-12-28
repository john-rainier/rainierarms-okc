export const GUNSMITHING_PRICE_SHEET_HREF = "/docs/okc-gunsmithing-price-sheet.pdf";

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

export type GunsmithingPriceGroup = {
  id: string;
  jumpLabel: string;
  eyebrow: string;
  heading: string;
  items: GunsmithingPriceItem[];
};

export const GUNSMITHING_PRICE_GROUPS: GunsmithingPriceGroup[] = [
  {
    id: "pricing-ar-15",
    jumpLabel: "AR-15",
    eyebrow: "01  /  AR-15",
    heading: "AR-15 Platform",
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
    id: "pricing-optics",
    jumpLabel: "Optics",
    eyebrow: "02  /  Optics",
    heading: "Optics",
    items: [
      { name: "Mount & Level Magnified Optic", price: { kind: "fixed", amount: 25, display: "$25" } },
      { name: "Mount Red Dot", price: { kind: "fixed", amount: 25, display: "$25" } },
      { name: "Sight In Rifle / Pistol", price: { kind: "fixed", amount: 100, display: "$100" } },
    ],
  },
  {
    id: "pricing-handgun",
    jumpLabel: "Handgun",
    eyebrow: "03  /  Handgun",
    heading: "Handgun",
    items: [
      { name: "Red Dot Mounting", price: { kind: "fixed", amount: 15, display: "$15" } },
      { name: "Sights Install", price: { kind: "range", min: 45, max: 75, display: "$45–75" } },
      { name: "Trigger Install", price: { kind: "range", min: 40, max: 60, display: "$40–60" } },
      { name: "1911 / 2011 Trigger", price: { kind: "fixed", amount: 65, display: "$65" } },
    ],
  },
  {
    id: "pricing-cleaning",
    jumpLabel: "Cleaning",
    eyebrow: "04  /  Cleaning",
    heading: "Cleaning",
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
    id: "pricing-other",
    jumpLabel: "Other",
    eyebrow: "05  /  Other",
    heading: "Other",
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
    id: "pricing-frt",
    jumpLabel: "FRT",
    eyebrow: "06  /  FRT",
    heading: "FRT",
    items: [
      { name: "Atrius Drop-In", price: { kind: "fixed", amount: 35, display: "$35" } },
      { name: "Atrius Fitting", price: { kind: "fixed", amount: 65, display: "$65" } },
      { name: "Cassette-Style Drop-In", price: { kind: "fixed", amount: 35, display: "$35" } },
    ],
  },
];
