import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, FileText } from "lucide-react";
import { AboutPageShell } from "@/components/about/AboutPageShell";
import { ABOUT_SUBPAGES } from "@/data/about-pages";

export function generateStaticParams() {
  return ABOUT_SUBPAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = ABOUT_SUBPAGES.find((p) => p.slug === slug);
  if (!page) return { title: "About NIOS" };
  return {
    title: page.title,
    description: page.paragraphs[0] ?? `${page.title} — National Institute of Open Schooling (NIOS).`,
  };
}

export default async function AboutSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = ABOUT_SUBPAGES.find((p) => p.slug === slug);
  if (!page) notFound();

  return (
    <AboutPageShell
      title={page.title}
      subtitle={`Official institutional information & documents — ${page.title}, National Institute of Open Schooling (NIOS).`}
      breadcrumbs={[
        { label: "About NIOS", href: "/about" },
        { label: page.title },
      ]}
    >
      <div>
        <Link
          href="/about"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED] text-xs font-bold text-[#102B46] hover:bg-[#102B46] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to About NIOS</span>
        </Link>
      </div>

      {/* Headings / Subsections Overview */}
      {page.headings.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {page.headings.slice(1, 8).map((h, idx) => (
            <span
              key={`${h}-${idx}`}
              className="px-3 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E7ED] text-xs font-semibold text-[#174F7A]"
            >
              {h}
            </span>
          ))}
        </div>
      )}

      {/* Paragraphs */}
      {page.paragraphs.length > 0 && (
        <section className="p-6 bg-white border border-[#E2E7ED] border-l-4 border-l-[#174F7A] rounded-xl space-y-3 text-xs sm:text-sm text-[#252E38] leading-relaxed">
          {page.paragraphs.map((p, idx) => (
            <p key={idx} className="text-justify">
              {p}
            </p>
          ))}
        </section>
      )}

      {/* Tables */}
      {page.tables.map((tbl, tIdx) => (
        <section
          key={tIdx}
          className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-2xs"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              {tbl.headers.length > 0 && (
                <thead className="bg-[#102B46] text-white">
                  <tr>
                    {tbl.headers.map((h, hIdx) => (
                      <th key={hIdx} className="px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody className="divide-y divide-[#E2E7ED]">
                {tbl.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#F8FAFC]">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-4 py-3 text-[#252E38] align-top">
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

      {/* Lists */}
      {page.lists.map((items, lIdx) => (
        <section
          key={lIdx}
          className="p-5 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl"
        >
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[#252E38]">
            {items.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
      ))}

      {/* Official PDFs & Related Documents */}
      {page.links.length > 0 && (
        <section className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-2xs">
          <div className="px-5 py-3 bg-[#102B46] text-white border-b-2 border-[#E89B32] flex items-center justify-between">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider">
              Official Documents, Circulars &amp; PDFs
            </h2>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-white">
              {page.links.length} Links
            </span>
          </div>
          <ul className="divide-y divide-[#E2E7ED]">
            {page.links.map((lnk, idx) => (
              <li key={`${lnk.href}-${idx}`}>
                <a
                  href={lnk.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 px-5 py-3 text-xs sm:text-sm font-semibold text-blue-700 hover:bg-blue-50/60 hover:text-red-700 transition-colors"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <FileText
                      className={`w-4 h-4 shrink-0 ${
                        lnk.isLocalPdf ? "text-rose-600" : "text-[#E89B32]"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="group-hover:underline underline-offset-4 truncate">
                      {lnk.label}
                    </span>
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0 text-[11px] text-[#64748B]">
                    {lnk.isLocalPdf && (
                      <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 font-bold">
                        PDF
                      </span>
                    )}
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </AboutPageShell>
  );
}
