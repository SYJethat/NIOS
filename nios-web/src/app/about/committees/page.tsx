import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Archive,
  Building2,
  Calendar,
  ExternalLink,
  FileText,
  Landmark,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import { AboutPageShell } from "@/components/about/AboutPageShell";

export const metadata: Metadata = {
  title: "Committees & Statutory Bodies",
  description:
    "Constituted statutory boards, advisory committees, and official committee notifications of the National Institute of Open Schooling (NIOS).",
};

interface CommitteeItem {
  title: string;
  category: "Statutory" | "Advisory" | "Examination" | "Infrastructure" | "Departmental";
  description: string;
  updated?: string;
  pdfHref?: string;
}

const COMMITTEES: CommitteeItem[] = [
  {
    title: "Executive Board of NOS Society",
    category: "Statutory",
    description:
      "Principal executive body responsible for administration, policy execution, and institutional governance of the National Open School Society.",
    updated: "31 May 2021",
    pdfHref: "/documents/about/eb_members_litst_31_05_2021.pdf",
  },
  {
    title: "Finance Committee of NOS Society",
    category: "Statutory",
    description:
      "Reviews annual budgets, financial estimates, audit observations, and resource allocation for NIOS headquarters and regional centres.",
    updated: "07 Apr 2022",
    pdfHref: "/documents/about/financ_committee_07042022.pdf",
  },
  {
    title: "Academic Council of NOS Society",
    category: "Statutory",
    description:
      "Apex academic body advising on curriculum frameworks, course design, instructional materials, and academic standards across programmes.",
  },
  {
    title: "Accreditation Advisory Committee (AAC)",
    category: "Advisory",
    description:
      "Re-constituted via Notification 52/2022 to guide accreditation norms, study centre approvals, and quality assurance for Accredited Institutions (AIs/AVIs).",
    updated: "24 Nov 2022",
    pdfHref: "/documents/about/notification-52_24112022.pdf",
  },
  {
    title: "Evaluation Committee",
    category: "Examination",
    description:
      "Oversees examination policies, assessment reforms, On-Demand Examination (ODE) standards, and result evaluation procedures.",
    pdfHref: "/documents/about/evaluation_committee.pdf",
  },
  {
    title: "Media Advisory Committee of NOSS",
    category: "Advisory",
    description:
      "Advises on educational broadcasting, audio-video content, Swayam Prabha / Mukta Vidya Vani outreach, and digital media initiatives.",
    updated: "08 Nov 2018",
    pdfHref: "/documents/about/mediaadvisorycommittee_08112018.pdf",
  },
  {
    title: "Building and Works Committee of NIOS",
    category: "Infrastructure",
    description:
      "Evaluates capital works, campus infrastructure development, and facility maintenance at NIOS headquarters and regional offices.",
    pdfHref: "/documents/about/the_building_work_committee.pdf",
  },
  {
    title: "Departmental Advisory Committee",
    category: "Departmental",
    description:
      "Provides operational and academic guidance across Academic, Vocational, Evaluation, and Student Support departments.",
  },
];

interface CommitteeNotification {
  code: string;
  date: string;
  title: string;
  summary: string;
  pdfHref?: string;
}

const NOTIFICATIONS: CommitteeNotification[] = [
  {
    code: "Notification 13/2024",
    date: "27 Nov 2024",
    title: "Internal Complaints Committee (ICC) — POSH Act, 2013",
    summary:
      "Constitution of the committee for redressal of internal complaints regarding sexual harassment of women at the workplace.",
    pdfHref: "/documents/about/notification-13-2024.pdf",
  },
  {
    code: "Notification 42/2021",
    date: "Nov 2021",
    title: "Gender Sensitization and Internal Complaint Committee",
    summary:
      "Formation of a committee for Gender Sensitization and Internal Complaint under the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.",
  },
  {
    code: "Notification 25/2018",
    date: "26 Sep 2018",
    title: "Internal Complaints Committee — POSH Act, 2013",
    summary:
      "Earlier notification constituting the workplace committee under the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.",
    pdfHref: "/documents/about/notification_25_2018_gender_committee_1.pdf",
  },
];

const ARCHIVE_ITEMS = [
  {
    title: "Re-constituted Accreditation Advisory Committee (Previous Order)",
    subtitle: "Archived composition of the Accreditation Advisory Committee (AAC).",
    pdfHref: "/documents/about/accreditation_advisory_committee.pdf",
  },
  {
    title: "General Body of National Open School Society (NOSS)",
    subtitle: "Members of the General Body constituted on 19 March 2019.",
    pdfHref: "/documents/about/gb_19_03_2019.pdf",
  },
];

const CATEGORY_STYLES: Record<CommitteeItem["category"], string> = {
  Statutory: "bg-[#102B46] text-white",
  Advisory: "bg-[#174F7A]/10 text-[#174F7A] border border-[#174F7A]/20",
  Examination: "bg-amber-50 text-amber-800 border border-amber-200",
  Infrastructure: "bg-emerald-50 text-emerald-800 border border-emerald-200",
  Departmental: "bg-slate-100 text-slate-700 border border-slate-200",
};

export default function CommitteesPage() {
  return (
    <AboutPageShell
      title="Committees & Statutory Bodies"
      subtitle="Constituted boards, statutory committees, and official notifications of the National Institute of Open Schooling (NIOS)."
      breadcrumbs={[
        { label: "About NIOS", href: "/about" },
        { label: "Committees" },
      ]}
    >
      <div className="space-y-8 text-[#252E38]">
        {/* Top Navigation + Summary */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED] text-xs font-bold text-[#102B46] hover:bg-[#102B46] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to About NIOS</span>
          </Link>

          <Link
            href="/about/leadership"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED] text-xs font-bold text-[#174F7A] hover:border-[#174F7A] transition-colors"
          >
            <Landmark className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Leadership &amp; Governance</span>
          </Link>
        </div>

        {/* Institutional Intro Card */}
        <section className="p-5 sm:p-6 bg-white border border-[#E2E7ED] border-l-4 border-l-[#174F7A] rounded-xl shadow-2xs space-y-3">
          <div className="flex items-center gap-2 text-[#102B46]">
            <Users className="w-5 h-5 text-[#174F7A] shrink-0" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-extrabold">
              Governance &amp; Committee Framework
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            As an autonomous institution under the Ministry of Education, Government of India,
            NIOS operates through statutory boards and specialized advisory committees that oversee
            executive administration, finance, academic standards, accreditation, examinations, and
            workplace welfare.
          </p>
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED]">
              <p className="text-lg sm:text-xl font-extrabold text-[#102B46]">
                {COMMITTEES.length}
              </p>
              <p className="text-[11px] font-medium text-[#64748B]">
                Active Committees
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED]">
              <p className="text-lg sm:text-xl font-extrabold text-[#174F7A]">
                {NOTIFICATIONS.length}
              </p>
              <p className="text-[11px] font-medium text-[#64748B]">
                ICC / POSH Orders
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED]">
              <p className="text-lg sm:text-xl font-extrabold text-[#E89B32]">
                {ARCHIVE_ITEMS.length}
              </p>
              <p className="text-[11px] font-medium text-[#64748B]">
                Archived Orders
              </p>
            </div>
          </div>
        </section>

        {/* Statutory & Advisory Committees Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2E7ED] pb-2">
            <h2 className="text-base sm:text-lg font-extrabold text-[#102B46] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#174F7A]" aria-hidden="true" />
              <span>Constituted Committees</span>
            </h2>
            <span className="text-xs font-semibold text-[#64748B]">
              {COMMITTEES.length} Bodies
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {COMMITTEES.map((committee) => (
              <article
                key={committee.title}
                className="flex flex-col justify-between p-5 bg-white border border-[#E2E7ED] rounded-xl shadow-2xs hover:border-[#174F7A]/40 hover:shadow-sm transition-all"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        CATEGORY_STYLES[committee.category]
                      }`}
                    >
                      {committee.category}
                    </span>
                    {committee.updated && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#64748B]">
                        <Calendar className="w-3 h-3" aria-hidden="true" />
                        <span>{committee.updated}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-[#102B46]">
                    {committee.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {committee.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#F1F5F9] flex items-center justify-between">
                  {committee.pdfHref ? (
                    <a
                      href={committee.pdfHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:text-[#102B46] hover:underline underline-offset-4"
                    >
                      <FileText className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />
                      <span>View Constitution Order (PDF)</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                      <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Constituted Body</span>
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Internal Complaints & Gender Sensitization Notifications */}
        <section className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-2xs">
          <div className="px-5 py-3.5 bg-[#102B46] text-white border-b-2 border-[#E89B32] flex items-center justify-between">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
              <span>Committee Notifications (POSH Act, 2013)</span>
            </h2>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15">
              {NOTIFICATIONS.length} Notifications
            </span>
          </div>

          <div className="divide-y divide-[#E2E7ED]">
            {NOTIFICATIONS.map((item) => (
              <div
                key={item.code}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#102B46]/10 text-[#102B46] text-[11px] font-bold">
                      {item.code}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B]">
                      <Calendar className="w-3 h-3" aria-hidden="true" />
                      <span>{item.date}</span>
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#102B46]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {item.pdfHref && (
                  <a
                    href={item.pdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED] hover:border-[#102B46] text-xs font-bold text-[#102B46] shrink-0 self-start sm:self-center transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />
                    <span>View PDF</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Archive Section */}
        <section className="bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl p-5 space-y-3">
          <h2 className="text-sm sm:text-base font-extrabold text-[#102B46] flex items-center gap-2">
            <Archive className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
            <span>Committee Archive</span>
          </h2>
          <div className="divide-y divide-[#E2E7ED] bg-white border border-[#E2E7ED] rounded-lg">
            {ARCHIVE_ITEMS.map((arch) => (
              <a
                key={arch.title}
                href={arch.pdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 px-4 py-3 hover:bg-blue-50/50 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-[#102B46] group-hover:text-[#174F7A] group-hover:underline underline-offset-4 truncate">
                    {arch.title}
                  </p>
                  <p className="text-[11px] text-[#64748B] truncate">{arch.subtitle}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#174F7A] shrink-0">
                  <FileText className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />
                  <span>PDF</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </AboutPageShell>
  );
}
