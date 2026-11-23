"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  /** Auto-slide interval in ms (set 0 to disable) */
  interval?: number;
  label: string;
  prevLabel?: string;
  nextLabel?: string;
};

// Slides visible per breakpoint — keep in sync with the `basis-*` classes below.
function getPerView() {
  if (typeof window === "undefined") return 4;
  if (window.matchMedia("(min-width: 1280px)").matches) return 4;
  if (window.matchMedia("(min-width: 1024px)").matches) return 3;
  if (window.matchMedia("(min-width: 640px)").matches) return 2;
  return 1;
}

/**
 * Auto-sliding carousel. Pauses on hover / keyboard focus / hidden tab,
 * supports arrows, dots and touch swipe, and does not auto-play for
 * users who prefer reduced motion.
 */
export default function AutoCarousel({ children, interval = 4000, label, prevLabel = "Previous", nextLabel = "Next" }: Props) {
  const slides = Children.toArray(children);
  const [perView, setPerView] = useState(4);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchX = useRef<number | null>(null);

  const maxIndex = Math.max(0, slides.length - perView);
  const pages = maxIndex + 1;

  // Track breakpoint + reduced-motion preference
  useEffect(() => {
    const update = () => {
      setPerView(getPerView());
      setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const go = useCallback((i: number) => setIndex(((i % pages) + pages) % pages), [pages]);
  const next = useCallback(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), [maxIndex]);
  const prev = useCallback(() => setIndex((i) => (i <= 0 ? maxIndex : i - 1)), [maxIndex]);

  // Keep index valid when perView changes
  const current = Math.min(index, maxIndex);

  // Auto-slide
  useEffect(() => {
    if (!interval || paused || reducedMotion || pages <= 1) return;
    const id = setInterval(() => {
      if (document.visibilityState === "visible") next();
    }, interval);
    return () => clearInterval(id);
  }, [interval, paused, reducedMotion, pages, next]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
    >
      <div
        className="overflow-hidden"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
          touchX.current = null;
        }}
      >
        <div
          className="-mx-3 flex transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${(current * 100) / perView}%)` }}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${slides.length}`}
              className="flex shrink-0 grow-0 basis-full px-3 pb-2 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {pages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label={prevLabel}
            className="rounded-full border border-brand/30 bg-white p-2 text-brand shadow-sm transition hover:bg-brand hover:text-white"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`${i + 1} / ${pages}`}
                aria-current={i === current ? "true" : undefined}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  i === current ? "w-8 bg-brand-red" : "w-2.5 bg-brand/25 hover:bg-brand/50",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label={nextLabel}
            className="rounded-full border border-brand/30 bg-white p-2 text-brand shadow-sm transition hover:bg-brand hover:text-white"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
