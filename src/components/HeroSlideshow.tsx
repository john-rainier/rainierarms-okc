"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { DEFAULT_HERO_SLIDES } from "@/lib/hero-slides";

const SLIDE_MS = 5500;
const IDLE_MS = 1400;

export type HeroSlide = {
  src: string;
  alt: string;
  label: string;
  frame: string;
  kenBurns: string;
  objectPosition?: string;
};

type Plane = { x: number; y: number };

function lerp(current: number, target: number, amount: number) {
  return current + (target - current) * amount;
}

function padSlide(value: number) {
  return String(value).padStart(2, "0");
}

function HeroScopeLines() {
  const ticks = [];
  for (let position = 80; position <= 920; position += 20) {
    const major = position % 100 === 0;
    const length = major ? 11 : 6;
    const opacity = major ? 0.9 : 0.55;
    ticks.push(
      <line key={`t-${position}`} x1={position} y1="10" x2={position} y2={10 + length} opacity={opacity} vectorEffect="non-scaling-stroke" />,
      <line key={`b-${position}`} x1={position} y1="990" x2={position} y2={990 - length} opacity={opacity} vectorEffect="non-scaling-stroke" />,
      <line key={`l-${position}`} x1="10" y1={position} x2={10 + length} y2={position} opacity={opacity} vectorEffect="non-scaling-stroke" />,
      <line key={`r-${position}`} x1="990" y1={position} x2={990 - length} y2={position} opacity={opacity} vectorEffect="non-scaling-stroke" />,
    );
  }

  return (
    <svg className="hero-scope-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none">
      <g className="hero-reticle-ticks" fill="none" stroke="rgba(244,244,245,0.42)" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {ticks}
      </g>
      <g fill="none" stroke="rgba(244,244,245,0.72)" strokeWidth="1" vectorEffect="non-scaling-stroke">
        <path d="M28 78 V28 H78" vectorEffect="non-scaling-stroke" />
        <path d="M922 28 H972 V78" vectorEffect="non-scaling-stroke" />
        <path d="M28 922 V972 H78" vectorEffect="non-scaling-stroke" />
        <path d="M922 972 H972 V922" vectorEffect="non-scaling-stroke" />
      </g>
      <g fill="none" stroke="#DB001F" strokeWidth="1" vectorEffect="non-scaling-stroke">
        <path d="M28 52 V28 H52" vectorEffect="non-scaling-stroke" />
        <path d="M948 28 H972 V52" vectorEffect="non-scaling-stroke" />
        <path d="M28 948 V972 H52" vectorEffect="non-scaling-stroke" />
        <path d="M948 972 H972 V948" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function HeroSlideshow({ slides = DEFAULT_HERO_SLIDES }: { slides?: readonly HeroSlide[] }) {
  const SLIDES = slides;
  const rootRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false, lastMove: 0 });
  const planesRef = useRef({
    bg: { x: 0, y: 0 } satisfies Plane,
    hud: { x: 0, y: 0 } satisfies Plane,
    optic: { x: 0, y: 0 } satisfies Plane,
  });
  const rafRef = useRef<number>(0);
  const reducedRef = useRef(false);
  const visibleRef = useRef(true);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lockTick, setLockTick] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const goTo = useCallback(
    (next: number) => {
      const resolved = (next + SLIDES.length) % SLIDES.length;
      if (resolved === index) return;
      setIndex(resolved);
      setLockTick((tick) => tick + 1);
    },
    [index, SLIDES.length],
  );

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
      setLockTick((tick) => tick + 1);
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [reducedMotion, paused, index, SLIDES.length]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.08 },
    );
    observer.observe(root);

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = root.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) {
        pointerRef.current.active = false;
        return;
      }
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointerRef.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
        active: true,
        lastMove: performance.now(),
      };
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const applyPlane = (name: string, plane: Plane) => {
      root.style.setProperty(`--hero-${name}-x`, `${plane.x.toFixed(2)}px`);
      root.style.setProperty(`--hero-${name}-y`, `${plane.y.toFixed(2)}px`);
    };

    const tick = (now: number) => {
      rafRef.current = window.requestAnimationFrame(tick);
      if (reducedRef.current || !visibleRef.current) {
        applyPlane("bg", { x: 0, y: 0 });
        applyPlane("hud", { x: 0, y: 0 });
        applyPlane("optic", { x: 0, y: 0 });
        return;
      }

      const pointer = pointerRef.current;
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const idle = !pointer.active || coarse || now - pointer.lastMove > IDLE_MS;
      const driftX = Math.sin(now / 4200) * 0.42 + Math.sin(now / 7100) * 0.18;
      const driftY = Math.cos(now / 5100) * 0.34 + Math.sin(now / 6300) * 0.16;
      const targetX = idle ? driftX : pointer.x;
      const targetY = idle ? driftY : pointer.y;
      const ease = idle ? 0.035 : 0.07;

      const planes = planesRef.current;
      planes.bg.x = lerp(planes.bg.x, -targetX * 8, ease);
      planes.bg.y = lerp(planes.bg.y, -targetY * 8, ease);
      planes.hud.x = lerp(planes.hud.x, targetX * 4, ease);
      planes.hud.y = lerp(planes.hud.y, targetY * 4, ease);
      planes.optic.x = lerp(planes.optic.x, targetX * 6, ease * 0.85);
      planes.optic.y = lerp(planes.optic.y, targetY * 6, ease * 0.85);

      applyPlane("bg", planes.bg);
      applyPlane("hud", planes.hud);
      applyPlane("optic", planes.optic);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const slide = SLIDES[index];
  const progressActive = !reducedMotion;

  return (
    <div
      ref={rootRef}
      className="hero-slideshow absolute inset-0"
      data-paused={paused ? "true" : "false"}
      data-reduced={reducedMotion ? "true" : "false"}
      data-locking={lockTick > 0 ? "true" : "false"}
    >
      <div className="hero-plane hero-plane-bg">
        {SLIDES.map((item, slideIndex) => {
          const active = slideIndex === index;
          return (
            <div
              key={item.src}
              className={`hero-slide ${active ? "is-active" : ""}`}
              aria-hidden={!active}
            >
              <div
                className={`hero-kenburns ${active && !reducedMotion ? item.kenBurns : ""}`}
                style={{ animationPlayState: paused ? "paused" : "running" }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="100vw"
                  preload={slideIndex === 0}
                  fetchPriority={slideIndex === 0 ? "high" : "low"}
                  loading={slideIndex === 0 ? "eager" : "lazy"}
                  className={`object-cover ${item.frame}`}
                  style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/85 to-graphite/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-graphite/30" />
      <div className="hero-lens-vignette pointer-events-none absolute inset-0" />
      <div className="hero-lens-sheen pointer-events-none absolute inset-0" />

      <div
        key={lockTick}
        className="hero-plane hero-plane-scope pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <HeroScopeLines />
      </div>

      <div className="hero-tracker">
        <p className="hero-tracker-label">{slide.label}</p>
        <div className="hero-tracker-row">
          <div className="hero-tracker-dots" role="tablist" aria-label="Hero slides">
            {SLIDES.map((item, slideIndex) => {
              const active = slideIndex === index;
              return (
                <button
                  key={item.src}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show slide ${slideIndex + 1}: ${item.label}`}
                  className={`hero-dot ${active ? "is-active" : ""}`}
                  onClick={() => goTo(slideIndex)}
                >
                  {active ? (
                    <>
                      <span className="hero-dot-ring" />
                      <span className="hero-dot-core" />
                      <span
                        key={index}
                        className={`hero-dot-progress ${progressActive ? "is-running" : ""}`}
                      />
                    </>
                  ) : (
                    <span className="hero-dot-idle" />
                  )}
                </button>
              );
            })}
          </div>
          <p className="hero-tracker-count">
            {padSlide(index + 1)} / {padSlide(SLIDES.length)}
          </p>
          {reducedMotion ? null : (
            <button
              type="button"
              className="hero-tracker-toggle"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? "Play" : "Pause"}
            </button>
          )}
        </div>
        <p className="hero-tracker-geo">35.43° N · 97.69° W // OKC</p>
      </div>

      <p className="sr-only" aria-live="polite">
        {slide.label}
      </p>
    </div>
  );
}
