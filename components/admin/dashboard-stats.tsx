import { Building2, Mail, Megaphone, Stethoscope } from "lucide-react";
import { departments, doctors, notices } from "@/lib/constants";

const cards = [
  { label: "Doctors", value: doctors.length, icon: Stethoscope },
  { label: "Departments", value: departments.length, icon: Building2 },
  { label: "Notices", value: notices.length, icon: Megaphone },
  { label: "New Messages", value: 0, icon: Mail },
];

export default function DashboardStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ label, value, icon: Icon }) => (
        <div key={label} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-blue-50 p-3 text-brand">
            <Icon size={22} />
          </div>
          <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
