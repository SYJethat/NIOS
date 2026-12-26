import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2, ExternalLink } from "lucide-react";
import { AcademicsPageShell } from "@/components/academics/AcademicsPageShell";
import { COURSE_MATERIALS } from "@/data/course-materials";

export function generateStaticParams() {
  return COURSE_MATERIALS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = COURSE_MATERIALS.find((c) => c.slug === slug);
  if (!item) {
    return { title: "Study Material | NIOS" };
  }
  return {
    title: `${item.title} — Study Material | NIOS`,
    description: `NIOS Online Course Material for ${item.title} (${item.category}).`,
  };
}

export default async function CourseMaterialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = COURSE_MATERIALS.find((c) => c.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <AcademicsPageShell
      title={item.title}
      subtitle={`${item.category} • NIOS Online Course Material & Self-Learning Modules`}
      breadcrumbs={[
        { label: "Academics", href: "/programmes" },
        { label: "Study Materials", href: "/study-materials" },
        { label: item.title },
      ]}
    >
      {/* Back + Official Link */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/study-materials"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Study Materials</span>
        </Link>

        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors"
        >
          <span>Open Official NIOS Material &amp; PDFs</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Overview Paragraphs */}
      {item.paragraphs.length > 0 && (
        <section className="p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#174F7A]">
            <BookOpen className="w-4 h-4" />
            <span>Course Overview &amp; Notes</span>
          </div>
          {item.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-sm text-[#334155] leading-relaxed text-justify"
            >
              {p}
            </p>
          ))}
        </section>
      )}

      {/* Structured Lists (Modules / Chapters / Mediums) */}
      {item.lists.length > 0 && (
        <div className="space-y-4">
          {item.lists.map((listItems, idx) => (
            <section
              key={idx}
              className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-3"
            >
              <h2 className="text-sm font-extrabold text-[#102B46] uppercase tracking-wide">
                Course Modules / Resources {item.lists.length > 1 ? `(${idx + 1})` : ""}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {listItems.map((entry, eIdx) => (
                  <li
                    key={eIdx}
                    className="flex items-start gap-2 text-xs text-[#334155] p-2.5 bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#174F7A] shrink-0 mt-0.5" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      {/* Tables */}
      {item.tables.map((tbl, tIdx) => (
        <section
          key={tIdx}
          className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              {tbl.headers.length > 0 && (
                <thead className="bg-[#102B46] text-white uppercase tracking-wider">
                  <tr>
                    {tbl.headers.map((h, hIdx) => (
                      <th key={hIdx} className="py-3 px-4">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody className="divide-y divide-[#F1F5F9] text-[#334155]">
                {tbl.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#F8FAFC]">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="py-2.5 px-4">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </AcademicsPageShell>
  );
}
