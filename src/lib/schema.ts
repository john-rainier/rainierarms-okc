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
  GUNSMITHING_PRICE_GROUPS,
  type GunsmithingPriceValue,
} from "@/lib/gunsmithing-prices";
import { absoluteUrl } from "@/lib/metadata";
import type { BlogPost } from "@/lib/posts";

export function localBusinessSchema(rating?: {
  value: number;
  count: number;
  telephone?: string;
  email?: string;
}) {
  const ratingValue = rating?.value ?? STORE_RATING.value;
  const reviewCount = rating?.count ?? STORE_RATING.count;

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

  const minPrice = price.kind === "range" ? price.min : price.first;
  const maxPrice = price.kind === "range" ? price.max : price.second;

  return {
    priceCurrency: "USD",
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice,
      maxPrice,
      priceCurrency: "USD",
    },
  };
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
    areaServed: "Oklahoma City, OK",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Gunsmithing Price List",
      itemListElement: GUNSMITHING_PRICE_GROUPS.map((group) => ({
        "@type": "OfferCatalog",
        name: group.heading,
        itemListElement: group.items.map((item) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: item.name,
          },
          ...offerPriceFields(item.price),
        })),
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
