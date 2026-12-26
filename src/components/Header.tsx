"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/site-config";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-graphite/90 backdrop-blur-md">
      <div className="container-pad flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/brand/okc-logo.png" alt="Rainier Arms OKC" width={52} height={52} className="h-11 w-11 object-contain" />
          <span className="leading-tight">
            <span className="block font-display text-lg tracking-tight">Rainier Arms</span>
            <span className="kicker">Oklahoma City</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-4 xl:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="kicker hover:text-bone">
              {link.label}
            </Link>
          ))}
          <a className="btn btn-primary" href={`tel:${STORE_PHONE_TEL}`}>
            {STORE_PHONE_DISPLAY}
          </a>
        </nav>
        <button
          type="button"
          className="btn btn-ghost xl:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div className="border-t border-hairline bg-charcoal xl:hidden">
          <nav className="container-pad flex flex-col gap-4 py-5">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="font-display text-2xl" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/contact/" className="font-display text-2xl" onClick={() => setOpen(false)}>
              Contact
            </Link>
            <a className="btn btn-primary" href={`tel:${STORE_PHONE_TEL}`}>
              Call {STORE_PHONE_DISPLAY}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
