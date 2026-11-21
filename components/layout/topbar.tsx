
import { Clock, Mail, Phone } from "lucide-react";

export default function Topbar() {
  return (
    <div className="hidden bg-[#0B2340] text-white md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 text-sm">
        <div className="flex items-center gap-6">
          <a href="tel:+977XXXXXXXXXX" className="flex items-center gap-2">
            <Phone size={14} />
            <span>+977-XXXXXXXXXX</span>
          </a>

          <a
            href="mailto:info@yourhospital.com"
            className="flex items-center gap-2"
          >
            <Mail size={14} />
            <span>info@yourhospital.com</span>
          </a>

          <div className="flex items-center gap-2">
            <Clock size={14} />
            <span>Sun - Fri: 8:00 AM - 5:00 PM</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a href="/admin/login" className="hover:text-blue-300">
            Login
          </a>
          <span className="text-gray-400">|</span>
          <span>English / नेपाली</span>
        </div>
      </div>
    </div>
  );
}
