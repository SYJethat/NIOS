import type { Metadata } from "next";
import { BarChart3, ExternalLink } from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";

export const metadata: Metadata = {
  title: "Reports & Analytics Dashboards",
  description: "Official NIOS analytics dashboards for Secondary, Senior Secondary, OBE, Vocational, Agniveer, ITI, ASHA, and Study Centres.",
};

const REPORT_DASHBOARDS = [
  {
    title: "Report Index",
    href: "https://www.nios.ac.in/media/documents/notification/Reports/new/index.html",
    category: "Overview",
  },
  {
    title: "NIOS Secondary SrSecondary Student Registration Analytics",
    href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_Secondary_SrSecondary_Student_Registration_Analytics.html",
    category: "Academic Analytics",
  },
  {
    title: "NIOS Study Centres (AIs) Dashboard",
    href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_AIStudyCentres_Dashboard.html",
    category: "Network",
  },
  {
    title: "Agniveer Dashboard",
    href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_Agniveer_Army_Analytics_Dashboard_LPE.html",
    category: "Special Scheme",
  },
  {
    title: "NIOS ITI Learner's Dashboard",
    href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_ITI_Student_Analytics_Dashboard.html",
    category: "Vocational / ITI",
  },
  {
    title: "NIOS OBE Learner's Dashboard",
    href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_OBE_Student_Analytics_Dashboard.html",
    category: "Open Basic Education",
  },
  {
    title: "NIOS OBE Study Centres (AAs) Dashboard",
    href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_OBE_AA_Dashboard.html",
    category: "Open Basic Education",
  },
  {
    title: "ASHA Admission Dashboard",
    href: "https://www.nios.ac.in/media/documents/notification/Reports/ASHA_Admission_Dashboard.html",
    category: "Special Scheme",
  },
  {
    title: "ASHA Result Dashboard",
    href: "https://www.nios.ac.in/media/documents/notification/Reports/ASHA_Result_Analysis_Dashboard.html",
    category: "Special Scheme",
  },
  {
    title: "NIOS Vocational Student Registration Analytics",
    href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_Vocational_Student_Registration_Analytics.html",
    category: "Vocational",
  },
  {
    title: "NIOS RC-Year-AVI wise Students in Voc courses (2019-2026)",
    href: "https://www.nios.ac.in/media/documents/notification/Reports/new/RC-Year-AVI_wise_number-of-students_voc%20courses_2019-2026.html",
    category: "Vocational",
  },
];

export default function ReportsPage() {
  return (
    <InnerPageShell
      title="Reports & Analytics Dashboards"
      subtitle="Official statistical dashboards covering learner registrations, Study Centres, Vocational, OBE, ITI, Agniveer, and ASHA programmes."
      breadcrumbs={[{ label: "Reports" }]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {REPORT_DASHBOARDS.map((r) => (
          <a
            key={r.href}
            href={r.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 bg-white border border-[#E2E7ED] rounded-md hover:border-[#174F7A] hover:shadow-sm transition-all flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2 py-0.5 rounded bg-[#F6F7F9] border border-[#E2E7ED] text-[11px] font-bold text-[#174F7A]">
                  {r.category}
                </span>
                <BarChart3 className="w-4 h-4 text-[#174F7A]" aria-hidden="true" />
              </div>
              <h2 className="text-sm font-bold text-[#102B46] group-hover:text-[#174F7A] leading-snug">
                {r.title}
              </h2>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#174F7A]">
              Open Dashboard <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </InnerPageShell>
  );
}
