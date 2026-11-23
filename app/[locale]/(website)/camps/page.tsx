import Image from "next/image";
import { hospitalBuilding } from "@/lib/images";
import { getTranslations } from "next-intl/server";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Droplets,
  Heart,
  HeartPulse,
  Phone,
  Stethoscope,
  Users,
} from "lucide-react";
import PageBreadcrumb from "@/components/shared/page-breadcrumb";
import Reveal from "@/components/shared/reveal";
import SectionContainer from "@/components/shared/section-container";
import SectionHeading from "@/components/shared/section-heading";
import CampsExplorer from "@/components/website/camps/camps-explorer";
import { siteConfig } from "@/config/site";
import { camps } from "@/lib/constants";
import { constructMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const t = await getTranslations("campsPage");
  return constructMetadata({ title: t("metaTitle"), description: t("heroDescription") });
}

const highlights = [
  { key: "community", icon: Users },
  { key: "expert", icon: Stethoscope },
  { key: "early", icon: HeartPulse },
] as const;

const benefits = [
  { key: "heart", icon: HeartPulse },
  { key: "diabetes", icon: Droplets },
  { key: "bp", icon: Activity },
  { key: "consult", icon: Stethoscope },
] as const;

const steps = [
  { key: "step1", icon: CalendarDays },
  { key: "step2", icon: Phone },
  { key: "step3", icon: CheckCircle2 },
] as const;

export default async function CampsPage() {
  const t = await getTranslations();

  return (
    <>
      <PageBreadcrumb title={t("nav.camps")} items={[{ label: t("nav.home"), href: "/" }, { label: t("nav.camps") }]} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-brand/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-20">
          <div className="animate-in fade-in slide-in-from-left-6 duration-700">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-brand-red/10 px-4 py-2 text-sm font-medium text-brand-red">
              <HeartPulse className="h-4 w-4" /> {t("campsPage.badge")}
            </span>
            <h1 className="max-w-xl text-4xl leading-tight font-extrabold text-gray-900 md:text-5xl">
              {t("campsPage.heroTitle1")} <span className="text-brand-red">{t("campsPage.heroTitle2")}</span>
            </h1>
            <p className="mt-6 max-w-lg leading-8 text-gray-600">{t("campsPage.heroDescription")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#camp-list"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-white shadow-lg transition hover:bg-brand-dark"
              >
                {t("campsPage.explore")} <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand px-6 py-3 font-semibold text-brand transition hover:bg-brand hover:text-white"
              >
                <Phone className="h-4 w-4" /> {t("campsPage.contactHdcl")}
              </a>
            </div>
          </div>

          <div className="animate-in fade-in slide-in-from-right-6 relative duration-700">
            <div className="relative h-80 overflow-hidden rounded-3xl shadow-xl md:h-105">
              <Image
                src={hospitalBuilding}
                placeholder="blur"
                alt={siteConfig.name}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute right-5 -bottom-5 left-5 rounded-2xl border bg-white p-4 shadow-lg md:right-auto md:left-8 md:min-w-72">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-brand-red/10 p-3">
                  <Heart className="h-7 w-7 text-brand-red" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">{t("campsPage.cardTitle")}</p>
                  <p className="text-sm text-gray-500">{t("campsPage.cardText")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <Reveal className="grid gap-4 sm:grid-cols-3">
          {highlights.map(({ key, icon: Icon }) => (
            <div key={key} className="flex items-center gap-4 rounded-2xl border border-gray-100 p-5 shadow-sm">
              <div className="rounded-xl bg-brand-light p-3 text-brand">
                <Icon className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{t(`campsPage.${key}Title`)}</h3>
                <p className="text-sm text-gray-500">{t(`campsPage.${key}Text`)}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* CAMPS LIST — search + filter are interactive */}
      <section id="camp-list" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-12">
        <CampsExplorer camps={camps} />
      </section>

      {/* WHAT TO EXPECT */}
      <SectionContainer className="bg-brand-light">
        <SectionHeading eyebrow={t("campsPage.expectEyebrow")} title={t("campsPage.expectTitle")} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ key, icon: Icon }) => (
            <div key={key} className="rounded-2xl bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <Icon className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-gray-900">{t(`campsPage.${key}Title`)}</h3>
              <p className="mt-2 text-sm text-gray-500">{t(`campsPage.${key}Text`)}</p>
            </div>
          ))}
        </div>
      </SectionContainer>

      {/* HOW TO PARTICIPATE */}
      <SectionContainer>
        <SectionHeading eyebrow={t("campsPage.stepsEyebrow")} title={t("campsPage.stepsTitle")} />
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map(({ key, icon: Icon }, i) => (
            <div key={key} className="relative rounded-2xl border border-gray-100 p-7 shadow-sm">
              <span className="text-4xl font-extrabold text-brand/15">0{i + 1}</span>
              <Icon className="my-4 h-8 w-8 text-brand-red" />
              <h3 className="text-lg font-bold text-gray-900">{t(`campsPage.${key}Title`)}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">{t(`campsPage.${key}Text`)}</p>
            </div>
          ))}
        </div>
      </SectionContainer>

      {/* CTA */}
      <section className="px-6 pb-16">
        <Reveal className="mx-auto max-w-6xl">
          <div className="rounded-3xl bg-brand px-7 py-12 text-center text-white md:px-16">
            <HeartPulse className="mx-auto h-12 w-12 text-red-300" />
            <h2 className="mt-5 text-3xl font-bold">{t("campsPage.ctaTitle")}</h2>
            <p className="mx-auto mt-4 max-w-xl text-blue-100">{t("campsPage.ctaText")}</p>
            <a
              href={`tel:${siteConfig.phone}`}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-brand-red"
            >
              <Phone className="h-4 w-4" /> {t("campsPage.ctaButton", { phone: siteConfig.phone })}
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
