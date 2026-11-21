import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import PageBreadcrumb from "@/components/shared/page-breadcrumb";
import SectionContainer from "@/components/shared/section-container";
import { notices } from "@/lib/constants";
import { constructMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return notices.map((n) => ({ slug: n.slug }));
}

async function getNotice(params: PageProps<"/[locale]/notices/[slug]">["params"]) {
  const { slug } = await params;
  return notices.find((n) => n.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/[locale]/notices/[slug]">) {
  const notice = await getNotice(params);
  return constructMetadata({ title: notice?.title, description: notice?.excerpt });
}

export default async function NoticeDetailPage({ params }: PageProps<"/[locale]/notices/[slug]">) {
  const notice = await getNotice(params);
  if (!notice) notFound();

  const t = await getTranslations();

  return (
    <>
      <PageBreadcrumb
        title={notice.title}
        items={[
          { label: t("nav.home"), href: "/" },
          { label: t("nav.notices"), href: "/notices" },
          { label: notice.title },
        ]}
      />
      <SectionContainer>
        <article className="mx-auto max-w-3xl">
          <div className="mb-6 flex items-center gap-3 text-sm text-gray-500">
            <span className="rounded-full bg-brand-red/10 px-3 py-1 font-medium text-brand-red">{notice.category}</span>
            <span className="flex items-center gap-1">
              <CalendarDays size={14} />
              <time dateTime={notice.date}>{notice.date}</time>
            </span>
          </div>
          <p className="text-lg leading-8 text-gray-700">{notice.content}</p>
          <Link href="/notices" className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline">
            <ArrowLeft size={15} /> {t("notices.back")}
          </Link>
        </article>
      </SectionContainer>
    </>
  );
}
