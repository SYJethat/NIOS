import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, CheckCircle2, ExternalLink, IndianRupee, ShieldAlert } from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";

export const metadata: Metadata = {
  title: "Cancellation of Admission & Refund Policy | NIOS",
  description:
    "Official NIOS policy on cancellation of admission, non-refundable fee rules, Public & On-Demand Examination fees, and miscellaneous duplicate document charges.",
};

const CANCELLATION_REASONS = [
  "If the admission form is incomplete,",
  "If the fee paid is short,",
  "If the supporting documents are not complete,",
  "If false documents have been submitted,",
  "If required educational qualifications are not fulfilled,",
  "If the minimum age criteria is not fulfilled,",
  "If incorrect or wrong information is given,",
  "If the Secondary examination is not passed from a recognised board,",
  "If residential proof is not attached.",
];

const MISC_FEES = [
  { item: "Duplicate copy of the Certificate", fee: "Rs. 200/-" },
  { item: "Duplicate Provisional Certificate", fee: "Rs. 200/-" },
  { item: "Duplicate Migration Certificate", fee: "Rs. 200/-" },
  { item: "Duplicate Marksheet", fee: "Rs. 200/-" },
  { item: "Postal Charges (if the above documents are required by speed post)", fee: "Rs. 50/-" },
  { item: "Duplicate Identity Card", fee: "Rs. 100/-" },
];

export default function CancellationRefundPolicyPage() {
  return (
    <InnerPageShell
      title="Cancellation of Admission & Refund Policy"
      subtitle="Official NIOS rules governing admission cancellation, non-refundability of fees, and examination / miscellaneous charges."
      breadcrumbs={[
        { label: "Sitemap", href: "/sitemap" },
        { label: "Cancellation & Refund Policy" },
      ]}
      customSidebar={<InformationAboutSidebar />}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/sitemap"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Sitemap</span>
        </Link>

        <a
          href="https://www.nios.ac.in/cancellation-of-admission-refund-policy.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors"
        >
          <span>Official NIOS Policy Page</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Primary Policy Banner */}
      <div className="p-5 bg-rose-50 border border-rose-200 border-l-4 border-l-rose-600 rounded-xl flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-sm font-bold text-rose-950 leading-relaxed">
          Fee once paid is not refundable or adjustable under any circumstances in future.
          Don&apos;t pay any extra amount apart from the requisite fee.
        </p>
      </div>

      {/* 1. Your admission will be cancelled */}
      <section className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-4">
        <h2 className="text-base font-extrabold text-[#102B46]">
          1. Your admission will be cancelled
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {CANCELLATION_REASONS.map((reason) => (
            <li
              key={reason}
              className="flex items-start gap-2 text-xs sm:text-sm text-[#334155] p-2.5 bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg"
            >
              <CheckCircle2 className="w-4 h-4 text-[#174F7A] shrink-0 mt-0.5" />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
        <p className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs font-semibold text-amber-950">
          <strong>Note:</strong> Admission once cancelled will not be re-considered and fee paid
          will not be refunded under any circumstances.
        </p>
      </section>

      {/* 2. Note */}
      <section className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-1.5">
        <h2 className="text-sm font-extrabold text-[#102B46]">2. Note</h2>
        <p className="text-sm text-[#334155]">
          Admission Forms received without supporting documents will be rejected and fee will not be
          refunded.
        </p>
      </section>

      {/* 3 & 4. Public & On-Demand Exam Fees */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-2.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A]">
            <IndianRupee className="w-4 h-4" />
            <span>Public Examinations</span>
          </div>
          <h2 className="text-sm font-extrabold text-[#102B46]">
            3. For Secondary and Senior Secondary Public Examinations
          </h2>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#334155]">
            <li>• Examination fees = <strong>Rs. 250/- per subject</strong></li>
            <li>
              • Additional fees for Practicals in subjects having both theory and practicals ={" "}
              <strong>Rs. 120/- per subject</strong>
            </li>
          </ul>
        </section>

        <section className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-2.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A]">
            <IndianRupee className="w-4 h-4" />
            <span>On-Demand Examinations (ODES)</span>
          </div>
          <h2 className="text-sm font-extrabold text-[#102B46]">
            4. For Secondary and Senior Secondary On-Demand Examinations
          </h2>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#334155]">
            <li>• Theory Paper: <strong>Rs. 500/- per subject per attempt</strong></li>
            <li>• Practical Paper: <strong>Rs. 200/- in addition per subject per attempt</strong></li>
          </ul>
        </section>
      </div>

      {/* 5. Other Miscellaneous Fees */}
      <section className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 bg-[#102B46] text-white">
          <h2 className="text-sm font-extrabold">
            5. For Secondary and Senior Secondary — Other Miscellaneous Fees
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E7ED] text-[11px] uppercase tracking-wider text-[#64748B]">
                <th className="py-3 px-4 font-bold">Document / Service</th>
                <th className="py-3 px-4 font-bold w-40">Fee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {MISC_FEES.map((row) => (
                <tr key={row.item} className="hover:bg-[#F8FAFC]">
                  <td className="py-3 px-4 font-medium text-[#102B46]">{row.item}</td>
                  <td className="py-3 px-4 font-bold text-[#174F7A]">{row.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Very Very Important Note & General Instructions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="p-5 bg-amber-50 border border-amber-200 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#9A5B06]">
            <AlertTriangle className="w-4 h-4" />
            <h2>Very Very Important Note</h2>
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#252E38]">
            <li>• The examination fee is required to be paid by all learners.</li>
            <li>• It is same for both Secondary and Senior Secondary Courses.</li>
            <li>
              • The fee once paid for examinations will not be refunded or adjusted under any
              circumstance.
            </li>
          </ul>
        </section>

        <section className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-2">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#102B46]">
            General Instructions
          </h2>
          <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
            Before filling up the application form, please ensure your eligibility for admission as
            given in Table-3 in the prospectus, otherwise the application form will be cancelled and
            the fee paid by you will not be refunded. Neither any intimation will be sent to you,
            nor any correspondence will be entertained in this regard.
          </p>
        </section>
      </div>
    </InnerPageShell>
  );
}
