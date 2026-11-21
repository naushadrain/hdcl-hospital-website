
import Link from "next/link";
import { Menu, Search, ChevronDown } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Doctors", href: "/doctors" },
  { name: "Facilities", href: "/departments" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
            H
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#0756A5]">
              HDCL HOSPITAL
            </h2>
            <p className="text-[10px] tracking-wider text-gray-500">
              CARE WITH COMPASSION
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="flex items-center gap-1 text-sm font-medium text-gray-700 transition hover:text-blue-700"
            >
              {link.name}
              {(link.name === "About" ||
                link.name === "Services") && (
                <ChevronDown size={15} />
              )}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-5 lg:flex">
          <button aria-label="Search">
            <Search size={21} />
          </button>

          <Link
            href="/contact"
            className="rounded-full bg-[#0756A5] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#0B2340]"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={27} />
        </button>
      </div>
    </header>
  );
}
