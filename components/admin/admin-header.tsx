import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";

export default function AdminHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <p className="text-sm text-gray-500">Hospital Content Management</p>
      <div className="flex items-center gap-5 text-sm">
        <Link href="/" className="flex items-center gap-1 text-gray-600 hover:text-brand">
          <ExternalLink size={15} /> View site
        </Link>
        <Link href="/admin/login" className="flex items-center gap-1 text-gray-600 hover:text-brand-red">
          <LogOut size={15} /> Logout
        </Link>
      </div>
    </header>
  );
}
