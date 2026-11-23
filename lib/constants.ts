import type { StaticImageData } from "next/image";
import { doctorPhotos, hospitalBuilding, staffPhotos } from "@/lib/images";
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

// Specialist team (shown in the auto-sliding carousel, in this order).
// Photos are imported in lib/images.ts (so browsers never show an old cached copy).
// To add one: put a portrait in public/images/doctors/, import it in lib/images.ts,
// add it to `doctorPhotos`, then set `photo: doctorPhotos["<doctor-id>"]` here.
// No photo yet? Leave `photo` out and the card shows initials.
export const doctors: Doctor[] = [
  {
    id: "bal-krishna-orgyan",
    name: "Dr. Bal Krishna Orgyan",
    role: "Chairman",
    specialization: "Consultant Cardiac Surgeon",
    department: "Cardiac Surgery",
    qualification: "MD, MCh (CTVS)",
    highlights: ["Heart Centre Coswig, Germany", "Chairman, NHDRA"],
    photo: doctorPhotos["bal-krishna-orgyan"],
  },
  {
    id: "sanjay-prasad-sah",
    name: "Dr. Sanjay Prasad Sah",
    role: "Chief Executive Director",
    specialization: "Consultant Physician",
    department: "General Medicine",
    qualification: "MBBS, MD (Internal Medicine)",
    highlights: ["Echocardiography Training, CIMS India", "Over 16 years of experience"],
    photo: doctorPhotos["sanjay-prasad-sah"],
  },
  {
    id: "dharmanath-yadav",
    name: "Dr. Dharmanath Yadav",
    specialization: "Interventional Cardiologist",
    department: "Cardiology",
    qualification: "MBBS, MD",
    highlights: ["Sahid Gangalal NHC, Kathmandu"],
    photo: doctorPhotos["dharmanath-yadav"],
  },
  {
    id: "rajesh-shah",
    name: "Dr. Rajesh Shah",
    specialization: "Consultant Cardiologist",
    department: "Cardiology",
    qualification: "MBBS, MD (Cardiology)",
    highlights: ["Sahid Gangalal NHC, Janakpurdham"],
    photo: doctorPhotos["rajesh-shah"],
  },
  {
    id: "kumud-kumar-dhital",
    name: "Dr. Kumud Kumar Dhital",
    specialization: "Sr. Consultant Cardiothoracic Surgeon",
    department: "Cardiothoracic Surgery",
    qualification: "BSc, MBChB (Oxon), FRCS (Eng), FRCS-CTh (UK), PhD, FRACS, FAMBC",
    highlights: ["Surgical Director, Heart & Lung Transplant and MCS Program"],
    photo: doctorPhotos["kumud-kumar-dhital"],
  },
  {
    id: "birjendra-kumar-sah",
    name: "Dr. Birjendra Kumar Sah",
    specialization: "Consultant Radiologist",
    department: "Radiology",
    qualification: "MBBS, MD (Radiology)",
    highlights: ["Provincial Hospital Lahan"],
    photo: doctorPhotos["birjendra-kumar-sah"],
  },
  {
    id: "dipendra-singh",
    name: "Dr. Dipendra Singh",
    specialization: "Consultant Cardiologist",
    department: "Cardiology",
    qualification: "MBBS, MD, DM Cardiology",
    highlights: ["Nobel Medical College, Biratnagar"],
    photo: doctorPhotos["dipendra-singh"],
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

// Animated counters. `key` -> messages "stats.<key>"
export const stats = [
  { key: "specialists", value: doctors.length, suffix: "" },
  { key: "departments", value: 3, suffix: "" },
  { key: "cardiacTests", value: 4, suffix: "" },
  { key: "experience", value: 16, suffix: "+" },
] as const;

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

// Gallery. `category` -> messages "gallery.<category>".
// Items without `image` show a "photo coming soon" tile — add photos to public/images/ and set `image`.
export type GalleryCategory = "hospital" | "team" | "staff" | "facilities" | "camps";
// title = name shown on the photo, subtitle = position (optional)
export type GalleryItem = { title: string; subtitle?: string; category: GalleryCategory; image?: string | StaticImageData; color: string };

// Hospital staff (shown in the gallery under "Hospital Staff").
// "name" is optional — leave it out and only the position is shown.
export const staff: { id: keyof typeof staffPhotos; name?: string; position: string }[] = [
  { id: "mamta-kumari-chaudhary", name: "Mamta Kumari Chaudhary", position: "Receptionist" },
  { id: "receptionist-2", position: "Receptionist" },
  { id: "nitesh-kumar-chaudhary", name: "Nitesh Kumar Chaudhary", position: "Lab Assistant" },
  { id: "health-assistant", name:"Amit Babu Sah", position: "Health Assistant" },
  { id: "sugawati-das-tatma", name: "Sugawati Das Tatma", position: "Cleaner" },
];

export const galleryItems: GalleryItem[] = [
  { title: "HDCL Hospital", category: "hospital", image: hospitalBuilding, color: "from-sky-100 to-blue-200" },
  { title: "Dr. Bal Krishna Orgyan", subtitle: "Chairman · Consultant Cardiac Surgeon", category: "team", image: doctorPhotos["bal-krishna-orgyan"], color: "from-sky-100 to-blue-200" },
  { title: "Dr. Sanjay Prasad Sah", subtitle: "Chief Executive Director · Consultant Physician", category: "team", image: doctorPhotos["sanjay-prasad-sah"], color: "from-sky-100 to-blue-200" },
  { title: "Dr. Rajesh Shah", subtitle: "Consultant Cardiologist", category: "team", image: doctorPhotos["rajesh-shah"], color: "from-sky-100 to-blue-200" },
  { title: "Dr. Dipendra Singh", subtitle: "Consultant Cardiologist", category: "team", image: doctorPhotos["dipendra-singh"], color: "from-sky-100 to-blue-200" },
  { title: "Dr. Dharmanath Yadav", subtitle: "Interventional Cardiologist", category: "team", image: doctorPhotos["dharmanath-yadav"], color: "from-sky-100 to-blue-200" },
  { title: "Dr. Kumud Kumar Dhital", subtitle: "Sr. Consultant Cardiothoracic Surgeon", category: "team", image: doctorPhotos["kumud-kumar-dhital"], color: "from-sky-100 to-blue-200" },
  { title: "Dr. Birjendra Kumar Sah", subtitle: "Consultant Radiologist", category: "team", image: doctorPhotos["birjendra-kumar-sah"], color: "from-sky-100 to-blue-200" },
  ...staff.map((s) => ({
    title: s.name ?? s.position,
    subtitle: s.name ? s.position : undefined,
    category: "staff" as const,
    image: staffPhotos[s.id],
    color: "from-sky-100 to-blue-200",
  })),
  { title: "Cardiac OPD", category: "facilities", color: "from-sky-100 to-blue-200" },
  { title: "Echo & ECG", category: "facilities", color: "from-red-100 to-orange-200" },
  { title: "Laboratory", category: "facilities", color: "from-blue-100 to-sky-200" },
  { title: "Free Health Camp", category: "camps", color: "from-red-100 to-rose-200" },
];

// Health camps (sample entries — dates are announced in News & Notices).
// `category` -> messages "campsPage.<category>"
export type CampCategory = "heartCare" | "diabetes" | "community";
export type Camp = {
  id: string;
  title: string;
  category: CampCategory;
  description: string;
  date: string;
  location: string;
  services: string[];
  featured?: boolean;
};

export const camps: Camp[] = [
  {
    id: "heart-diabetes-screening",
    title: "Free Heart & Diabetes Screening Camp",
    category: "heartCare",
    description: "Community screening program focused on early detection of heart disease and diabetes.",
    date: "Date to be announced",
    location: "Lahan, Siraha",
    services: ["Blood Pressure", "Blood Sugar", "Heart Consultation"],
    featured: true,
  },
  {
    id: "diabetes-awareness",
    title: "Diabetes Awareness & Screening Program",
    category: "diabetes",
    description: "Learn about diabetes prevention, healthy lifestyle and regular blood sugar monitoring.",
    date: "Date to be announced",
    location: "Lahan, Siraha",
    services: ["Blood Sugar", "Doctor Consultation", "Health Education"],
  },
  {
    id: "community-heart-health",
    title: "Community Heart Health Camp",
    category: "community",
    description: "Promoting heart health through community awareness and basic health screening.",
    date: "Date to be announced",
    location: "Siraha District",
    services: ["BP Checkup", "Heart Screening", "Consultation"],
  },
];
