import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";
import { LEARNER_SIDEBAR_LINKS } from "@/components/learners/LearnerPageShell";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";

const ODE_LINKS = [
  {
    label:
      "On-Demand Examination only for existing learners (those who have already taken Admission in NIOS)",
    href: "https://sdmis.nios.ac.in/auth",
  },
  {
    label:
      "Online Admission for learners wanting to appear in ODES of NIOS for Secondary Level (new learners)",
    href: "https://sdmis.nios.ac.in/",
  },
  {
    label:
      "Online Admission for Sr. Secondary for learners wanting to appear in ODES (new learners)",
    href: "https://sdmis.nios.ac.in/",
  },
  {
    label: "Result for On-Demand Examination",
    href: "https://results.nios.ac.in/",
  },
  {
    label: "Re-evaluation of Answer scripts",
    href: "https://nios.ac.in/on-demand-examination/re-evaluation-of-answer-scripts-introduced-by-nios.aspx",
  },
];

const SECONDARY_SUBJECTS = [
  "Hindi (201)",
  "English (202)",
  "Sanskrit (209)",
  "Mathematics (211)",
  "Science & Technology (212)",
  "Social Science (213)",
  "Economics (214)",
  "Business Studies (215)",
  "Home Science (216)",
  "Psychology (222)",
  "Indian Culture & Heritage (223)",
  "Accountancy (224)",
  "Painting (225)",
  "Data Entry Operations (229)",
  "Bharatiya Darshan (247)",
  "Sanskrit Sahitya (248)",
];

const SR_SECONDARY_SUBJECTS = [
  "Hindi (301)",
  "English (302)",
  "Sanskrit (309)",
  "Mathematics (311)",
  "Physics (312)",
  "Chemistry (313)",
  "Biology (314)",
  "History (315)",
  "Geography (316)",
  "Political Science (317)",
  "Economics (318)",
  "Business Studies (319)",
  "Accountancy (320)",
  "Home Science (321)",
  "Psychology (328)",
  "Sociology (331)",
  "Painting (332)",
  "Environmental Science (333)",
  "Mass Communication (335)",
  "Data Entry Operations (336)",
  "Introduction to Law (338)",
];

const ADVANTAGES = [
  "Allows the Student to get assessed when he/she is ready. Readiness depends on the Student and not on the institution.",
  "Attempts to remove the stress of appearing in examination(s), whether for all subjects or in one subject at a fixed time and schedule.",
  "Attempts to remove the threat of failure in examination.",
  "Removes frustration, loss of self-esteem, peer group ridicule, depression etc.",
  "Knowledge of results is almost immediate and success, even in one subject, is a strong motivating factor.",
  "Degree and level of performance is decided by the Student who can reappear in the examination as many times as one wants, till satisfied.",
  "Malpractices are reduced, as evaluation tools are unique to each Student — every question paper is different with comparable difficulty level.",
  "Respects the individuality and sovereignty of each Student.",
];

const SUMMARY_ROWS = [
  {
    label: "Venue for Theory Paper",
    value: "At KVS Centres and at the NIOS HQ at NOIDA",
  },
  {
    label: "Examination Days for Theory Paper",
    value:
      "Tuesday, Wednesday & Thursday (For KVS) and Tuesday, Wednesday, Thursday & Friday for HQ NOIDA — 2:00 PM to 5:00 PM",
  },
  {
    label: "Venue for Practical Examination",
    value:
      "NIOS AI (Study Centre) or at another reputed school already identified for the Practical Examination",
  },
  {
    label: "Examination Days for Practical",
    value:
      "Every Friday / Saturday on weekly basis or as announced on the day of the Theory Paper",
  },
  {
    label: "Result Declaration",
    value:
      "Every month through NIOS website (www.nios.ac.in) for the ODE conducted during the previous month",
  },
];

export function OnDemandExaminationView({
  sidebarVariant = "information",
}: {
  sidebarVariant?: "information" | "learners";
} = {}) {
  return (
    <InnerPageShell
      title="On-Demand Examination System (ODES)"
      subtitle="Secondary and Sr. Secondary Level — Walk into the examination centre whenever you feel prepared."
      breadcrumbs={
        sidebarVariant === "learners"
          ? [
              { label: "Learners Corner", href: "/learners" },
              { label: "On-Demand Examination" },
            ]
          : [{ label: "On-Demand Examination" }]
      }
      {...(sidebarVariant === "learners"
        ? { sidebarTitle: "Learners Corner", sidebarLinks: LEARNER_SIDEBAR_LINKS }
        : { customSidebar: <InformationAboutSidebar /> })}
    >
      {/* Important Schedule Advisory */}
      <div className="p-5 bg-amber-50 border border-amber-200 border-l-4 border-l-[#E89B32] rounded-xl space-y-2 text-xs sm:text-sm text-[#252E38]">
        <div className="flex items-center gap-2 font-extrabold text-[#9A5B06] uppercase text-xs tracking-wider">
          <AlertTriangle className="w-4 h-4" aria-hidden="true" />
          <span>Important ODES Schedule &amp; Subject Change Notice</span>
        </div>
        <p>
          The change of Subject / Additional subject applied for October Public Exam will be
          reflected in ODES after October Public Exam, and similarly applied for April Public
          Exam will be reflected in ODES after April Public Exam.
        </p>
        <p className="font-bold text-[#102B46]">
          There will be no On-Demand Examination during the months of April, May, October, and
          November.
        </p>
      </div>

      {/* Quick Anchor Navigation */}
      <div className="flex flex-wrap gap-2">
        {[
          { label: "Introduction", href: "#a1" },
          { label: "The Features", href: "#a2" },
          { label: "Advantages", href: "#a3" },
          { label: "Result & Certification", href: "#a4" },
          { label: "Summary", href: "#a5" },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="px-3.5 py-1.5 rounded-full bg-[#F8FAFC] border border-[#E2E7ED] text-xs font-bold text-[#102B46] hover:bg-[#102B46] hover:text-white transition-colors"
          >
            {item.label}
          </a>
        ))}
      </div>

      {/* Portal Links for Existing & New Learners */}
      <section className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-xs">
        <div className="px-5 py-3.5 bg-[#102B46] text-white border-b-2 border-[#E89B32]">
          <h2 className="text-sm sm:text-base font-bold">
            Various Links Related to On-Demand Examination (Existing &amp; New Learners)
          </h2>
        </div>
        <ul className="divide-y divide-[#E2E7ED]">
          {ODE_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 px-5 py-3 text-xs sm:text-sm font-semibold text-blue-700 hover:bg-blue-50/60 hover:text-red-700 transition-colors"
              >
                <span className="group-hover:underline underline-offset-4">{link.label}</span>
                <ExternalLink className="w-4 h-4 shrink-0 text-[#64748B]" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Introduction */}
      <section
        id="a1"
        className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-4 text-xs sm:text-sm text-[#252E38] leading-relaxed"
      >
        <h2 className="text-lg sm:text-xl font-extrabold text-[#102B46]">Introduction</h2>
        <p className="text-justify">
          National Institute of Open Schooling has been working on the concept of On-Demand
          Examination (ODE) at Secondary Level since 2003 in the area of its feasibility and
          operationalisation. The novel concept of ODE is a great step in the direction of
          flexibility to open and distance learning. This makes the examination system
          independent of a fixed time frame and helps the student to take up examinations as per
          their wish and preparation. NIOS re-introduced ODES at Secondary level in 2005 and
          started On-Demand Examination in Sr. Secondary from October 2007. At present, ODES is
          conducted at NIOS HQ at NOIDA and at KVS Centres in the following subjects:
        </p>

        <div className="space-y-3 pt-2">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#174F7A] mb-2">
              Secondary Level Subjects ({SECONDARY_SUBJECTS.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {SECONDARY_SUBJECTS.map((subj) => (
                <span
                  key={subj}
                  className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E7ED] text-[11px] font-semibold text-[#102B46]"
                >
                  {subj}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#174F7A] mb-2">
              Sr. Secondary Level Subjects ({SR_SECONDARY_SUBJECTS.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {SR_SECONDARY_SUBJECTS.map((subj) => (
                <span
                  key={subj}
                  className="px-2.5 py-1 rounded-md bg-blue-50/70 border border-blue-200 text-[11px] font-semibold text-[#102B46]"
                >
                  {subj}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 bg-[#F6F7F9] border border-[#E2E7ED] rounded-lg">
          <p className="font-bold text-[#102B46]">Medium of Question Paper:</p>
          <p className="mt-1">
            The Question Paper will be in English and Hindi Medium only. However, Regional Medium
            candidates wanting to appear through the On-Demand Examination have a choice of
            answering the Question Paper in their respective Regional Medium (no Regional Medium
            Question Paper is provided in ODES).
          </p>
        </div>
      </section>

      {/* The Features */}
      <section
        id="a2"
        className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-3 text-xs sm:text-sm text-[#252E38] leading-relaxed"
      >
        <h2 className="text-lg sm:text-xl font-extrabold text-[#102B46] flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#E89B32]" aria-hidden="true" />
          <span>The Features</span>
        </h2>
        <p className="text-justify">
          A set of Question Papers is generated randomly by the computer out of an already
          developed Question Bank based on the blueprint and paper design of the subject as and
          when demanded. All such generated Question Papers are different while maintaining the
          same difficulty level. Questions in the item bank test learning objectives under
          knowledge, understanding, application, and skill competencies, and every item carries a
          code indicating subject, content area, objective, question type, marks, and serial
          number.
        </p>
      </section>

      {/* Advantages */}
      <section
        id="a3"
        className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-4"
      >
        <h2 className="text-lg sm:text-xl font-extrabold text-[#102B46]">
          Advantages of ODES
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-[#252E38]">
          {ADVANTAGES.map((adv) => (
            <li
              key={adv}
              className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED]"
            >
              <CheckCircle2
                className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{adv}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Result & Certification */}
      <section
        id="a4"
        className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-3 text-xs sm:text-sm text-[#252E38] leading-relaxed"
      >
        <h2 className="text-lg sm:text-xl font-extrabold text-[#102B46]">
          Result &amp; Certification
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Every month, ODES results are declared and published on the NIOS website (
            <a
              href="https://results.nios.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-700 underline underline-offset-2"
            >
              www.nios.ac.in
            </a>
            ) during the last week of each month for examinations conducted during the preceding
            month.
          </li>
          <li>
            The mark sheet and other documents are printed only for overall pass candidates by the
            M&amp;M Unit and sent to the concerned Regional Centre for dispatch to the candidate.
          </li>
          <li>
            Other candidates wanting a mark sheet can apply online through e-Service with the
            requisite fee paid online.
          </li>
          <li>
            For Mark Sheets and certification, candidates appearing from May till October are
            considered under the April Examination of that year, and candidates appearing from
            November till April are considered under the preceding October Examination.
          </li>
          <li>
            &ldquo;Re-Checking&rdquo; or &ldquo;Re-Evaluation&rdquo; as per NIOS examination
            norms is allowed in ODES; candidates may apply to the Director (Evaluation) on the
            prescribed proforma with requisite fees.
          </li>
        </ul>
      </section>

      {/* Summary Table */}
      <section
        id="a5"
        className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-xs"
      >
        <div className="px-5 py-3.5 bg-[#102B46] text-white border-b-2 border-[#E89B32]">
          <h2 className="text-sm sm:text-base font-bold">ODES Summary Schedule</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <tbody className="divide-y divide-[#E2E7ED]">
              {SUMMARY_ROWS.map((row) => (
                <tr key={row.label} className="hover:bg-[#F8FAFC]">
                  <th className="px-5 py-3.5 font-bold text-[#102B46] w-1/3 bg-[#F8FAFC]">
                    {row.label}
                  </th>
                  <td className="px-5 py-3.5 text-[#252E38]">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ODES Support Contact */}
      <div className="p-5 bg-[#102B46] text-white rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#E89B32]">
            Need Clarification on On-Demand Examination?
          </p>
          <p className="text-xs sm:text-sm text-white/90">
            Contact the Learner Support Centre (LSC) or ODES Cell for assistance.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold shrink-0">
          <a
            href="tel:18001809393"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#102B46] hover:bg-[#E89B32] transition-colors"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>1800 180 9393</span>
          </a>
          <a
            href="mailto:odes@nios.ac.in"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/30 text-white hover:bg-white/10 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>odes@nios.ac.in</span>
          </a>
        </div>
      </div>
    </InnerPageShell>
  );
}
