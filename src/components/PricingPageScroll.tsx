"use client";

import { useEffect } from "react";
import { GUNSMITHING_PRICE_GROUPS } from "@/lib/gunsmithing-prices";

function categoryIds() {
  return new Set(GUNSMITHING_PRICE_GROUPS.map((group) => group.id));
}

function applyPricingScroll() {
  const hash = window.location.hash.replace("#", "");
  if (hash && categoryIds().has(hash)) {
    const target = document.getElementById(hash);
    if (target) {
      target.scrollIntoView({ block: "start", behavior: "auto" });
      return;
    }
  }

  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

export function PricingPageScroll() {
  useEffect(() => {
    applyPricingScroll();

    const frame = window.requestAnimationFrame(() => {
      applyPricingScroll();
    });
    const timeout = window.setTimeout(() => {
      applyPricingScroll();
    }, 120);

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) applyPricingScroll();
    };
    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  return null;
}
