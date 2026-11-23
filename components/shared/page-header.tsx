import { getTranslations } from "next-intl/server";
import { constructMetadata } from "@/lib/metadata";
import PageBreadcrumb from "./page-breadcrumb";

export type PageKey = "about" | "services" | "departments" | "doctors" | "gallery" | "faq" | "contact";

/** generateMetadata helper: title/description from messages "pages.<key>" */
export async function pageMetadata(key: PageKey) {
  const t = await getTranslations(`pages.${key}`);
  return constructMetadata({ title: t("title"), description: t("description") });
}

/** Title banner + breadcrumb + short intro for inner pages. */
export default async function PageHeader({ page }: { page: PageKey }) {
  const t = await getTranslations();
  return (
    <>
      <PageBreadcrumb
        title={t(`pages.${page}.title`)}
        items={[{ label: t("nav.home"), href: "/" }, { label: t(`nav.${page}`) }]}
      />
      <p className="mx-auto max-w-3xl px-6 pt-10 text-center leading-7 text-gray-600">{t(`pages.${page}.description`)}</p>
    </>
  );
}
