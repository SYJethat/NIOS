import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock,
  ExternalLink,
  FileCheck2,
  FileEdit,
  FileText,
  Info,
  ShieldCheck,
} from "lucide-react";
import { LearnerPageShell } from "@/components/learners/LearnerPageShell";

export const metadata: Metadata = {
  title: "e-Services & Student Information Section | Learners Corner | NIOS",
  description:
    "Online NIOS e-Services for admission record corrections, duplicate certificates, subject changes, TMA submission, PCP schedules, and official student notifications.",
};

const CORE_ESERVICES = [
  {
    title: "Correction in Admission Records",
    desc: "Apply online for correction in Name, Father's Name, Mother's Name, Date of Birth, or Photograph through SDMIS.",
    href: "https://sdmis.nios.ac.in/auth",
  },
  {
    title: "Change of Subject / Additional Subject",
    desc: "Add an additional subject or change a previously opted subject online via the e-Services portal.",
    href: "http://eservices.nios.ac.in/UserLogin.aspx",
  },
  {
    title: "Issue of Duplicate Documents",
    desc: "Request duplicate or revised Mark Sheet, Migration-cum-Transfer Certificate, or Provisional Certificate.",
    href: "https://sdmis.nios.ac.in/auth",
  },
  {
    title: "Requisition for Course Material",
    desc: "Submit online requisition for printed Self-Learning Materials (SLMs) and study material dispatch tracking.",
    href: "https://sdmis.nios.ac.in/auth",
  },
  {
    title: "Submission of TMA",
    desc: "Upload and track Tutor Marked Assignments (TMAs) online via the SDMIS Student & Study Centre portal.",
    href: "https://sdmisadmin.nios.ac.in/auth/login",
  },
  {
    title: "Update Aadhaar Number",
    desc: "Link or update your Aadhaar Number in NIOS learner records if not provided during registration.",
    href: "http://online.nios.ac.in/aadhar/aadharForm01.asp",
  },
];

const OFFICIAL_NOTIFICATIONS = [
  {
    title:
      "Notification 23/2022 (dt. 06/07/2022) — Rules, Regulations & Guidelines effecting corrections/changes in admission records",
    href: "https://www.nios.ac.in/media/documents/notification/yr2022/admission_TMA_2022/SSS_NOTIFICATION-23-2022.pdf",
  },
  {
    title:
      "Notification 40/2018 (dt. 29/11/2018) — Correction / Changes through e-Services",
    href: "https://www.nios.ac.in/media/documents/notification/Notification_e_service_40_2018.pdf",
  },
  {
    title:
      "Notification 05/2019 (dt. 13/03/2019) — Learners whose admission is not yet confirmed (enrollment number not generated)",
    href: "https://www.nios.ac.in/media/documents/notification/notification_05_2019.pdf",
  },
  {
    title:
      "Notification 46/2021 (dt. 10/12/2021) — Marks statement-cum-Certificate as a Single Result Document",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/Single_Result_Marks_Statement-cum-Certificate.pdf",
  },
  {
    title:
      "Notification No. 11/2019 (dt. 06/02/2019) — Revised fee in each category for Secondary & Sr. Secondary courses",
    href: "https://www.nios.ac.in/media/documents/notification/Notification11_2019_fee_revised.pdf",
  },
  {
    title:
      "Notification No. 239 (dt. 01/10/2015) — Revision of Examination Fees",
    href: "https://www.nios.ac.in/media/documents/Notification%20239%20by%202015.pdf",
  },
  {
    title:
      "Notification No. 234 (dt. 01/10/2015) — Revised Fee of Duplicate Copy of Documents / Certificates",
    href: "https://www.nios.ac.in/media/documents/Notification234_20150001.pdf",
  },
  {
    title:
      "Notification in respect of Mistake / Discrepancy related with Examination / Result Data",
    href: "https://www.nios.ac.in/media/documents/Examcorrectionnoti.pdf",
  },
];

const PROCEDURES_AND_GUIDES = [
  {
    title: "Procedure for Obtaining Duplicate Marksheet / Migration / Provisional Certificate",
    href: "https://www.nios.ac.in/student-information-section/procedure-for-obtaining-duplicate-certificate.aspx",
  },
  {
    title: "Procedure for Change of Subject / Additional Subject",
    href: "https://www.nios.ac.in/student-information-section/procedure-for-change-of-subjectadditional-subject.aspx",
  },
  {
    title: "Procedure for Correction in Admission Records",
    href: "https://www.nios.ac.in/student-information-section/procedure-for-correction-in-the-admission-records.aspx",
  },
  {
    title: "Re-evaluation of Answer Scripts",
    href: "https://www.nios.ac.in/student-information-section/re-evaluation-of-answer-scripts.aspx",
  },
  {
    title: "Application Form for Rechecking (PDF)",
    href: "https://www.nios.ac.in/media/documents/result/recheck.pdf",
  },
  {
    title: "Download / Verification of Certificate",
    href: "https://www.nios.ac.in/certificate.aspx",
  },
  {
    title: "PCP Guidelines (Personal Contact Programme)",
    href: "https://www.nios.ac.in/media/documents/PCP%20Guidelines.pdf",
  },
  {
    title: "SOP for Transfer of Credit (TOC) (6.33 MB)",
    href: "https://www.nios.ac.in/media/documents/sss/TOC%20-%202014%20(13-11-2014).pdf",
  },
  {
    title: "List of Recognised & Non-Recognised Boards",
    href: "https://www.nios.ac.in/student-information-section.aspx",
  },
  {
    title: "Handbook for FAQs (English) & (Hindi)",
    href: "https://www.nios.ac.in/media/documents/sss/HandbookforFAQEnglish.pdf",
  },
];

export default function LearnersEServicesPage() {
  return (
    <LearnerPageShell
      title="e-Services & Student Information Section"
      subtitle="Apply online for record corrections, duplicate certificates, subject changes, PCP schedules, and official student circulars."
      breadcrumbs={[
        { label: "Learners Corner", href: "/learners" },
        { label: "e-Services" },
      ]}
    >
      {/* Dispatch Timeline Notice */}
      <div className="p-4 sm:p-5 bg-[#FFFBEB] border border-[#FDE68A] rounded-xl flex items-start gap-3">
        <Clock className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs sm:text-sm text-[#78350F] leading-relaxed">
          <p className="font-extrabold">Certificate Dispatch Timeline</p>
          <p>
            Dispatch of Certificates (Mark Sheet / Migration) will be facilitated within{" "}
            <strong>30 working days</strong> after the approval of the respective e-Service. In case of printing of a Revised Marksheet / Migration Certificate, the effective date will be the date of surrender of old certificate(s) + 30 working days.
          </p>
        </div>
      </div>

      {/* Core Online e-Services */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-[#102B46] flex items-center gap-2">
            <FileEdit className="w-5 h-5 text-[#174F7A]" />
            <span>Various e-Services for Learners</span>
          </h2>
          <a
            href="https://sdmis.nios.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E37C22] hover:bg-[#c96a18] text-white text-xs font-extrabold transition-colors"
          >
            <span>Open SDMIS e-Services</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CORE_ESERVICES.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:bg-white transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <h3 className="text-sm sm:text-base font-extrabold text-[#102B46] group-hover:text-[#174F7A]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5867] leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A]">
                <span>Apply on Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Official Notifications */}
      <section className="rounded-xl border border-[#DCE5F0] bg-white overflow-hidden">
        <div className="px-5 py-3.5 bg-[#102B46] text-white flex items-center justify-between">
          <h2 className="text-sm font-extrabold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#FBBF24]" />
            <span>Official e-Services &amp; Learner Notifications</span>
          </h2>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/15">
            {OFFICIAL_NOTIFICATIONS.length} Circulars
          </span>
        </div>
        <div className="divide-y divide-[#E2E8F0]">
          {OFFICIAL_NOTIFICATIONS.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-[#F8FAFC] transition-colors"
            >
              <span className="text-xs sm:text-sm font-semibold text-[#102B46] hover:text-[#174F7A]">
                {item.title}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#174F7A] shrink-0">
                <FileText className="w-3.5 h-3.5" />
                <span>PDF</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Procedures, Forms & Question Papers */}
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold text-[#102B46] flex items-center gap-2">
          <FileCheck2 className="w-5 h-5 text-[#174F7A]" />
          <span>Procedures, Guidelines &amp; Academic Resources</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PROCEDURES_AND_GUIDES.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2.5 p-3.5 rounded-xl border border-[#DCE5F0] bg-white hover:border-[#174F7A] transition-colors"
            >
              <span className="text-xs sm:text-sm font-semibold text-[#102B46]">
                {item.title}
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-[#174F7A] shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* Quick Internal Links */}
      <div className="p-4 rounded-xl border border-[#DCE5F0] bg-[#F4F8FB] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[#4B5867]">
          <Info className="w-4 h-4 text-[#174F7A] shrink-0" />
          <span>Need TMA booklets, study materials, or refund rules?</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/learners/tma"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#DCE5F0] text-xs font-bold text-[#174F7A] hover:border-[#174F7A]"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>TMA Downloads</span>
          </Link>
          <Link
            href="/info/cancellation-refund-policy"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#DCE5F0] text-xs font-bold text-[#174F7A] hover:border-[#174F7A]"
          >
            <span>Refund &amp; Fee Policy</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </LearnerPageShell>
  );
}
