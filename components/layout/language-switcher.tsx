"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const labels = { en: "English", np: "नेपाली" } as const;

export default function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div className={cn("flex items-center gap-2 text-sm", className)}>
      {(Object.keys(labels) as (keyof typeof labels)[]).map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span className="opacity-50">/</span>}
          <Link
            href={pathname}
            locale={l}
            aria-current={locale === l ? "true" : undefined}
            className={cn("hover:underline", locale === l ? "font-semibold" : "opacity-80")}
          >
            {labels[l]}
          </Link>
        </span>
      ))}
    </div>
  );
}
