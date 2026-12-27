"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SHOWCASE } from "@/lib/showcase";

const SLIDE_MS = 5500;
const IDLE_MS = 1400;

const SLIDES = [
  {
    src: SHOWCASE.buildingFront.src,
    alt: SHOWCASE.buildingFront.alt,
    label: "EXTERIOR // 3208 COOKE WAY",
    frame: "hero-frame-a",
    kenBurns: "hero-kenburns-a",
  },
  {
    src: SHOWCASE.packedShowroomFloor.src,
    alt: SHOWCASE.packedShowroomFloor.alt,
    label: "SHOWROOM // FLAGSHIP FLOOR",
    frame: "hero-frame-b",
    kenBurns: "hero-kenburns-b",
  },
  {
    src: SHOWCASE.showroomCounter.src,
    alt: SHOWCASE.showroomCounter.alt,
    label: "OPTICS & PARTS // GLASS COUNTER",
    frame: "hero-frame-c",
    kenBurns: "hero-kenburns-c",
  },
  {
    src: SHOWCASE.staccatoSuppressed.src,
    alt: SHOWCASE.staccatoSuppressed.alt,
    label: "STACCATO & NFA // 2011S",
    frame: "hero-frame-d",
    kenBurns: "hero-kenburns-d",
  },
] as const;

type Plane = { x: number; y: number };

function lerp(current: number, target: number, amount: number) {
  return current + (target - current) * amount;
}

function padSlide(value: number) {
  return String(value).padStart(2, "0");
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

export function HeroSlideshow() {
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
    [index],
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
  }, [reducedMotion, paused, index]);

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
      planes.optic.x = lerp(planes.optic.x, targetX * 18, ease * 0.85);
      planes.optic.y = lerp(planes.optic.y, targetY * 18, ease * 0.85);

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
                  alt={active ? item.alt : ""}
                  fill
                  sizes="100vw"
                  preload={slideIndex === 0}
                  fetchPriority={slideIndex === 0 ? "high" : "low"}
                  loading={slideIndex === 0 ? undefined : "eager"}
                  className={`object-cover ${item.frame}`}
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

      <div className="hero-plane hero-plane-hud pointer-events-none absolute inset-0">
        <span className="hero-bracket hero-bracket-tl" />
        <span className="hero-bracket hero-bracket-tr" />
        <span className="hero-bracket hero-bracket-bl" />
        <span className="hero-bracket hero-bracket-br" />
      </div>

      <div
        key={lockTick}
        className={`hero-plane hero-plane-optic pointer-events-none absolute hidden sm:block ${lockTick > 0 && !reducedMotion ? "is-locking" : ""}`}
        aria-hidden="true"
      >
        <svg className="hero-optic-svg" viewBox="0 0 220 220" fill="none">
          <circle className="hero-optic-halo-back" cx="110" cy="110" r="86" />
          <circle className="hero-optic-halo" cx="110" cy="110" r="86" />
          <g className="hero-optic-segments">
            <circle className="hero-optic-segments-back" cx="110" cy="110" r="74" />
            <circle cx="110" cy="110" r="74" />
            <path d="M110 28v14M110 178v14M28 110h14M178 110h14" />
            <path d="M52 52l10 10M158 52l-10 10M52 168l10-10M158 168l-10-10" />
          </g>
          <circle className="hero-optic-inner" cx="110" cy="110" r="46" />
          <circle className="hero-optic-reticle" cx="110" cy="110" r="18" />
          <path className="hero-optic-cross" d="M110 86v12M110 122v12M86 110h12M122 110h12" />
          <circle className="hero-optic-dot" cx="110" cy="110" r="3.4" />
        </svg>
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
