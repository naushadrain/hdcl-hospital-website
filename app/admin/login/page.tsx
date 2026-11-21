import Link from "next/link";
import { Lock } from "lucide-react";

// UI only — authentication is not wired up yet (see lib/auth.ts).
export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-md">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-brand">
            <Lock size={22} />
          </div>
          <h1 className="text-xl font-bold text-gray-900">HDCL Admin Login</h1>
          <p className="mt-1 text-sm text-gray-500">Sign in to manage website content</p>
        </div>

        <form className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">Email</label>
            <input id="email" name="email" type="email" required className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-brand" />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-gray-700">Password</label>
            <input id="password" name="password" type="password" required className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-brand" />
          </div>
          <Link
            href="/admin/dashboard"
            className="block w-full rounded-lg bg-brand py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Sign in (demo)
          </Link>
        </form>
      </div>
    </div>
  );
}
