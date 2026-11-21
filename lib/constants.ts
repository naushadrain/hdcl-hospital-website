import type { Department } from "@/zod/department.schema";
import type { Doctor } from "@/zod/doctor.schema";

// Sample CMS content. Replace with data from your database / CMS API later.

export const departments: Department[] = [
  { slug: "cardiology", name: "Cardiology", icon: "heart", description: "Diagnosis and treatment of heart and blood vessel conditions." },
  { slug: "neurology", name: "Neurology", icon: "brain", description: "Care for disorders of the brain, spine and nervous system." },
  { slug: "orthopedics", name: "Orthopedics", icon: "bone", description: "Bone, joint and muscle care including surgery and rehab." },
  { slug: "pediatrics", name: "Pediatrics", icon: "baby", description: "Complete healthcare for infants, children and adolescents." },
  { slug: "gynecology", name: "Gynecology & Obstetrics", icon: "users", description: "Women's health, pregnancy care and safe delivery." },
  { slug: "general-medicine", name: "General Medicine", icon: "stethoscope", description: "Primary care and treatment for common illnesses." },
];

export const doctors: Doctor[] = [
  { id: "1", name: "Dr. Aarav Sharma", specialization: "Cardiologist", department: "Cardiology", qualification: "MBBS, MD, DM", experience: 15 },
  { id: "2", name: "Dr. Sita Karki", specialization: "Gynecologist", department: "Gynecology & Obstetrics", qualification: "MBBS, MS", experience: 12 },
  { id: "3", name: "Dr. Ramesh Thapa", specialization: "Orthopedic Surgeon", department: "Orthopedics", qualification: "MBBS, MS (Ortho)", experience: 10 },
  { id: "4", name: "Dr. Priya Adhikari", specialization: "Pediatrician", department: "Pediatrics", qualification: "MBBS, MD", experience: 8 },
];

export const services = [
  { title: "Emergency & Trauma", icon: "siren", description: "24/7 emergency unit with ambulance support." },
  { title: "Outpatient (OPD)", icon: "clipboard", description: "Specialist consultations every working day." },
  { title: "Laboratory", icon: "flask", description: "Accurate pathology and diagnostic tests." },
  { title: "Radiology", icon: "scan", description: "X-ray, ultrasound, CT and digital imaging." },
  { title: "Pharmacy", icon: "pill", description: "In-house pharmacy open around the clock." },
  { title: "Health Check-up", icon: "activity", description: "Preventive health packages for all ages." },
] as const;

export const facilities = [
  "Intensive Care Unit (ICU)",
  "Modern Operation Theatres",
  "Neonatal ICU (NICU)",
  "Dialysis Unit",
  "Digital X-Ray & CT Scan",
  "24/7 Ambulance Service",
  "Private & General Wards",
  "Physiotherapy Center",
];

export const stats = [
  { label: "Expert Doctors", value: "50+" },
  { label: "Hospital Beds", value: "150" },
  { label: "Happy Patients", value: "25k+" },
  { label: "Years of Service", value: "15+" },
];

export type Notice = {
  slug: string;
  title: string;
  date: string; // ISO date (YYYY-MM-DD)
  category: "Notice" | "News" | "Event";
  excerpt: string;
  content: string;
};

export const notices: Notice[] = [
  {
    slug: "free-health-camp-2026",
    title: "Free Health Camp on December 5",
    date: "2026-11-18",
    category: "Event",
    excerpt: "Join our free general health check-up camp for the local community.",
    content:
      "HDCL Hospital is organizing a free health camp on December 5 from 9:00 AM to 3:00 PM. Services include blood pressure, blood sugar, eye check-up and consultation with general physicians. All are welcome.",
  },
  {
    slug: "new-opd-hours",
    title: "Revised OPD Hours from December",
    date: "2026-11-10",
    category: "Notice",
    excerpt: "Outpatient department timings will change starting December 1.",
    content:
      "From December 1, OPD services will run Sunday to Friday, 8:00 AM to 5:00 PM. Emergency services remain available 24/7.",
  },
  {
    slug: "new-ct-scan-machine",
    title: "New 128-Slice CT Scan Installed",
    date: "2026-10-28",
    category: "News",
    excerpt: "Our radiology department now offers faster and more precise imaging.",
    content:
      "We have installed a new 128-slice CT scanner that provides faster scans with lower radiation dose, improving diagnosis for cardiac, neuro and trauma cases.",
  },
];

export const galleryItems = [
  { title: "Reception", color: "from-sky-200 to-blue-300" },
  { title: "ICU", color: "from-cyan-200 to-teal-300" },
  { title: "Operation Theatre", color: "from-indigo-200 to-blue-300" },
  { title: "Health Camp", color: "from-emerald-200 to-teal-300" },
];
