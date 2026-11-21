import ContactSection from "@/components/website/home/contact-section";
import DepartmentSection from "@/components/website/home/department-section";
import DoctorSection from "@/components/website/home/doctor-section";
import FacilitiesSection from "@/components/website/home/facilities-section";
import GallerySection from "@/components/website/home/gallery-section";
import HeroSection from "@/components/website/home/hero-section";
import HospitalOverview from "@/components/website/home/hospital-overview";
import NoticeSection from "@/components/website/home/notice-section";
import ServiceSection from "@/components/website/home/service-section";
import WelcomeSection from "@/components/website/home/welcome-section";
import WhyChooseUs from "@/components/website/home/why-choose-us";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <HospitalOverview />
      <ServiceSection />
      <DepartmentSection />
      <DoctorSection />
      <FacilitiesSection />
      <WhyChooseUs />
      <NoticeSection />
      <GallerySection />
      <ContactSection />
    </>
  );
}
