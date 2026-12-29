"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/site-config";

export function Header({
  phoneDisplay = STORE_PHONE_DISPLAY,
  phoneTel = STORE_PHONE_TEL,
}: {
  phoneDisplay?: string;
  phoneTel?: string;
}) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(72);
  const [menuPath, setMenuPath] = useState(pathname);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const node = headerRef.current;
    if (!node) return;

    const syncHeight = () => {
      document.documentElement.style.setProperty("--header-h", `${node.offsetHeight}px`);
    };

    const syncMenuTop = () => {
      syncHeight();
      setMenuTop(Math.round(node.getBoundingClientRect().bottom));
    };

    syncMenuTop();
    const observer = new ResizeObserver(syncMenuTop);
    observer.observe(node);
    window.addEventListener("scroll", syncMenuTop, { passive: true });
    window.addEventListener("resize", syncMenuTop);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", syncMenuTop);
      window.removeEventListener("resize", syncMenuTop);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50">
      <div className="border-b border-hairline bg-graphite/95 backdrop-blur-md">
        <div className="container-pad flex h-[72px] items-center justify-between gap-4">
          <Link href="/" className="flex min-h-11 min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
            <Image
              src="/brand/okc-logo.png"
              alt="Rainier Arms OKC"
              width={52}
              height={52}
              className="h-11 w-11 shrink-0 object-contain"
            />
            <span className="leading-tight">
              <span className="block whitespace-nowrap font-display text-sm font-extrabold uppercase tracking-[0.16em] text-bone sm:text-base">
                Rainier Arms
              </span>
              <span className="block whitespace-nowrap font-mono text-[12px] leading-4 uppercase tracking-[0.2em] text-bone/80">
                Oklahoma City
              </span>
            </span>
          </Link>
          <nav className="hidden items-center gap-3 min-[1366px]:flex min-[1366px]:gap-4" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.1em] text-bone hover:text-crimson"
              >
                {link.label}
              </Link>
            ))}
            <a className="btn btn-primary whitespace-nowrap" href={`tel:${phoneTel}`}>
              {phoneDisplay}
            </a>
          </nav>
          <button
            type="button"
            className="btn btn-ghost min-[1366px]:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-graphite min-[1366px]:hidden"
          style={{ top: menuTop }}
        >
          <nav className="container-pad flex min-h-full flex-col py-3" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex min-h-[48px] items-center border-b border-hairline font-display text-[0.95rem] font-extrabold uppercase tracking-[0.16em] text-bone"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              className="btn btn-primary mt-6 w-full"
              href={`tel:${phoneTel}`}
              onClick={() => setOpen(false)}
            >
              Call {phoneDisplay}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
