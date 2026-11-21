import { useTranslations } from "next-intl";
import { ImageIcon } from "lucide-react";
import SectionContainer from "@/components/shared/section-container";
import SectionHeading from "@/components/shared/section-heading";
import { galleryItems } from "@/lib/constants";

// Placeholder tiles — swap for real photos (next/image) once you have them.
export default function GallerySection() {
  const t = useTranslations("home");

  return (
    <SectionContainer id="gallery">
      <SectionHeading eyebrow={t("galleryEyebrow")} title={t("galleryTitle")} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {galleryItems.map((g) => (
          <figure
            key={g.title}
            className={`flex aspect-square flex-col items-center justify-center rounded-2xl bg-gradient-to-br ${g.color} text-brand-dark`}
          >
            <ImageIcon size={34} className="opacity-60" />
            <figcaption className="mt-2 text-sm font-medium">{g.title}</figcaption>
          </figure>
        ))}
      </div>
    </SectionContainer>
  );
}
