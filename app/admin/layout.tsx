import type { Metadata } from "next";
import { geistMono, geistSans } from "@/lib/fonts";
import "../globals.css";

// Separate root layout for the admin CMS (not localized).
export const metadata: Metadata = {
  title: "Admin | HDCL CMS",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) add attributes to <body> */}
      <body className="min-h-full bg-gray-50" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
