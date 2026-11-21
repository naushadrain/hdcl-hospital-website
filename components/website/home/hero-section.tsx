
import Link from "next/link";
import {
  ShieldCheck,
  CalendarDays,
  RefreshCw,
  Users,
  HeartHandshake,
} from "lucide-react";

const features = [
  {
    icon: RefreshCw,
    title: "24/7 Emergency Care",
    description: "Reliable emergency medical support when you need it.",
  },
  {
    icon: Users,
    title: "Experienced Medical Team",
    description: "Qualified doctors and healthcare professionals.",
  },
  {
    icon: HeartHandshake,
    title: "Patient Focused Service",
    description: "Compassionate care for every patient.",
  },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#EDF7FD]">
      <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:py-20">

        {/* Left Content */}
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-[#0756A5]">
            <ShieldCheck size={17} />
            YOUR HEALTH, OUR PRIORITY
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-[#0B1220] md:text-6xl">
            Healthcare
            <span className="text-red-500"> + </span>
            <br />
            <span className="font-light text-[#0756A5]">
              Services
            </span>{" "}
            For You
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600">
            HDCL Hospital is committed to providing quality
            healthcare services through experienced medical
            professionals, modern facilities and compassionate care.
          </p>

          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#0756A5] px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-[#0B2340]"
            >
              <CalendarDays size={19} />
              Contact Our Hospital
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="relative mx-auto max-w-xl">
            <img
              src="/images/hospital/hero-doctors.jpg"
              alt="Hospital medical team"
              className="h-[400px] w-full rounded-3xl object-cover shadow-xl md:h-[500px]"
            />
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="mx-auto grid max-w-6xl gap-4 px-6 pb-12 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm"
            >
              <Icon className="mb-4 text-[#0756A5]" size={32} />

              <h3 className="font-bold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
