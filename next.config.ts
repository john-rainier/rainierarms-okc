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
      { source: "/elements/pages/about", destination: "/about/", permanent: true },
      { source: "/elements/pages/about/", destination: "/about/", permanent: true },
      { source: "/elements/pages/contact", destination: "/contact/", permanent: true },
      { source: "/elements/pages/contact/", destination: "/contact/", permanent: true },
      { source: "/elements/pages/faq", destination: "/faq/", permanent: true },
      { source: "/elements/pages/faq/", destination: "/faq/", permanent: true },
      { source: "/elements/pages/our-stores", destination: "/our-stores/", permanent: true },
      { source: "/elements/pages/our-stores/", destination: "/our-stores/", permanent: true },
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
      { source: "/product/:slug", destination: "/", permanent: true },
      { source: "/product/:slug/", destination: "/", permanent: true },
      { source: "/product-category/:path*", destination: "/", permanent: true },
      { source: "/product-tag/:path*", destination: "/", permanent: true },
      { source: "/demos/:path*", destination: "/", permanent: true },
      { source: "/elements/:path*", destination: "/", permanent: true },
      { source: "/blocks/:path*", destination: "/", permanent: true },
      { source: "/featured_item/:path*", destination: "/", permanent: true },
      { source: "/featured_item_category/:path*", destination: "/", permanent: true },
      ...demoPages.map((source) => ({
        source,
        destination: "/",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
