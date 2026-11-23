import CtaBand from "@/components/shared/cta-band";
import PageHeader, { pageMetadata } from "@/components/shared/page-header";
import SectionContainer from "@/components/shared/section-container";
import GalleryGrid from "@/components/website/gallery/gallery-grid";
import { galleryItems } from "@/lib/constants";

export const generateMetadata = () => pageMetadata("gallery");

export default function GalleryPage() {
  return (
    <>
      <PageHeader page="gallery" />
      <SectionContainer className="pt-10 lg:pt-12">
        <GalleryGrid items={galleryItems} filterable />
      </SectionContainer>
      <CtaBand />
    </>
  );
}
