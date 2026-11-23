import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import SectionContainer from "@/components/shared/section-container";
import SectionHeading from "@/components/shared/section-heading";
import GalleryGrid from "@/components/website/gallery/gallery-grid";
import { galleryItems } from "@/lib/constants";

// Homepage preview: the first 4 real photos, plus a link to the full gallery.
export default function GallerySection() {
  const t = useTranslations();
  const preview = galleryItems.filter((g) => g.image).slice(0, 4);

  return (
    <SectionContainer id="gallery">
      <SectionHeading eyebrow={t("home.galleryEyebrow")} title={t("home.galleryTitle")} />
      <GalleryGrid items={preview} />
      <div className="mt-10 text-center">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
        >
          {t("gallery.viewAll")} <ArrowRight size={16} />
        </Link>
      </div>
    </SectionContainer>
  );
}
