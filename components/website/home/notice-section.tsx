import { useTranslations } from "next-intl";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Link } from "@/i18n/navigation";
import SectionContainer from "@/components/shared/section-container";
import SectionHeading from "@/components/shared/section-heading";
import { notices, type Notice } from "@/lib/constants";

export function NoticeCard({ notice, readMore }: { notice: Notice; readMore: string }) {
  return (
    <article className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="rounded-full bg-brand-red/10 px-3 py-1 font-medium text-brand-red">{notice.category}</span>
        <span className="flex items-center gap-1 text-gray-500">
          <CalendarDays size={13} />
          <time dateTime={notice.date}>{notice.date}</time>
        </span>
      </div>
      <h3 className="font-semibold text-gray-900">{notice.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-gray-500">{notice.excerpt}</p>
      <Link
        href={`/notices/${notice.slug}`}
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
      >
        {readMore} <ArrowRight size={14} />
      </Link>
    </article>
  );
}

export default function NoticeSection() {
  const t = useTranslations();

  return (
    <SectionContainer id="notices" className="bg-gray-50">
      <SectionHeading eyebrow={t("home.noticesEyebrow")} title={t("home.noticesTitle")} />
      <div className="grid gap-6 md:grid-cols-3">
        {notices.slice(0, 3).map((n) => (
          <NoticeCard key={n.slug} notice={n} readMore={t("common.readMore")} />
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link href="/notices" className="rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand hover:bg-brand hover:text-white">
          {t("common.viewAll")}
        </Link>
      </div>
    </SectionContainer>
  );
}
