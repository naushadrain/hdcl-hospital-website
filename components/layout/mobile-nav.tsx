"use client";

import NextLink from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { mainNav } from "@/config/navigation";
import LanguageSwitcher from "./language-switcher";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const t = useTranslations();

  return (
    <div className="lg:hidden">
      <button
        aria-label={t("common.menu")}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="p-1"
      >
        {open ? <X size={27} /> : <Menu size={27} />}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-20 border-b bg-white shadow-lg">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {mainNav.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-gray-100 py-3 font-medium text-gray-700 last:border-0"
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
            <div className="flex items-center justify-between pt-4">
              <LanguageSwitcher className="text-gray-700" />
              <NextLink href="/admin/login" className="text-sm text-brand">
                {t("common.login")}
              </NextLink>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
