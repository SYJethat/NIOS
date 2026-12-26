import type { Metadata } from "next";
import { CheckCircle2, Compass, ShieldCheck, Target } from "lucide-react";
import { AboutPageShell } from "@/components/about/AboutPageShell";

export const metadata: Metadata = {
  title: "Vision, Mission & Quality Policy",
  description: "Vision, Mission, Quality Policy, and Objectives of NIOS.",
};

const OBJECTIVES = [
  "Provide professional advice to the Government of India and States regarding proper development of Open and Distance Learning at school level.",
  "Develop need-based Academic and Vocational Education programmes for livelihood and lifelong learning.",
  "Attain excellence in developing quality courseware, multimedia resources, and ODL delivery systems.",
  "Accreditation of institutions for effective learner support, Personal Contact Programmes (PCP), and practical training.",
  "Conduct transparent, flexible Public Examinations and On-Demand Examinations (ODE).",
];

const FUNCTIONS_AND_DUTIES = [
  "To take steps for developing strategy plans for promoting and up scaling the Open Schooling programme in India;",
  "To provide technical and financial support to State Governments in India for setting up and up scaling of State Open Schools (SOSs);",
  "To develop needed action plan for making education equitable and inclusive for the marginalized and disadvantaged groups like girl/women, minorities, differently-abled (physically and mentally challenged) etc.;",
  "To offer a wide spectrum of courses of study in general, vocational and continuing education and life enrichment courses up to pre-degree level;",
  "To develop need based Curricula and Self Learning Materials for (I) Open Basic Education (OBE), (II) Secondary and Senior Secondary Education, and (III) Vocational Education and Training (VET) Programmes with focus on skill development;",
  "To develop multi-media and multi-channel delivery modes for effective transaction of courseware to support courses and programmes;",
  "To provide effective student support services for facilitating learners by establishing study centres in agencies, organizations and institutions in India and abroad;",
  "To conduct examinations and issue certificates to successful learners;",
  "To partner with National Literacy Mission under the Equivalency Programme for providing education/certification to neo-literates;",
  "To promote quality of learning in ODL through Monitoring, Supervision and Evaluation, maintaining equivalence of standards with the formal education system, while retaining its own distinct character;",
  "To undertake research, innovation and development activities in the area of Open Schooling and disseminate the findings to all stakeholders;",
  "To establish a database on Open Schooling;",
  "To act as Resource Organization and Capacity Building Centre in open schooling at national as well as international level;",
  "To collaborate with national and international organizations for promotion of Open Schooling;",
  "To partner with Government schemes and programmes at school sector for achieving the national goals and objectives;",
  "To provide professional/technical consultation in field of ODL to institutions/organizations/agencies in India and abroad.",
];

export default function VisionMissionPage() {
  return (
    <AboutPageShell
      title="Vision, Mission, Objectives & Functions"
      subtitle="Guiding principles, quality policy, and official Functions & Duties of the National Institute of Open Schooling."
      breadcrumbs={[
        { label: "About NIOS", href: "/about" },
        { label: "Vision, Mission & Functions" },
      ]}
    >
      <div className="space-y-6">
        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-6 bg-[#102B46] text-white rounded-xl border-l-4 border-[#E89B32] shadow-sm space-y-2.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#E89B32] flex items-center gap-2">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Vision</span>
            </h2>
            <p className="text-base sm:text-lg font-semibold leading-relaxed">
              &ldquo;Sustainable inclusive learning with universal and flexible access to quality
              school education and skill development.&rdquo;
            </p>
          </div>

          <div className="p-6 bg-blue-50/70 border border-blue-200 border-l-4 border-l-[#174F7A] rounded-xl space-y-2.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#174F7A] flex items-center gap-2">
              <Target className="w-4 h-4" aria-hidden="true" />
              <span>Mission</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#252E38] leading-relaxed text-justify">
              To provide relevant, continuing, and holistic education up to pre-degree level
              through Open and Distance Learning System; contributing to the Universalisation of
              School Education and catering to the educational needs of prioritized target groups
              for equity and social justice.
            </p>
          </div>
        </div>

        {/* Quality Policy */}
        <div className="p-5 sm:p-6 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-emerald-800 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Quality Policy (ISO 9001:2015)</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#252E38] leading-relaxed text-justify">
            NIOS is committed to continual improvement in its curriculum design, self-learning
            materials, learner support services, and transparent examination processes to ensure
            high-quality, learner-centric open schooling accessible to all sections of society.
          </p>
        </div>

        {/* Core Objectives */}
        <div className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-4">
          <h2 className="text-lg font-extrabold text-[#102B46]">
            Core Institutional Objectives
          </h2>
          <ul className="space-y-3 text-xs sm:text-sm text-[#252E38]">
            {OBJECTIVES.map((obj) => (
              <li
                key={obj}
                className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED]"
              >
                <CheckCircle2
                  className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Official Functions & Duties (16 Statutory Functions) */}
        <div className="p-6 bg-white border border-[#E2E7ED] border-l-4 border-l-[#174F7A] rounded-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-[#102B46]">
              Functions &amp; Duties
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#102B46] text-[#E89B32] text-xs font-extrabold">
              {FUNCTIONS_AND_DUTIES.length} Official Mandates
            </span>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-[#252E38]">
            {FUNCTIONS_AND_DUTIES.map((fn, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED]"
              >
                <span className="h-6 w-6 rounded-full bg-[#102B46] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{fn}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </AboutPageShell>
  );
}
