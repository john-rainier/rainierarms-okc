"use client";

import { useCallback, useEffect, useRef } from "react";
import { StarRating } from "@/components/ReviewStars";

export type ReviewCarouselItem = {
  authorName: string;
  relativeTime: string;
  rating: number;
  text: string;
};

const AUTO_SCROLL_PX_PER_FRAME = 0.45;
const RESUME_DELAY_MS = 1800;

function reviewKey(review: ReviewCarouselItem, suffix: string) {
  return `${review.authorName}-${review.relativeTime}-${review.text.slice(0, 24)}-${suffix}`;
}

function ReviewCard({
  review,
  clone = false,
}: {
  review: ReviewCarouselItem;
  clone?: boolean;
}) {
  return (
    <blockquote
      data-review-card=""
      aria-hidden={clone || undefined}
      className="flex w-[85vw] max-w-[400px] shrink-0 flex-col self-stretch border border-hairline bg-charcoal p-6 md:w-[380px]"
    >
      <StarRating rating={review.rating} label={`${review.rating} out of 5 stars`} />
      <p className="mt-4 text-sm leading-7 text-bone/85">&ldquo;{review.text}&rdquo;</p>
      <footer className="mt-auto border-t border-hairline pt-4">
        <p className="font-display text-lg leading-tight">{review.authorName}</p>
        {review.relativeTime ? <p className="kicker mt-2">{review.relativeTime}</p> : null}
      </footer>
    </blockquote>
  );
}

export function ReviewsCarousel({ reviews }: { reviews: ReviewCarouselItem[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const scrollCarryRef = useRef(0);
  const skipWrapRef = useRef(false);
  const stepTimerRef = useRef<number | null>(null);
  const loopedReviews = reviews.length > 1 ? [...reviews, ...reviews] : reviews;

  const pause = useCallback(() => {
    pausedRef.current = true;
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const resumeSoon = useCallback(() => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false;
      resumeTimerRef.current = null;
    }, RESUME_DELAY_MS);
  }, []);

  const resumeNow = useCallback(() => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    pausedRef.current = false;
  }, []);

  const wrapScroll = useCallback(() => {
    const node = scrollerRef.current;
    if (!node || reviews.length < 2 || skipWrapRef.current) return;
    const loopWidth = node.scrollWidth / 2;
    if (loopWidth <= 0) return;
    if (node.scrollLeft > loopWidth) {
      node.scrollLeft -= loopWidth;
    } else if (node.scrollLeft < 0) {
      node.scrollLeft += loopWidth;
    }
  }, [reviews.length]);

  const step = useCallback(
    (direction: -1 | 1) => {
      const node = scrollerRef.current;
      if (!node) return;
      pause();
      skipWrapRef.current = true;
      const card = node.querySelector<HTMLElement>("[data-review-card]");
      const amount = (card?.offsetWidth ?? 380) + 24;
      const loopWidth = reviews.length > 1 ? node.scrollWidth / 2 : 0;

      if (loopWidth > 0 && direction < 0 && node.scrollLeft < amount) {
        node.scrollLeft += loopWidth;
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      node.scrollBy({ left: direction * amount, behavior: reduceMotion ? "auto" : "smooth" });

      if (stepTimerRef.current !== null) {
        window.clearTimeout(stepTimerRef.current);
      }
      stepTimerRef.current = window.setTimeout(() => {
        skipWrapRef.current = false;
        wrapScroll();
        resumeSoon();
        stepTimerRef.current = null;
      }, 700);
    },
    [pause, resumeSoon, reviews.length, wrapScroll],
  );

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const tick = () => {
      if (!pausedRef.current && !motionQuery.matches && reviews.length > 1) {
        scrollCarryRef.current += AUTO_SCROLL_PX_PER_FRAME;
        if (scrollCarryRef.current >= 1) {
          const stepPx = Math.floor(scrollCarryRef.current);
          node.scrollLeft += stepPx;
          scrollCarryRef.current -= stepPx;
          wrapScroll();
        }
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
      if (stepTimerRef.current !== null) {
        window.clearTimeout(stepTimerRef.current);
      }
    };
  }, [reviews.length, wrapScroll]);

  return (
    <div
      className="relative mt-10"
      onMouseEnter={pause}
      onMouseLeave={resumeNow}
      onFocusCapture={pause}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          resumeNow();
        }
      }}
    >
      <div className="mb-4 flex justify-end gap-2">
        <button
          type="button"
          className="reviews-carousel-arrow"
          aria-label="Previous reviews"
          onClick={() => step(-1)}
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          className="reviews-carousel-arrow"
          aria-label="Next reviews"
          onClick={() => step(1)}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div
        ref={scrollerRef}
        className="reviews-carousel flex items-stretch gap-6 overflow-x-auto pb-2"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Google review cards"
        onPointerDown={pause}
        onPointerUp={resumeSoon}
        onPointerCancel={resumeSoon}
        onTouchStart={pause}
        onTouchEnd={resumeSoon}
        onWheel={() => {
          pause();
          resumeSoon();
        }}
        onScroll={wrapScroll}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          }
        }}
      >
        {loopedReviews.map((review, index) => (
          <ReviewCard
            key={reviewKey(review, String(index))}
            review={review}
            clone={index >= reviews.length}
          />
        ))}
      </div>
    </div>
  );
}
