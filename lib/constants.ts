import type { Department } from "@/zod/department.schema";
import type { Doctor } from "@/zod/doctor.schema";

// Hospital content. Later this will come from the database via the admin CMS.

export const departments: Department[] = [
  {
    slug: "cardiology",
    name: "Cardiology",
    icon: "heart",
    description: "Diagnosis and treatment of heart conditions by consultant cardiologists, with ECG, Echo, TMT and Holter monitoring.",
  },
  {
    slug: "general-medicine",
    name: "General Medicine (Physician)",
    icon: "stethoscope",
    description: "Consultant physician care for diabetes, blood pressure, thyroid and other medical conditions.",
  },
  {
    slug: "pathology",
    name: "Pathology / Laboratory",
    icon: "flask",
    description: "Comprehensive laboratory services including blood sugar, HbA1c, lipid profile, kidney and liver function tests.",
  },
];

// Photos: optimized copies in public/images/doctors/ (originals stay in public/images/)
export const doctors: Doctor[] = [
  {
    id: "bal-krishna-orgyan",
    name: "Dr. Bal Krishna Orgyan",
    role: "Chairman",
    specialization: "Chairman, HDCL",
    department: "Management",
    photo: "/images/doctors/bal-krishna-orgyan.webp",
  },
  {
    id: "sanjay-prasad-sah",
    name: "Dr. Sanjay Prasad Sah",
    role: "Director",
    specialization: "Consultant Physician",
    department: "General Medicine",
    qualification: "MBBS, MD",
    background: "Consultant Physician with over 16 years of experience",
    photo: "/images/doctors/sanjay-prasad-sah.webp",
  },
  {
    id: "rajesh-shah",
    name: "Dr. Rajesh Shah",
    specialization: "Consultant Cardiologist",
    department: "Cardiology",
    qualification: "MBBS, MD (Cardiology)",
    background: "Consultant Cardiologist at Sahid Gangalal National Heart Centre",
    photo: "/images/doctors/rajesh-shah.webp",
  },
  {
    id: "dipendra-singh",
    name: "Dr. Dipendra Singh",
    specialization: "Consultant Cardiologist",
    department: "Cardiology",
    qualification: "MBBS, MD, DM Cardiology",
    background: "Consultant Cardiologist from Nobel Medical College, Biratnagar",
    photo: "/images/doctors/dipendra-singh.webp",
  },
];

// Visiting specialist schedule. `specialty` and `schedule` are translation keys
// under "schedule.*" in messages/<locale>.json.
export const visitingSchedule = [
  { doctorId: "rajesh-shah", specialty: "cardiology", schedule: "announced" },
  { doctorId: "dipendra-singh", specialty: "cardiology", schedule: "announced" },
  { doctorId: "sanjay-prasad-sah", specialty: "physician", schedule: "regularOpd" },
] as const;

export const services = [
  { title: "OPD Consultations", icon: "clipboard", description: "Consultations with visiting cardiologists and our consultant physician." },
  { title: "ECG & Echocardiogram", icon: "heartPulse", description: "Heart rhythm recording and ultrasound imaging of the heart (Echo)." },
  { title: "TMT & Holter ECG", icon: "activity", description: "Treadmill stress test and 24-hour Holter heart monitoring." },
  { title: "Laboratory Services", icon: "flask", description: "Comprehensive pathology and diagnostic blood tests." },
  { title: "Whole Body Checkup", icon: "shield", description: "Deluxe and General health checkup packages." },
  { title: "Free Health Camps", icon: "users", description: "Free screening camps and school health awareness programs." },
] as const;

export const facilities = [
  "ECG (Electrocardiogram)",
  "Echocardiogram (Echo)",
  "TMT (Treadmill Test)",
  "Holter ECG Monitoring",
  "Comprehensive Laboratory",
  "Deluxe Whole Body Checkup",
  "General Whole Body Checkup",
  "Free Health Screening Camps",
];

export const stats = [
  { label: "Consultant Specialists", value: "3" },
  { label: "Departments", value: "3" },
  { label: "Cardiac Tests (ECG · Echo · TMT · Holter)", value: "4" },
  { label: "Free Health Camps", value: "Regular" },
];

export type Notice = {
  slug: string;
  title: string;
  date: string; // ISO date (YYYY-MM-DD)
  category: "Notice" | "Schedule" | "Camp" | "Offer";
  excerpt: string;
  content: string;
};

// SAMPLE notices — replace with real announcements (or manage them from the admin panel).
export const notices: Notice[] = [
  {
    slug: "visiting-cardiologist-schedule",
    title: "Visiting Cardiologist Schedule",
    date: "2026-11-20",
    category: "Schedule",
    excerpt: "Consultant cardiologists will be available for OPD this month. Book your ticket in advance.",
    content:
      "Dr. Rajesh Shah and Dr. Dipendra Singh will be available for cardiac OPD consultations. Please contact 033-590107 or 9801324349 for exact dates, ticket times and advance booking.",
  },
  {
    slug: "free-health-screening-camp",
    title: "Free Health Screening Camp",
    date: "2026-11-15",
    category: "Camp",
    excerpt: "Free blood pressure, blood sugar and heart screening for the community.",
    content:
      "HDCL, with the support of NHDRA, is organizing a free health screening camp including blood pressure, blood sugar and basic heart check-ups. Everyone is welcome. Contact us for the date and venue.",
  },
  {
    slug: "whole-body-checkup-packages",
    title: "Whole Body Checkup Packages",
    date: "2026-11-01",
    category: "Offer",
    excerpt: "Deluxe and General whole body checkup packages are now available.",
    content:
      "Take care of your health with our Deluxe and General whole body checkup packages, including laboratory tests, ECG and physician consultation. Call 033-590107 for package details and prices.",
  },
];

export const galleryItems = [
  { title: "Cardiac OPD", color: "from-sky-100 to-blue-200" },
  { title: "Echo & ECG", color: "from-red-100 to-orange-200" },
  { title: "Laboratory", color: "from-blue-100 to-sky-200" },
  { title: "Free Health Camp", color: "from-red-100 to-rose-200" },
];
