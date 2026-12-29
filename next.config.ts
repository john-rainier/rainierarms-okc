import type { NextConfig } from "next";

const demoPages = [
  "/cart",
  "/checkout",
  "/shop",
  "/my-account",
  "/my-account/wishlist",
  "/sample-page",
  "/test",
  "/track-order",
  "/demos",
  "/elements",
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/showroom", destination: "/", statusCode: 301 },
      { source: "/showroom/", destination: "/", statusCode: 301 },
      { source: "/elements/pages/about", destination: "/about/", statusCode: 301 },
      { source: "/elements/pages/about/", destination: "/about/", statusCode: 301 },
      { source: "/elements/pages/contact", destination: "/contact/", statusCode: 301 },
      { source: "/elements/pages/contact/", destination: "/contact/", statusCode: 301 },
      { source: "/elements/pages/faq", destination: "/faq/", statusCode: 301 },
      { source: "/elements/pages/faq/", destination: "/faq/", statusCode: 301 },
      { source: "/elements/pages/our-stores", destination: "/our-stores/", statusCode: 301 },
      { source: "/elements/pages/our-stores/", destination: "/our-stores/", statusCode: 301 },
      { source: "/custom-builds", destination: "/gunsmithing/", permanent: true },
      { source: "/custom-builds/", destination: "/gunsmithing/", permanent: true },
      { source: "/about-us", destination: "/about/", permanent: true },
      { source: "/contact-us", destination: "/contact/", permanent: true },
      { source: "/blog/page/:page/", destination: "/blog/", permanent: true },
      { source: "/blog/page/:page", destination: "/blog/", permanent: true },
      { source: "/blog/:slug", destination: "/:slug/", permanent: true },
      { source: "/blog/:slug/", destination: "/:slug/", permanent: true },
      { source: "/author/:slug/", destination: "/blog/", permanent: true },
      { source: "/author/:slug", destination: "/blog/", permanent: true },
      { source: "/feed/", destination: "/blog/", permanent: true },
      { source: "/feed", destination: "/blog/", permanent: true },
      { source: "/comments/feed/", destination: "/blog/", permanent: true },
      { source: "/comments/feed", destination: "/blog/", permanent: true },
      { source: "/:slug/feed/", destination: "/blog/", permanent: true },
      { source: "/:slug/feed", destination: "/blog/", permanent: true },
      { source: "/sitemap.rss", destination: "/blog/", permanent: true },
      {
        source: "/:year(\\d{4})/:month(\\d{2})/",
        destination: "/blog/",
        permanent: true,
      },
      {
        source: "/:year(\\d{4})/:month(\\d{2})",
        destination: "/blog/",
        permanent: true,
      },
      {
        source: "/:year(\\d{4})/:month(\\d{2})/:path*",
        destination: "/blog/",
        permanent: true,
      },
      { source: "/my-account/lost-password/", destination: "/", permanent: true },
      { source: "/my-account/lost-password", destination: "/", permanent: true },
      { source: "/category/:slug", destination: "/blog/", permanent: true },
      { source: "/category/:slug/", destination: "/blog/", permanent: true },
      { source: "/tag/:slug", destination: "/blog/", permanent: true },
      { source: "/tag/:slug/", destination: "/blog/", permanent: true },
      { source: "/product/:slug", destination: "/", statusCode: 301 },
      { source: "/product/:slug/", destination: "/", statusCode: 301 },
      { source: "/product-category/:path*", destination: "/", permanent: true },
      { source: "/product-tag/:path*", destination: "/", permanent: true },
      { source: "/demos", destination: "/", statusCode: 301 },
      { source: "/demos/", destination: "/", statusCode: 301 },
      { source: "/demos/:path*", destination: "/", statusCode: 301 },
      { source: "/elements/:path*", destination: "/", permanent: true },
      { source: "/blocks/:path*", destination: "/", permanent: true },
      { source: "/featured_item", destination: "/", statusCode: 301 },
      { source: "/featured_item/", destination: "/", statusCode: 301 },
      { source: "/featured_item/:path*", destination: "/", statusCode: 301 },
      { source: "/featured_item_category/:path*", destination: "/", permanent: true },
      ...demoPages
        .filter((source) => source !== "/demos")
        .map((source) => ({
          source,
          destination: "/",
          permanent: true,
        })),
    ];
  },
};

export default nextConfig;
