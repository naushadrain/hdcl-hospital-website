import PageHeader, { pageMetadata } from "@/components/shared/page-header";
import ContactSection from "@/components/website/home/contact-section";

export const generateMetadata = () => pageMetadata("contact");

export default function ContactPage() {
  return (
    <>
      <PageHeader page="contact" />
      <ContactSection />
    </>
  );
}
