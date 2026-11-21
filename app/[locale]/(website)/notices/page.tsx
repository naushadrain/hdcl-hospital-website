import { getTranslations } from "next-intl/server";
import EmptyState from "@/components/shared/empty-state";
import PageBreadcrumb from "@/components/shared/page-breadcrumb";
import SectionContainer from "@/components/shared/section-container";
import { NoticeCard } from "@/components/website/home/notice-section";
import { notices } from "@/lib/constants";
import { constructMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const t = await getTranslations("notices");
  return constructMetadata({ title: t("title"), description: t("description") });
}

export default async function NoticesPage() {
  const t = await getTranslations();

  return (
    <>
      <PageBreadcrumb
        title={t("notices.title")}
        items={[{ label: t("nav.home"), href: "/" }, { label: t("nav.notices") }]}
      />
      <SectionContainer>
        {notices.length === 0 ? (
          <EmptyState message={t("notices.empty")} />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {notices.map((n) => (
              <NoticeCard key={n.slug} notice={n} readMore={t("common.readMore")} />
            ))}
          </div>
        )}
      </SectionContainer>
    </>
  );
}
