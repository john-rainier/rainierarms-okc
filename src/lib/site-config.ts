export const SITE_URL = "https://rainierarmsokc.com";

export const SITE_NAME = "Rainier Arms Oklahoma City";
export const SITE_SHORT_NAME = "Rainier Arms OKC";

/** Flip this single constant if the confirmed inbox changes. */
export const STORE_EMAIL = "storefrontOKC@rainierarms.com";

export const STORE_PHONE_DISPLAY = "(405) 764-0750";
export const STORE_PHONE_TEL = "+14057640750";

export const STORE_ADDRESS = {
  street: "3208 Cooke Way",
  city: "Oklahoma City",
  state: "OK",
  zip: "73179",
  full: "3208 Cooke Way, Oklahoma City, OK 73179",
} as const;

export const STORE_GEO = {
  latitude: 35.432528,
  longitude: -97.604263,
} as const;

export const STORE_HOURS = {
  display: "Mon–Sat 10:00 AM – 6:00 PM CT | Sun Closed",
  short: "Mon–Sat 10 AM – 6 PM CT · Sun Closed",
  days: "Monday–Saturday",
  open: "10:00 AM",
  close: "6:00 PM",
  timezone: "America/Chicago",
} as const;

export const STORE_RATING = {
  value: 4.9,
  count: 286,
  label: "4.9 / 5 Stars (286+ Google Reviews)",
} as const;

export function formatStoreRatingLabel(
  rating: number,
  reviewCount: number,
  live: boolean,
): string {
  const countLabel = live ? `${reviewCount}` : `${reviewCount}+`;
  return `${rating.toFixed(1)} / 5 Stars (${countLabel} Google Reviews)`;
}

export const GA_MEASUREMENT_ID = "G-SHE2GSYCKR";

/** Careers applications are delivered here. */
export const APPLY_TO_EMAIL = "jordan@rainierarms.com";

export const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=3208+Cooke+Way,+Oklahoma+City,+OK+73179";

export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Rainier+Arms+OKC+3208+Cooke+Way+Oklahoma+City+OK+73179";

export const SOCIAL_LINKS = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/rainierarms_okc/" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/Rainierarms/" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/rainierarms" },
  { id: "x", label: "X", href: "https://x.com/rainierarms" },
  { id: "yelp", label: "Yelp", href: "https://www.yelp.com/biz/rainier-arms-okc-oklahoma-city" },
] as const;

export type SocialNetwork = (typeof SOCIAL_LINKS)[number]["id"];

export const TRANSFER_FEES = {
  nonNfa: "$35",
  nfa: "$75",
  nonNfaLabel: "Non-NFA Firearm Transfer",
  nfaLabel: "NFA / Class 3 Transfer (Suppressors, SBRs, etc.)",
} as const;

export const NAV_LINKS = [
  { href: "/showroom/", label: "Showroom" },
  { href: "/brands/", label: "Top Brands" },
  { href: "/gunsmithing/", label: "Gunsmithing" },
  { href: "/ffl-transfers/", label: "FFL Transfers" },
  { href: "/events/", label: "Events" },
  { href: "/blog/", label: "Blog" },
  { href: "/apply/", label: "Apply" },
  { href: "/contact/", label: "Contact" },
] as const;

export const FOOTER_STORE_LINKS = [
  { href: "/showroom/", label: "Showroom" },
  { href: "/brands/", label: "Top Brands" },
  { href: "/staccato/", label: "Staccato" },
  { href: "/suppressors/", label: "Suppressors" },
  { href: "/gunsmithing/", label: "Gunsmithing" },
  { href: "/ffl-transfers/", label: "FFL Transfers" },
] as const;

export const FOOTER_INFO_LINKS = [
  { href: "/events/", label: "Events" },
  { href: "/blog/", label: "Blog" },
  { href: "/about/", label: "About" },
  { href: "/our-stores/", label: "Our Stores" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
  { href: "/apply/", label: "Apply" },
] as const;

export const OTHER_STORES = [
  {
    name: "Rainier Arms OKC",
    role: "Flagship Retail Showroom + On-Site Gunsmithing",
    address: "3208 Cooke Way, Oklahoma City, OK 73179",
    phone: "(405) 764-0750",
    href: "/",
    current: true,
  },
  {
    name: "Rainier Arms Auburn",
    role: "Original Rainier Arms storefront",
    address: "2504 Auburn Way N, Auburn, WA 98002",
    phone: "",
    href: "https://www.rainierarms.com/",
    current: false,
  },
  {
    name: "Rainier Arms Firearms Academy",
    role: "Training academy in Wichita",
    address: "2831 N Greenwich Rd, Wichita, KS 67226",
    phone: "",
    href: "https://www.rainierarmsfa.com/",
    current: false,
  },
] as const;

export const STORE_METRO_CITIES = [
  "Oklahoma City",
  "Edmond",
  "Norman",
  "Moore",
  "Yukon",
  "Mustang",
  "Midwest City",
  "Del City",
  "Bethany",
] as const;
