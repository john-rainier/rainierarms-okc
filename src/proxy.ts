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

function isFilePath(pathname: string): boolean {
  const last = pathname.split("/").pop() ?? "";
  return last.includes(".");
}

function redirectTo(request: NextRequest, pathname: string, status: 301 | 308) {
  const url = new URL(request.url);
  url.pathname = pathname;
  return NextResponse.redirect(url, status);
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const destination = destinationFor(pathname);
  if (destination) {
    return redirectTo(request, destination, 301);
  }

  if (
    pathname !== "/" &&
    !pathname.endsWith("/") &&
    !pathname.startsWith("/.well-known/") &&
    !isFilePath(pathname)
  ) {
    return redirectTo(request, `${pathname}/`, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
