import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  FileEdit,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";

export const metadata: Metadata = {
  title: "e-Services",
  description:
    "Online NIOS e-Services for admission record corrections, duplicate certificates, subject changes, and learner document requests.",
};

const ESERVICE_ITEMS = [
  {
    title: "Correction in Admission Records",
    desc: "Apply online for correction in Name, Father's Name, Mother's Name, Date of Birth, or Photograph as per Notification 23/2022 and Notification 40/2018.",
    href: "https://sdmis.nios.ac.in/",
  },
  {
    title: "Duplicate Marksheet / Migration / Certificate",
    desc: "Request duplicate or revised Mark Sheet, Migration-cum-Transfer Certificate, or Provisional Certificate online through SDMIS.",
    href: "https://sdmis.nios.ac.in/",
  },
  {
    title: "Change of Subject / Additional Subject",
    desc: "Apply for subject change or add an additional subject for Secondary & Senior Secondary learners.",
    href: "https://sdmis.nios.ac.in/",
  },
  {
    title: "Change of Study Centre (AI) / Medium",
    desc: "Request transfer of Accredited Institution (Study Centre) or change of medium of instruction online.",
    href: "https://sdmis.nios.ac.in/",
  },
];

export default function EServicesPage() {
  return (
    <InnerPageShell
      title="NIOS e-Services"
      subtitle="Online learner services for admission record corrections, duplicate certificates, subject changes, and document dispatch."
      breadcrumbs={[{ label: "e-Services" }]}
      customSidebar={<InformationAboutSidebar />}
    >
      {/* Dispatch Timeline Notice */}
      <div className="p-5 bg-blue-50 border border-blue-200 border-l-4 border-l-[#174F7A] rounded-xl flex items-start gap-3 text-xs sm:text-sm text-[#252E38]">
        <Clock className="w-5 h-5 text-[#174F7A] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-bold text-[#102B46]">Certificate Dispatch Timeline</p>
          <p className="mt-1 leading-relaxed">
            Dispatch of Certificates (Mark Sheet / Migration) is facilitated within{" "}
            <strong>30 working days</strong> after approval of the respective e-Service. In
            case of printing of Revised Marksheet / Migration, the effective date is the date
            of surrender of old certificate(s) + 30 working days.
          </p>
        </div>
      </div>

      {/* e-Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ESERVICE_ITEMS.map((item) => (
          <div
            key={item.title}
            className="p-5 bg-white border border-[#E2E7ED] rounded-xl shadow-2xs flex flex-col justify-between gap-4 hover:border-[#174F7A] transition-colors"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#174F7A]">
                <FileEdit className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h2 className="text-sm sm:text-base font-bold text-[#102B46]">
                  {item.title}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                {item.desc}
              </p>
            </div>

            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors self-start"
            >
              <span>Apply on SDMIS</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>

      {/* Official Notifications on e-Services */}
      <section className="p-5 sm:p-6 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl space-y-3">
        <h2 className="text-sm sm:text-base font-extrabold text-[#102B46] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#174F7A]" aria-hidden="true" />
          <span>Relevant Notifications &amp; Guidelines</span>
        </h2>
        <ul className="space-y-2 text-xs sm:text-sm">
          <li className="flex items-start gap-2 text-[#252E38]">
            <FileText className="w-4 h-4 text-[#E89B32] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Notification 23/2022 (dt. 06/07/2022):</strong> Rules, Regulations &amp;
              Guidelines effecting corrections/changes in the admission records of NIOS.
            </span>
          </li>
          <li className="flex items-start gap-2 text-[#252E38]">
            <FileText className="w-4 h-4 text-[#E89B32] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Notification 40/2018 (dt. 29/11/2018):</strong> Correction / Changes
              through E-Services portal.
            </span>
          </li>
          <li className="flex items-start gap-2 text-[#252E38]">
            <FileText className="w-4 h-4 text-[#E89B32] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Notification 05/2019 (dt. 13/03/2019):</strong> Guidelines for learners
              whose admission is not yet confirmed (enrollment number not yet generated).
            </span>
          </li>
        </ul>
        <div className="pt-2">
          <Link
            href="/student-information"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:text-[#102B46] underline underline-offset-4"
          >
            <span>Explore Full Student Information Section</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </InnerPageShell>
  );
}
