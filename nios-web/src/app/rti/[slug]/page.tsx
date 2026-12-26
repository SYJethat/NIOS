import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, FileText } from "lucide-react";
import { AboutPageShell } from "@/components/about/AboutPageShell";
import { RTI_PAGES } from "@/data/rti-disclosures";

export function generateStaticParams() {
  return RTI_PAGES.filter((p) => p.slug !== "index").map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = RTI_PAGES.find((p) => p.slug === slug);
  if (!page) return { title: "RTI Disclosure Not Found" };
  return {
    title: `${page.title} — RTI Disclosure`,
    description: page.paragraphs[0] ?? page.title,
  };
}

export default async function RtiSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = RTI_PAGES.find((p) => p.slug === slug);
  if (!page || page.slug === "index") notFound();

  const siblingPages = RTI_PAGES.filter(
    (p) => p.category === page.category && p.slug !== page.slug && p.slug !== "index"
  );

  return (
    <AboutPageShell
      title={page.title}
      subtitle="Mandatory Disclosure under Section 4(1)(b) of the Right to Information (RTI) Act, 2005 — National Institute of Open Schooling."
      breadcrumbs={[
        { label: "About NIOS", href: "/about" },
        { label: "RTI Disclosures", href: "/rti" },
        { label: page.title },
      ]}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/rti"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED] text-xs font-bold text-[#102B46] hover:bg-[#102B46] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to RTI Disclosures</span>
        </Link>
      </div>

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

      {/* Structured Tables */}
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

      {/* Bulleted Lists */}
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

      {/* Related Documents & Links */}
      {page.links.length > 0 && (
        <section className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-2xs">
          <div className="px-5 py-3 bg-[#102B46] text-white border-b-2 border-[#E89B32]">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider">
              Related Disclosures &amp; Documents
            </h2>
          </div>
          <ul className="divide-y divide-[#E2E7ED]">
            {page.links.map((lnk, idx) => (
              <li key={`${lnk.href}-${idx}`}>
                {lnk.external ? (
                  <a
                    href={lnk.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 px-5 py-3 text-xs sm:text-sm font-semibold text-blue-700 hover:bg-blue-50/60 hover:text-red-700 transition-colors"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <FileText className="w-4 h-4 text-[#E89B32] shrink-0" aria-hidden="true" />
                      <span className="group-hover:underline underline-offset-4 truncate">
                        {lnk.label}
                      </span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={lnk.href}
                    className="group flex items-center justify-between gap-3 px-5 py-3 text-xs sm:text-sm font-semibold text-[#102B46] hover:bg-blue-50/60 hover:text-[#174F7A] transition-colors"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <FileText className="w-4 h-4 text-[#E89B32] shrink-0" aria-hidden="true" />
                      <span className="truncate">{lnk.label}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Sibling Subpages in this RTI Chapter */}
      {siblingPages.length > 0 && (
        <section className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#174F7A]">
            More in this RTI Chapter
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {siblingPages.map((sib) => (
              <Link
                key={sib.slug}
                href={`/rti/${sib.slug}`}
                className="flex items-center justify-between gap-2 p-3 bg-white border border-[#E2E7ED] rounded-lg hover:border-[#174F7A] text-xs font-semibold text-[#102B46] hover:text-[#174F7A] transition-colors"
              >
                <span className="truncate">{sib.title}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </AboutPageShell>
  );
}
