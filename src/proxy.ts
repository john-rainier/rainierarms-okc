import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function stripTrailingSlash(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

const EXACT_REDIRECTS: Record<string, string> = {
  "/showroom": "/",
  "/elements/pages/our-stores": "/our-stores/",
  "/elements/pages/about": "/about/",
  "/elements/pages/contact": "/contact/",
  "/elements/pages/faq": "/faq/",
};

function destinationFor(pathname: string): string | null {
  const path = stripTrailingSlash(pathname);
  if (EXACT_REDIRECTS[path]) return EXACT_REDIRECTS[path];

  if (path === "/product" || path.startsWith("/product/")) return "/";
  if (path === "/featured_item" || path.startsWith("/featured_item/")) return "/";
  if (path === "/demos" || path.startsWith("/demos/")) return "/";

  return null;
}

export function proxy(request: NextRequest) {
  const destination = destinationFor(request.nextUrl.pathname);
  if (!destination) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = destination;
  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: [
    "/showroom",
    "/showroom/",
    "/elements/pages/:path*",
    "/product",
    "/product/:path*",
    "/featured_item",
    "/featured_item/:path*",
    "/demos",
    "/demos/:path*",
  ],
};
