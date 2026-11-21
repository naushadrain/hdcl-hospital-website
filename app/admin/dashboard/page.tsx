import DashboardStats from "@/components/admin/dashboard-stats";
import { notices } from "@/lib/constants";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      <DashboardStats />

      <section id="notices" className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-semibold text-gray-900">Recent notices</h2>
        <table className="w-full text-left text-sm">
          <thead className="text-gray-500">
            <tr>
              <th className="pb-2 font-medium">Title</th>
              <th className="pb-2 font-medium">Category</th>
              <th className="pb-2 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {notices.map((n) => (
              <tr key={n.slug} className="border-t">
                <td className="py-3">{n.title}</td>
                <td className="py-3">{n.category}</td>
                <td className="py-3 text-gray-500">{n.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
