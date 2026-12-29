import {
  DIRECTIONS_URL,
  MAPS_URL,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  STORE_ADDRESS,
  STORE_EMAIL,
  STORE_GEO,
  STORE_METRO_CITIES,
  STORE_PHONE_TEL,
  STORE_RATING,
} from "@/lib/site-config";
import type { FaqItem } from "@/lib/faqs";
import {
  GUNSMITHING_PRICE_CATALOG_ID,
  GUNSMITHING_PRICE_GROUPS,
  type GunsmithingPriceGroup,
  type GunsmithingPriceValue,
} from "@/lib/gunsmithing-prices";
import { absoluteUrl } from "@/lib/metadata";
import type { BlogPost } from "@/lib/posts";

export function localBusinessSchema(rating?: {
  value: number;
  count: number;
  telephone?: string;
  email?: string;
  reviews?: { authorName: string; rating: number; text: string }[];
}) {
  const ratingValue = rating?.value ?? STORE_RATING.value;
  const reviewCount = rating?.count ?? STORE_RATING.count;
  const reviews = rating?.reviews?.filter((review) => review.text && review.authorName) ?? [];

  return {
    "@context": "https://schema.org",
    "@type": ["SportingGoodsStore", "LocalBusiness"],
    "@id": `${SITE_URL}/#store`,
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/images/showcase/okc-building-exterior-front.jpg`,
    telephone: rating?.telephone ?? STORE_PHONE_TEL,
    email: rating?.email ?? STORE_EMAIL,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: STORE_ADDRESS.street,
      addressLocality: STORE_ADDRESS.city,
      addressRegion: STORE_ADDRESS.state,
      postalCode: STORE_ADDRESS.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: STORE_GEO.latitude,
      longitude: STORE_GEO.longitude,
    },
    hasMap: MAPS_URL,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "18:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue,
      reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    ...(reviews.length > 0
      ? {
          review: reviews.map((review) => ({
            "@type": "Review",
            author: { "@type": "Person", name: review.authorName },
            reviewRating: {
              "@type": "Rating",
              ratingValue: review.rating,
              bestRating: 5,
              worstRating: 1,
            },
            reviewBody: review.text,
          })),
        }
      : {}),
    sameAs: SOCIAL_LINKS.map((link) => link.href),
    areaServed: STORE_METRO_CITIES.map((name) => ({
      "@type": "City",
      name,
    })),
    potentialAction: {
      "@type": "ReserveAction",
      target: DIRECTIONS_URL,
    },
  };
}

export function faqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function blogPostingSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    dateModified: post.modified,
    description: post.excerpt,
    image: post.featuredImage.startsWith("http")
      ? post.featuredImage
      : `${SITE_URL}${post.featuredImage}`,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/brand/okc-logo.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/${post.slug}/`,
  };
}

function offerPriceFields(price: GunsmithingPriceValue) {
  if (price.kind === "fixed") {
    return {
      price: price.amount,
      priceCurrency: "USD",
    };
  }

  if (price.kind === "range" || price.kind === "addon") {
    return {
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: price.min,
        maxPrice: price.max,
        priceCurrency: "USD",
      },
    };
  }

  return {
    priceCurrency: "USD",
  };
}

function serviceOffer(name: string, price: GunsmithingPriceValue, extra?: Record<string, unknown>) {
  return {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name,
    },
    ...offerPriceFields(price),
    ...extra,
  };
}

function catalogOffers(group: GunsmithingPriceGroup) {
  const offers: Record<string, unknown>[] = [];

  for (const item of group.items) {
    if (item.price.kind === "pair") {
      offers.push(
        serviceOffer(item.price.firstName, { kind: "fixed", amount: item.price.first, display: "" }),
      );
      offers.push(
        serviceOffer(item.price.secondName, {
          kind: "fixed",
          amount: item.price.second,
          display: "",
        }),
      );
      continue;
    }

    if (item.price.kind === "addon") {
      offers.push(
        serviceOffer(item.name, item.price, {
          description: item.note,
        }),
      );
      continue;
    }

    offers.push(serviceOffer(item.name, item.price));
  }

  return offers;
}

export function gunsmithingServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Gunsmithing",
    serviceType: "Gunsmithing",
    url: absoluteUrl("/gunsmithing/"),
    provider: {
      "@id": `${SITE_URL}/#store`,
    },
    areaServed: "Oklahoma City",
    hasOfferCatalog: {
      "@id": GUNSMITHING_PRICE_CATALOG_ID,
    },
  };
}

export function gunsmithingPricingSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Gunsmithing",
    serviceType: "Gunsmithing",
    url: absoluteUrl("/gunsmithing/pricing/"),
    provider: {
      "@id": `${SITE_URL}/#store`,
    },
    areaServed: "Oklahoma City",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      "@id": GUNSMITHING_PRICE_CATALOG_ID,
      name: "Gunsmithing Price List",
      itemListElement: GUNSMITHING_PRICE_GROUPS.map((group) => ({
        "@type": "OfferCatalog",
        name: group.heading,
        itemListElement: catalogOffers(group),
      })),
    },
  };
}

export function breadcrumbListSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
