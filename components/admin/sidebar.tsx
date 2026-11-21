import Link from "next/link";
import { Building2, LayoutDashboard, Mail, Megaphone, Stethoscope } from "lucide-react";
import { adminNav } from "@/config/navigation";

const icons = {
  dashboard: LayoutDashboard,
  notices: Megaphone,
  doctors: Stethoscope,
  departments: Building2,
  messages: Mail,
};

export default function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 bg-brand-dark text-gray-300 md:block">
      <div className="px-6 py-6 text-lg font-bold text-white">HDCL CMS</div>
      <nav className="space-y-1 px-3">
        {adminNav.map((item) => {
          const Icon = icons[item.icon];
          return (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-white/10 hover:text-white"
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
