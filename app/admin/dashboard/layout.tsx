import AdminHeader from "@/components/admin/admin-header";
import Sidebar from "@/components/admin/sidebar";

export default function DashboardLayout({ children }: LayoutProps<"/admin/dashboard">) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <AdminHeader />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
