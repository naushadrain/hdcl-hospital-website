// `key` maps to messages/<locale>.json -> "nav.<key>"
export type NavItem = { key: string; href: string };

// Header menu
export const mainNav: NavItem[] = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "services", href: "/services" },
  { key: "departments", href: "/departments" },
  { key: "doctors", href: "/doctors" },
  { key: "camps", href: "/camps" },
  { key: "notices", href: "/notices" },
  { key: "contact", href: "/contact" },
];

// Footer "Quick Links" (header items + pages that don't fit in the header)
export const footerNav: NavItem[] = [
  ...mainNav.filter((i) => i.key !== "home"),
  { key: "gallery", href: "/gallery" },
  { key: "faq", href: "/faq" },
];

/** True when `href` is the current page (or a parent of it, e.g. /notices for /notices/x). */
export function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export const adminNav = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "dashboard" },
  { label: "Notices", href: "/admin/dashboard#notices", icon: "notices" },
  { label: "Doctors", href: "/admin/dashboard#doctors", icon: "doctors" },
  { label: "Departments", href: "/admin/dashboard#departments", icon: "departments" },
  { label: "Messages", href: "/admin/dashboard#messages", icon: "messages" },
] as const;
