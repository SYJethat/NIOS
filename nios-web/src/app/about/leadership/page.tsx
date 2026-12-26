import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, Landmark } from "lucide-react";
import { AboutPageShell } from "@/components/about/AboutPageShell";

export const metadata: Metadata = {
  title: "Leadership & Governance",
  description: "Governance structure, Chairperson, and statutory bodies of NIOS.",
};

export default function LeadershipPage() {
  return (
    <AboutPageShell
      title="Leadership & Governance"
      subtitle="Statutory governance framework of the National Institute of Open Schooling."
      breadcrumbs={[{ label: "About NIOS", href: "/about" }, { label: "Leadership" }]}
    >
      <div className="space-y-6 text-sm sm:text-base text-[#252E38]">
        {/* Current Chairperson Card */}
        <div className="p-5 sm:p-6 bg-white border border-[#E2E7ED] border-l-4 border-l-[#174F7A] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-4">
            <div className="relative h-18 w-18 rounded-full overflow-hidden border-2 border-[#174F7A]/25 shrink-0 bg-[#F8FAFC]">
              <Image
                src="/images/leadership/chairperson-akhilesh-mishra.jpg"
                alt="Prof. Akhilesh Mishra, Chairperson NIOS"
                fill
                className="object-cover object-top"
              />
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#174F7A]">
                Chairperson, NIOS
              </p>
              <h2 className="text-lg font-extrabold text-[#102B46]">
                Prof. Akhilesh Mishra
              </h2>
              <p className="text-xs text-[#64748B]">
                Chief Executive Authority, National Institute of Open Schooling
              </p>
            </div>
          </div>

          <Link
            href="/about/chairman-message"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors shrink-0 self-start sm:self-center"
          >
            <span>Read Chairman&apos;s Message</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Governance Structure */}
        <div className="p-5 sm:p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-2">
          <h2 className="text-base sm:text-lg font-extrabold text-[#102B46] flex items-center gap-2">
            <Landmark className="w-4 h-4 text-[#174F7A]" aria-hidden="true" />
            <span>Governance Structure</span>
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-justify">
            NIOS functions as an autonomous organization under the Department of School Education
            &amp; Literacy, Ministry of Education, Government of India. Policy direction is
            provided by the General Body and the Executive Board, headed by the Chairperson, NIOS.
          </p>
        </div>

        {/* Statutory Bodies Table */}
        <div className="overflow-x-auto border border-[#E2E7ED] rounded-xl shadow-2xs">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-[#102B46] text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Statutory Body / Office</th>
                <th className="px-4 py-3 font-semibold">Role &amp; Responsibilities</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7ED] bg-white">
              <tr>
                <td className="px-4 py-3 font-semibold text-[#102B46]">General Body</td>
                <td className="px-4 py-3 text-[#64748B]">
                  Apex policy-making body chaired by the Hon&apos;ble Union Minister of Education.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-[#102B46]">Executive Board</td>
                <td className="px-4 py-3 text-[#64748B]">
                  Supervises administration, finance, academic approvals, and institutional operations.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-[#102B46]">Office of the Chairperson</td>
                <td className="px-4 py-3 text-[#64748B]">
                  Chief Executive authority overseeing all Academic, Evaluation, Vocational, and SSS wings.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-[#102B46]">
                  Academic &amp; Examination Committees
                </td>
                <td className="px-4 py-3 text-[#64748B]">
                  Curriculum standards, equivalency, evaluation reforms, and quality assurance.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Official Reference Links */}
        <div className="flex flex-wrap gap-3">
          <a
            href="https://www.nios.ac.in/about-us/staff-list/ex-chairpersons-list.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#E2E7ED] text-xs font-bold text-[#174F7A] hover:border-[#174F7A] transition-colors"
          >
            <span>Ex-Chairpersons List</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://www.nios.ac.in/about-us/committees.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#E2E7ED] text-xs font-bold text-[#174F7A] hover:border-[#174F7A] transition-colors"
          >
            <span>Committees &amp; Boards</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </AboutPageShell>
  );
}
