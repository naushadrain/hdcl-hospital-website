"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { isActivePath, mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-6 lg:flex">
      {mainNav.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.key}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative py-2 text-sm font-medium transition hover:text-brand",
              "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand-red after:transition-transform hover:after:scale-x-100",
              active ? "text-brand after:scale-x-100" : "text-gray-700",
            )}
          >
            {t(item.key)}
          </Link>
        );
      })}
    </nav>
  );
}
