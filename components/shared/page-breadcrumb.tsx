import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

type Crumb = { label: string; href?: string };

export default function PageBreadcrumb({ title, items }: { title: string; items: Crumb[] }) {
  return (
    <div className="bg-[#EDF7FD]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-3xl font-bold text-[#0B1220] md:text-4xl">{title}</h1>
        <nav aria-label="Breadcrumb" className="mt-3 flex flex-wrap items-center gap-1 text-sm text-gray-600">
          {items.map((item, i) => (
            <span key={item.label} className="flex items-center gap-1">
              {i > 0 && <ChevronRight size={14} />}
              {item.href ? (
                <Link href={item.href} className="hover:text-[#0756A5]">
                  {item.label}
                </Link>
              ) : (
                <span className="text-[#0756A5]">{item.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </div>
  );
}
