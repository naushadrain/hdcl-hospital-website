import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next.js 16: "middleware" is now called "proxy".
// Handles locale detection and redirects "/" -> "/en".
export default createMiddleware(routing);

export const config = {
  // Skip API routes, the admin panel, Next internals and static files
  matcher: ["/((?!api|admin|_next|_vercel|.*\..*).*)"],
};
