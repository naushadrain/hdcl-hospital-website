"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, ImageIcon, X, ZoomIn } from "lucide-react";
import type { GalleryCategory, GalleryItem } from "@/lib/constants";
import { cn } from "@/lib/utils";

const categories: ("all" | GalleryCategory)[] = ["all", "hospital", "team", "staff", "facilities", "camps"];

type Props = {
  items: GalleryItem[];
  /** Show the category filter buttons (gallery page) */
  filterable?: boolean;
};

export default function GalleryGrid({ items, filterable = false }: Props) {
  const t = useTranslations("gallery");
  const [category, setCategory] = useState<(typeof categories)[number]>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const visible = useMemo(
    () => (category === "all" ? items : items.filter((i) => i.category === category)),
    [items, category],
  );
  // Only real photos can be opened in the lightbox
  const photos = useMemo(() => visible.filter((i) => i.image), [visible]);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setOpenIndex((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length],
  );

  // Keyboard controls + lock page scroll while the lightbox is open
  useEffect(() => {
    if (openIndex === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [openIndex, close, step]);

  const current = openIndex === null ? null : photos[openIndex];

  return (
    <>
      {filterable && (
        <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label={t("filter")}>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={cn(
                "rounded-full border px-5 py-2 text-sm font-medium transition",
                category === c
                  ? "border-brand bg-brand text-white shadow-sm"
                  : "border-gray-200 bg-white text-gray-700 hover:border-brand hover:text-brand",
              )}
            >
              {t(c)}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {visible.map((item) =>
          item.image ? (
            <button
              key={item.title}
              type="button"
              onClick={() => setOpenIndex(photos.indexOf(item))}
              className="group relative aspect-square overflow-hidden rounded-2xl bg-gray-100 text-left focus-visible:ring-4 focus-visible:ring-brand/40 focus-visible:outline-none"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover object-top transition duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/75 via-black/0 to-black/0 p-3 opacity-95 transition group-hover:opacity-100">
                <span className="flex items-end justify-between gap-2 text-white">
                  <span className="min-w-0">
                    <span className="block text-sm leading-tight font-semibold">{item.title}</span>
                    {item.subtitle && (
                      <span className="mt-0.5 block text-xs leading-tight text-white/80">{item.subtitle}</span>
                    )}
                  </span>
                  <ZoomIn size={16} className="shrink-0 opacity-0 transition group-hover:opacity-100" />
                </span>
              </span>
            </button>
          ) : (
            <figure
              key={item.title}
              className={cn(
                "flex aspect-square flex-col items-center justify-center rounded-2xl bg-gradient-to-br p-3 text-center text-brand-dark",
                item.color,
              )}
            >
              <ImageIcon size={34} className="opacity-60" />
              <figcaption className="mt-2 text-sm font-medium">{item.title}</figcaption>
              <span className="mt-1 text-xs opacity-60">{t("comingSoon")}</span>
            </figure>
          ),
        )}
      </div>

      {/* Lightbox */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="animate-in fade-in fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 duration-200"
          onClick={close}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label={t("close")}
            className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X size={26} />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label={t("previous")}
                className="absolute left-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 md:left-6"
              >
                <ChevronLeft size={30} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label={t("next")}
                className="absolute right-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 md:right-6"
              >
                <ChevronRight size={30} />
              </button>
            </>
          )}

          <figure className="flex max-h-full w-full max-w-4xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[75vh] w-full">
              <Image key={current.title} src={current.image!} alt={current.title} fill sizes="90vw" className="animate-in zoom-in-95 object-contain duration-300" />
            </div>
            <figcaption className="mt-4 text-center text-white">
              <span className="block text-lg font-semibold">{current.title}</span>
              {current.subtitle && <span className="block text-sm text-white/80">{current.subtitle}</span>}
              <span className="mt-1 block text-xs text-white/60">
                {openIndex! + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
