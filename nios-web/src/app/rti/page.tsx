import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ExternalLink,
  FileText,
  FolderOpen,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { AboutPageShell } from "@/components/about/AboutPageShell";
import { RTI_PAGES } from "@/data/rti-disclosures";

export const metadata: Metadata = {
  title: "RTI Disclosures — Section 4(1)(b)",
  description:
    "Mandatory Suo-Motu Disclosures under Section 4(1)(b) of the Right to Information (RTI) Act, 2005 for the National Institute of Open Schooling (NIOS).",
};

const CATEGORY_META = [
  { id: "rti1", title: "1. Organization and Function", accent: "border-l-[#174F7A]" },
  { id: "rti2", title: "2. Budget and Programme", accent: "border-l-[#E89B32]" },
  { id: "rti3", title: "3. Publicity and Public Interface", accent: "border-l-emerald-600" },
  { id: "rti4", title: "4. E-Governance", accent: "border-l-indigo-600" },
  { id: "rti5", title: "5. Information as may be Prescribed", accent: "border-l-rose-600" },
  { id: "rti6", title: "6. Information Disclosed on Own Initiative", accent: "border-l-teal-600" },
];

export default function RtiPage() {
  const indexPage = RTI_PAGES.find((p) => p.slug === "index");
  const subpages = RTI_PAGES.filter((p) => p.slug !== "index");

  return (
    <AboutPageShell
      title="RTI Disclosure — Section 4(1)(b)"
      subtitle="Mandatory Suo-Motu Disclosures under Section 4(1)(b) of the Right to Information (RTI) Act, 2005."
      breadcrumbs={[{ label: "About NIOS", href: "/about" }, { label: "RTI Disclosures" }]}
    >
      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-4 rounded-xl bg-[#102B46] text-white">
          <div className="flex items-center justify-between">
            <Scale className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
            <span className="text-xl font-extrabold">6</span>
          </div>
          <p className="text-xs font-bold mt-2">Mandatory Disclosure Chapters</p>
        </div>

        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <FolderOpen className="w-4 h-4 text-blue-700" aria-hidden="true" />
            <span className="text-xl font-extrabold">{subpages.length}</span>
          </div>
          <p className="text-xs font-bold mt-2">Detailed RTI Subpages &amp; Records</p>
        </div>

        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            <span className="text-xl font-extrabold">2005</span>
          </div>
          <p className="text-xs font-bold mt-2">RTI Act Section 4(1)(b) Compliant</p>
        </div>
      </div>

      {/* Official Intro & Training Programmes */}
      {indexPage && indexPage.paragraphs.length > 0 && (
        <section className="p-6 bg-white border border-[#E2E7ED] border-l-4 border-l-[#174F7A] rounded-xl space-y-3 text-xs sm:text-sm text-[#252E38] leading-relaxed">
          <h2 className="text-base sm:text-lg font-extrabold text-[#102B46]">
            Disclosures &amp; RTI Cell Overview
          </h2>
          {indexPage.paragraphs.map((p, idx) => (
            <p key={idx} className="text-justify">
              {p}
            </p>
          ))}
        </section>
      )}

      {/* All 6 Major RTI Chapters & Subpages */}
      <div className="space-y-5">
        {CATEGORY_META.map((cat) => {
          const catMain = subpages.find((p) => p.slug === cat.id);
          const catSubs = subpages.filter(
            (p) => p.category === cat.id && p.slug !== cat.id
          );

          return (
            <section
              key={cat.id}
              className={`bg-white border border-[#E2E7ED] border-l-4 ${cat.accent} rounded-xl overflow-hidden shadow-2xs`}
            >
              <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-[#E2E7ED] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-sm sm:text-base font-extrabold text-[#102B46] flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#174F7A]" aria-hidden="true" />
                  <span>{cat.title}</span>
                </h2>
                {catMain && (
                  <Link
                    href={`/rti/${catMain.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#174F7A] hover:text-[#102B46] shrink-0"
                  >
                    <span>Open Chapter Overview</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>

              {catSubs.length > 0 ? (
                <ul className="divide-y divide-[#E2E7ED]">
                  {catSubs.map((sub) => (
                    <li key={sub.slug}>
                      <Link
                        href={`/rti/${sub.slug}`}
                        className="group flex items-center justify-between gap-3 px-5 py-3 text-xs sm:text-sm font-medium text-[#252E38] hover:bg-blue-50/50 hover:text-[#174F7A] transition-colors"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <FileText
                            className="w-3.5 h-3.5 text-[#E89B32] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate">{sub.title}</span>
                        </span>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#174F7A] shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                catMain && (
                  <div className="px-5 py-3 text-xs sm:text-sm text-[#64748B]">
                    <Link
                      href={`/rti/${catMain.slug}`}
                      className="font-semibold text-blue-700 hover:underline"
                    >
                      View full {cat.title} disclosure records →
                    </Link>
                  </div>
                )
              )}
            </section>
          );
        })}
      </div>

      {/* Official Archive Link */}
      <div className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#174F7A]">
            Official NIOS RTI Portal
          </p>
          <p className="text-sm font-bold text-[#102B46] mt-0.5">
            Access original RTI notifications &amp; Central Public Information Officer (CPIO) details
          </p>
        </div>
        <a
          href="https://www.nios.ac.in/rti-disclosure.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors shrink-0 self-start sm:self-center"
        >
          <span>Open NIOS RTI Archive</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </AboutPageShell>
  );
}
