import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, ExternalLink } from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";
import { AWARDS_DATA } from "@/data/awards";

export function generateStaticParams() {
  return AWARDS_DATA.filter((a) => Boolean(a.slug)).map((a) => ({
    slug: a.slug!,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const award = AWARDS_DATA.find((a) => a.slug === slug);
  if (!award) return { title: "Award Not Found" };
  return {
    title: award.title,
    description: award.paragraphs[0] ?? award.title,
  };
}

export default async function AwardDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const award = AWARDS_DATA.find((a) => a.slug === slug);
  if (!award) notFound();

  return (
    <InnerPageShell
      title={award.title}
      subtitle={`${award.category} • Year ${award.year} — Official NIOS Felicitation & Award Record`}
      breadcrumbs={[
        { label: "Felicitations / Awards", href: "/felicitations-awards" },
        { label: award.year },
      ]}
      customSidebar={<InformationAboutSidebar />}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/felicitations-awards"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED] text-xs font-bold text-[#102B46] hover:bg-[#102B46] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to All Awards</span>
        </Link>

        {award.officialUrl && (
          <a
            href={award.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E7ED] text-xs font-bold text-[#174F7A] hover:border-[#174F7A] transition-colors"
          >
            <span>Original NIOS Archive</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      {/* Award Description */}
      <article className="p-6 sm:p-8 bg-white border border-[#E2E7ED] border-l-4 border-l-[#E89B32] rounded-xl space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#102B46] text-white text-xs font-bold">
            <Award className="w-3.5 h-3.5 text-[#E89B32]" aria-hidden="true" />
            <span>Year {award.year}</span>
          </span>
          <span className="px-3 py-1 rounded-full bg-blue-50 text-[#174F7A] border border-blue-200 text-xs font-bold">
            {award.category}
          </span>
        </div>

        <div className="space-y-3 text-xs sm:text-sm text-[#252E38] leading-relaxed text-justify">
          {award.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </article>

      {/* Ceremony & Certificate Photo Gallery */}
      {award.images.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-extrabold text-[#102B46]">
            Award Ceremony &amp; Certificate Gallery ({award.images.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {award.images.map((src, idx) => (
              <div
                key={src}
                className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#E2E7ED] bg-[#F8FAFC] shadow-xs"
              >
                <Image
                  src={src}
                  alt={`${award.title} — Photo ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </InnerPageShell>
  );
}
