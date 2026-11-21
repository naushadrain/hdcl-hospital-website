import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { mainNav } from "@/config/navigation";

export default function Navbar() {
  const t = useTranslations("nav");

  return (
    <nav className="hidden items-center gap-7 lg:flex">
      {mainNav.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          className="text-sm font-medium text-gray-700 transition hover:text-[#0756A5]"
        >
          {t(item.key)}
        </Link>
      ))}
    </nav>
  );
}
