// TODO: Admin authentication is NOT implemented yet.
// Plan: verify credentials in a Server Action, set an httpOnly session cookie,
// and check it in app/admin/dashboard/layout.tsx (see Next.js "authentication" guide).
export type AdminSession = { email: string } | null;

export async function getAdminSession(): Promise<AdminSession> {
  return null;
}
