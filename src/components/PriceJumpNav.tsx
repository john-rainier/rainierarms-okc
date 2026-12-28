"use client";

import { useEffect, useRef, useState } from "react";
import { GUNSMITHING_PRICE_GROUPS } from "@/lib/gunsmithing-prices";

function stickyOffset() {
  const headerH =
    Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) ||
    72;
  const jump = document.querySelector(".price-jump-bar");
  const jumpH = jump instanceof HTMLElement ? jump.getBoundingClientRect().height : 66;
  return headerH + jumpH;
}

function scrollActivePillInContainer(container: HTMLElement) {
  const active = container.querySelector(".price-jump-pill.is-active");
  if (!(active instanceof HTMLElement)) return;

  const containerRect = container.getBoundingClientRect();
  const pillRect = active.getBoundingClientRect();
  const nextLeft =
    container.scrollLeft +
    (pillRect.left - containerRect.left) -
    (container.clientWidth - pillRect.width) / 2;
  const maxLeft = Math.max(0, container.scrollWidth - container.clientWidth);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  container.scrollTo({
    left: Math.max(0, Math.min(nextLeft, maxLeft)),
    behavior: reduceMotion ? "auto" : "smooth",
  });
}

export function PriceJumpNav() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(GUNSMITHING_PRICE_GROUPS[0]?.id ?? "");

  useEffect(() => {
    const container = scrollerRef.current;
    if (!container) return;
    scrollActivePillInContainer(container);
  }, [activeId]);

  useEffect(() => {
    const sections = GUNSMITHING_PRICE_GROUPS.map((group) =>
      document.getElementById(group.id),
    ).filter((node): node is HTMLElement => Boolean(node));

    if (sections.length === 0) return;

    const syncActive = () => {
      const offset = stickyOffset() + 8;
      let current = sections[0]?.id ?? "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && sections.some((section) => section.id === hash)) {
        setActiveId(hash);
      } else {
        syncActive();
      }
    };

    syncFromHash();
    window.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("resize", syncActive);
    window.addEventListener("hashchange", syncFromHash);

    return () => {
      window.removeEventListener("scroll", syncActive);
      window.removeEventListener("resize", syncActive);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  return (
    <nav className="price-jump-bar" aria-label="Price list categories">
      <div className="price-jump" ref={scrollerRef}>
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
