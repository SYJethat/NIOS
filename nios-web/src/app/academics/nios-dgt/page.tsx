import type { Metadata } from "next";
import { Award, CheckCircle2, ExternalLink, HelpCircle } from "lucide-react";
import { AcademicsPageShell } from "@/components/academics/AcademicsPageShell";
import { ACADEMICS_SCRAPED_DATA } from "@/data/academics-pages";
import { getAcademicContent } from "@/lib/academic-content";

export const metadata: Metadata = {
  title: "NIOS–DGT Integrated Academic Certification Scheme | NIOS",
  description:
    "NIOS–DGT Scheme enabling ITI learners and pass-outs to earn Secondary (Class X) and Senior Secondary (Class XII) certificates with Transfer of Credit.",
};

export default async function NiosDgtPage() {
  const dgtData = await getAcademicContent("niosDgt", ACADEMICS_SCRAPED_DATA.niosDgt);
  const eligibilityTable = dgtData.tables[0];

  return (
    <AcademicsPageShell
      title="NIOS–DGT Integrated Academic Certification Scheme"
      subtitle="Joint initiative of NIOS and the Directorate General of Training (DGT) enabling ITI learners to earn Secondary & Senior Secondary certification."
      breadcrumbs={[
        { label: "Academics", href: "/programmes" },
        { label: "NIOS–DGT Scheme" },
      ]}
    >
      {/* Official Banner */}
      <div className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#174F7A]">
            <Award className="w-4 h-4" />
            <span>NIOS × Directorate General of Training</span>
          </div>
          <p className="text-sm text-[#334155] leading-relaxed">
            {dgtData.paragraphs[0]}
          </p>
        </div>
        <a
          href="https://www.nios.ac.in/media/documents/vocational/NIOS_DGT_Website_Content_and_FAQ.html"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] shrink-0"
        >
          <span>Official NIOS–DGT Page</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Eligibility & ToC Mapping Table */}
      {eligibilityTable && (
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-[#102B46]">
            Eligibility &amp; Transfer of Credit (ToC) Matrix
          </h2>
          <div className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#102B46] text-white uppercase tracking-wider">
                  <tr>
                    {eligibilityTable.headers.map((h) => (
                      <th key={h} className="py-3 px-4">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {eligibilityTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#F8FAFC]">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-3 px-4 ${
                            cIdx === 0
                              ? "font-bold text-[#102B46]"
                              : "text-[#334155]"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Key Highlights & FAQs */}
      <section className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-4">
        <div className="flex items-center gap-2 text-[#102B46] font-bold text-base">
          <HelpCircle className="w-4 h-4 text-[#174F7A]" />
          <h2>Scheme Details &amp; Frequently Asked Questions</h2>
        </div>
        <div className="space-y-3">
          {dgtData.paragraphs.slice(1, 14).map((p, idx) => (
            <p
              key={idx}
              className="text-sm text-[#4A5568] leading-relaxed border-b border-[#F1F5F9] pb-2.5 last:border-b-0"
            >
              {p}
            </p>
          ))}
        </div>
      </section>

      {dgtData.lists.length > 0 && (
        <section className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
          <h3 className="text-sm font-extrabold text-[#102B46] uppercase tracking-wide">
            Key Benefits for ITI Learners
          </h3>
          <ul className="space-y-2">
            {dgtData.lists[0].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[#334155]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#174F7A] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </AcademicsPageShell>
  );
}
