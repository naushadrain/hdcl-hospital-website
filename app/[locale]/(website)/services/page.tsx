import CtaBand from "@/components/shared/cta-band";
import PageHeader, { pageMetadata } from "@/components/shared/page-header";
import FacilitiesSection from "@/components/website/home/facilities-section";
import HealthCampBanner from "@/components/website/home/health-camp-banner";
import ServiceSection from "@/components/website/home/service-section";

export const generateMetadata = () => pageMetadata("services");

export default function ServicesPage() {
  return (
    <>
      <PageHeader page="services" />
      <ServiceSection />
      <FacilitiesSection />
      <HealthCampBanner />
      <CtaBand />
    </>
  );
}
