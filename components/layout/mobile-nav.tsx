"use client";

import NextLink from "next/link";
import { useEffect, useState } from "react";
import { CalendarDays, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { isActivePath, mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";
import LanguageSwitcher from "./language-switcher";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const t = useTranslations();
  const pathname = usePathname();

  // Close with the Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        aria-label={t("common.menu")}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="rounded-lg p-1.5 text-gray-800 hover:bg-gray-100"
      >
        {open ? <X size={27} /> : <Menu size={27} />}
      </button>

      {open && (
        <>
          {/* Tap outside to close */}
          <button aria-hidden tabIndex={-1} onClick={close} className="fixed inset-0 top-20 -z-10 bg-black/20" />
          <div
            id="mobile-menu"
            className="animate-in fade-in slide-in-from-top-2 absolute inset-x-0 top-20 border-b bg-white shadow-lg duration-200"
          >
            <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
              {mainNav.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "border-b border-gray-100 py-3 font-medium last:border-0",
                      active ? "text-brand" : "text-gray-700",
                    )}
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={close}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-brand-red py-3 font-semibold text-white"
              >
                <CalendarDays size={18} /> {t("common.contactUs")}
              </Link>
              <div className="flex items-center justify-between pt-4">
                <LanguageSwitcher className="text-gray-700" />
                <NextLink href="/admin/login" className="text-sm text-brand">
                  {t("common.login")}
                </NextLink>
              </div>
            </nav>
          </div>
        </>
      )}
    </div>
  );
}
