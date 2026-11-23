"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, CalendarDays, Droplets, HeartPulse, MapPin, Search, SearchX, Users, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useDebounce } from "@/hooks/use-debounce";
import type { Camp, CampCategory } from "@/lib/constants";
import { cn } from "@/lib/utils";

const filters: ("all" | CampCategory)[] = ["all", "heartCare", "diabetes", "community"];

const categoryStyle: Record<CampCategory, { icon: typeof HeartPulse; bg: string }> = {
  heartCare: { icon: HeartPulse, bg: "from-brand-red to-[#c23a24]" },
  diabetes: { icon: Droplets, bg: "from-brand to-brand-dark" },
  community: { icon: Users, bg: "from-[#0e7c86] to-brand" },
};

export default function CampsExplorer({ camps }: { camps: Camp[] }) {
  const t = useTranslations("campsPage");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const debounced = useDebounce(query, 200);

  const results = useMemo(() => {
    const q = debounced.trim().toLowerCase();
    return camps.filter((c) => {
      if (filter !== "all" && c.category !== filter) return false;
      if (!q) return true;
      return [c.title, c.description, c.location, ...c.services].some((s) => s.toLowerCase().includes(q));
    });
  }, [camps, filter, debounced]);

  const reset = () => {
    setQuery("");
    setFilter("all");
  };

  return (
    <>
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-sm font-semibold tracking-wider text-brand-red uppercase">{t("listEyebrow")}</p>
          <h2 className="text-3xl font-bold text-gray-900">{t("listTitle")}</h2>
          <p className="mt-2 text-gray-500">{t("listDescription")}</p>
        </div>

        <div className="relative w-full md:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            className="w-full rounded-full border border-gray-200 bg-white py-2.5 pr-9 pl-10 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={t("clearSearch")}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-gray-700"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={t("filterLabel")}>
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={cn(
              "rounded-full border px-5 py-2 text-sm font-medium transition",
              filter === f
                ? "border-brand bg-brand text-white shadow-sm"
                : "border-gray-200 bg-white text-gray-700 hover:border-brand hover:text-brand",
            )}
          >
            {t(f)}
          </button>
        ))}
      </div>

      <p className="mb-4 text-sm text-gray-500" aria-live="polite">
        {t("resultCount", { count: results.length })}
      </p>

      {results.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 py-14 text-center text-gray-500">
          <SearchX size={36} className="mb-3" />
          <p>{t("noResults")}</p>
          <button type="button" onClick={reset} className="mt-4 text-sm font-semibold text-brand hover:underline">
            {t("resetFilters")}
          </button>
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {results.map((camp) => {
            const style = categoryStyle[camp.category];
            const Icon = style.icon;
            return (
              <article
                key={camp.id}
                className="group animate-in fade-in zoom-in-95 flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={cn("relative flex h-40 items-center justify-center bg-gradient-to-br text-white", style.bg)}>
                  <Icon size={64} strokeWidth={1.3} className="transition-transform duration-500 group-hover:scale-110" />
                  <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-red">
                    {t(camp.category)}
                  </span>
                  {camp.featured && (
                    <span className="absolute top-4 right-4 rounded-full bg-brand-dark/80 px-3 py-1 text-xs font-semibold">
                      {t("featured")}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold text-gray-900">{camp.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-500">{camp.description}</p>

                  <div className="mt-5 space-y-3 border-t pt-4 text-sm text-gray-600">
                    <p className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-brand-red" /> {camp.date}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-brand" /> {camp.location}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {camp.services.map((service) => (
                      <span key={service} className="rounded-full bg-brand-light px-3 py-1 text-xs font-medium text-brand">
                        {service}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-brand py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                    >
                      {t("contactDetails")} <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
