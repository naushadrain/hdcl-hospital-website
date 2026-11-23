import { getTranslations } from "next-intl/server";
import CtaBand from "@/components/shared/cta-band";
import PageHeader, { pageMetadata } from "@/components/shared/page-header";
import SectionContainer from "@/components/shared/section-container";
import FaqAccordion from "@/components/website/faq/faq-accordion";

export const generateMetadata = () => pageMetadata("faq");

export default async function FaqPage() {
  const t = await getTranslations("faq");
  const items = t.raw("items") as { q: string; a: string }[];

  return (
    <>
      <PageHeader page="faq" />
      <SectionContainer className="pt-10 lg:pt-12">
        <FaqAccordion items={items} />
      </SectionContainer>
      <CtaBand />
    </>
  );
}
