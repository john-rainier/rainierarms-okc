"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/site-config";

export function Header({
  phoneDisplay = STORE_PHONE_DISPLAY,
  phoneTel = STORE_PHONE_TEL,
}: {
  phoneDisplay?: string;
  phoneTel?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-graphite/90 backdrop-blur-md">
      <div className="container-pad flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/brand/okc-logo.png" alt="Rainier Arms OKC" width={52} height={52} className="h-11 w-11 shrink-0 object-contain" />
          <span className="leading-tight">
            <span className="block whitespace-nowrap font-display text-sm font-extrabold uppercase tracking-[0.16em] text-bone sm:text-base">
              Rainier Arms
            </span>
            <span className="block whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-bone/80">
              Oklahoma City
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-3 min-[1366px]:flex min-[1366px]:gap-4">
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
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div className="border-t border-hairline bg-charcoal min-[1366px]:hidden">
          <nav className="container-pad flex flex-col gap-4 py-5">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="font-display text-2xl" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <a className="btn btn-primary" href={`tel:${phoneTel}`}>
              Call {phoneDisplay}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
