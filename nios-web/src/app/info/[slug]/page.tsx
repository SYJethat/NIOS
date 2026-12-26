import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink, FileText } from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";
import { SITEMAP_SUBPAGES } from "@/data/sitemap-pages";

export function generateStaticParams() {
  return SITEMAP_SUBPAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = SITEMAP_SUBPAGES.find((p) => p.slug === slug);
  if (!page) {
    return { title: "Information | NIOS" };
  }
  return {
    title: `${page.title} | NIOS`,
    description: `Official NIOS information page for ${page.title}.`,
  };
}

export default async function InfoSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = SITEMAP_SUBPAGES.find((p) => p.slug === slug);

  if (!page) {
    notFound();
  }

  return (
    <InnerPageShell
      title={page.title}
      subtitle="Official NIOS Institutional Information, Guidelines & Resources."
      breadcrumbs={[
        { label: "Sitemap", href: "/sitemap" },
        { label: page.title },
      ]}
      customSidebar={<InformationAboutSidebar />}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/sitemap"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Complete Sitemap</span>
        </Link>

        <a
          href={page.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors"
        >
          <span>Open Official NIOS Page</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {page.paragraphs.length > 0 && (
        <section className="p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#174F7A]">
            <FileText className="w-4 h-4" />
            <span>Overview &amp; Official Guidelines</span>
          </div>
          {page.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-sm text-[#334155] leading-relaxed text-justify"
            >
              {p}
            </p>
          ))}
        </section>
      )}

      {page.lists.length > 0 && (
        <div className="space-y-4">
          {page.lists.map((items, idx) => (
            <section
              key={idx}
              className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-3"
            >
              <h2 className="text-sm font-extrabold text-[#102B46] uppercase tracking-wide">
                Resources &amp; Documents {page.lists.length > 1 ? `(${idx + 1})` : ""}
              </h2>
              <ul className="space-y-2">
                {items.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] p-2.5 bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#174F7A] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      {page.tables.map((tbl, tIdx) => (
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
    </InnerPageShell>
  );
}
