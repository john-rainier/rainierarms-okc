"use client";

import { useEffect, useState } from "react";
import { GUNSMITHING_PRICE_GROUPS } from "@/lib/gunsmithing-prices";

export function PriceJumpNav() {
  const [activeId, setActiveId] = useState(GUNSMITHING_PRICE_GROUPS[0]?.id ?? "");

  useEffect(() => {
    const sections = GUNSMITHING_PRICE_GROUPS.map((group) =>
      document.getElementById(group.id),
    ).filter((node): node is HTMLElement => Boolean(node));

    if (sections.length === 0) return;

    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && sections.some((section) => section.id === hash)) {
        setActiveId(hash);
      }
    };

    syncFromHash();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.15, 0.35, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("hashchange", syncFromHash);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  return (
    <nav className="price-jump-bar" aria-label="Price list categories">
      <div className="price-jump">
        {GUNSMITHING_PRICE_GROUPS.map((group) => {
          const isActive = activeId === group.id;
          return (
            <a
              key={group.id}
              className={`price-jump-pill${isActive ? " is-active" : ""}`}
              href={`#${group.id}`}
              aria-current={isActive ? "true" : undefined}
            >
              {group.jumpLabel}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
