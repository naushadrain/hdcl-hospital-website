// `key` maps to messages/<locale>.json -> "nav.<key>"
export type NavItem = { key: string; href: string };

export const mainNav: NavItem[] = [
  { key: "home", href: "/" },
  { key: "about", href: "/#about" },
  { key: "services", href: "/#services" },
  { key: "departments", href: "/#departments" },
  { key: "doctors", href: "/#doctors" },
  { key: "notices", href: "/notices" },
  { key: "contact", href: "/#contact" },
];

export const adminNav = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "dashboard" },
  { label: "Notices", href: "/admin/dashboard#notices", icon: "notices" },
  { label: "Doctors", href: "/admin/dashboard#doctors", icon: "doctors" },
  { label: "Departments", href: "/admin/dashboard#departments", icon: "departments" },
  { label: "Messages", href: "/admin/dashboard#messages", icon: "messages" },
] as const;
