import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { AboutPageShell } from "@/components/about/AboutPageShell";

export const metadata: Metadata = {
  title: "Profile & History",
  description:
    "Official institutional profile, history, statutory authority, NIOS Profile 2022 PDFs, ISO 9001:2015 certification, and operational network of NIOS.",
};

const MILESTONES = [
  {
    year: "1979",
    title: "CBSE Open School Pilot",
    desc: "Started as a flexible Open School project by the Central Board of Secondary Education (CBSE).",
  },
  {
    year: "Nov 1989",
    title: "National Open School (NOS)",
    desc: "Set up by the Ministry of Education (MoE), Govt. of India under National Policy on Education 1986.",
  },
  {
    year: "Oct 1990",
    title: "Gazette Authority Vested",
    desc: "Resolution No. F.5-24/90 Sch.3 (published 20 Oct 1990) vested authority to register, examine & certify.",
  },
  {
    year: "Jul 2002",
    title: "Renamed as NIOS",
    desc: "Amended nomenclature from National Open School (NOS) to National Institute of Open Schooling (NIOS).",
  },
];

const PROGRAMMES_LIST = [
  {
    title: "Open Basic Education (OBE) Programme",
    desc: "For 14+ years age group, adolescents & adults at A, B and C levels equivalent to Classes III, V and VIII, implemented with ~853 partnering agencies and Zila Saksharta Samities (ZSSs).",
    href: "/programmes#obe",
  },
  {
    title: "Secondary Education Course (Class X)",
    desc: "Offers 28 subjects across 8 mediums (Hindi, English, Urdu, Marathi, Telugu, Gujarati, Malayalam, Odia) with vocational combinations.",
    href: "/programmes#secondary",
  },
  {
    title: "Senior Secondary Education Course (Class XII)",
    desc: "Offers 28 subjects across 5 mediums (Hindi, English, Urdu, Bengali, Odia) and 20 vocational subjects in combination with academic subjects.",
    href: "/programmes#senior-secondary",
  },
  {
    title: "Vocational Education Courses / Programmes",
    desc: "Agriculture, Business & Commerce, Engineering & Technology, Health & Paramedical, Home Science & Hospitality, Teacher Training, Computer & IT, and General Services.",
    href: "/vocational",
  },
  {
    title: "Life Enrichment Programmes",
    desc: "Holistic, community-oriented, and entrepreneurship-focused learning opportunities paying special attention to first-generation and differently-abled learners.",
    href: "/programmes",
  },
];

export default function ProfilePage() {
  return (
    <AboutPageShell
      title="Institutional Profile & History"
      subtitle="Origin, statutory mandate, evolution, and Pan-India operational network of the National Institute of Open Schooling (NIOS)."
      breadcrumbs={[{ label: "About NIOS", href: "/about" }, { label: "Profile" }]}
    >
      {/* 4 Key Institutional Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-xl bg-[#102B46] text-white">
          <div className="flex items-center justify-between">
            <Calendar className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
            <span className="text-lg font-extrabold">1989</span>
          </div>
          <p className="text-xs font-bold mt-2">Established (Nov 1989)</p>
        </div>
        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <Landmark className="w-4 h-4 text-blue-700" aria-hidden="true" />
            <span className="text-lg font-extrabold">4.13M</span>
          </div>
          <p className="text-xs font-bold mt-2">5-Year Cumulative Enrolment</p>
        </div>
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <Award className="w-4 h-4 text-amber-700" aria-hidden="true" />
            <span className="text-lg font-extrabold">23</span>
          </div>
          <p className="text-xs font-bold mt-2">Regional Centres &amp; 7,400+ AIs</p>
        </div>
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            <span className="text-lg font-extrabold">ISO</span>
          </div>
          <p className="text-xs font-bold mt-2">9001:2015 Certified</p>
        </div>
      </div>

      {/* Official Profile PDFs & ISO 9001:2015 Certificate Downloads */}
      <section className="p-5 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#102B46]">
            Official Profile Publications &amp; Certification
          </h2>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "What is NIOS?", href: "#a1" },
              { label: "What does NIOS do?", href: "#a2" },
              { label: "How does NIOS Function?", href: "#a3" },
            ].map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="px-3 py-1 rounded-full bg-white border border-[#E2E7ED] text-[11px] font-bold text-[#174F7A] hover:bg-[#102B46] hover:text-white transition-colors"
              >
                {anchor.label}
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <a
            href="/documents/NIOS_Profile_2022_English.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 p-3.5 bg-white border border-[#E2E7ED] rounded-lg hover:border-[#174F7A] transition-colors"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <FileText className="w-5 h-5 text-rose-600 shrink-0" aria-hidden="true" />
              <span className="text-xs font-bold text-[#102B46]">
                NIOS Profile 2022 in English (47.8 MB PDF)
              </span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-[#64748B] shrink-0" aria-hidden="true" />
          </a>

          <a
            href="/documents/NIOS_Profile_2022_Hindi.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 p-3.5 bg-white border border-[#E2E7ED] rounded-lg hover:border-[#174F7A] transition-colors"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <FileText className="w-5 h-5 text-[#174F7A] shrink-0" aria-hidden="true" />
              <span className="text-xs font-bold text-[#102B46]">
                NIOS Profile 2022 in Hindi (8.8 MB PDF)
              </span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-[#64748B] shrink-0" aria-hidden="true" />
          </a>

          <a
            href="/images/about/ISO9001-2015.jpeg"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 p-3 bg-white border border-[#E2E7ED] rounded-lg hover:border-[#174F7A] transition-colors"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <span className="relative h-9 w-12 rounded overflow-hidden border border-[#E2E7ED] shrink-0">
                <Image
                  src="/images/about/ISO9001-2015.jpeg"
                  alt="NIOS ISO 9001:2015 Certificate"
                  fill
                  className="object-cover"
                />
              </span>
              <span className="text-xs font-bold text-[#102B46]">
                NIOS ISO 9001:2015 Certification
              </span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-[#64748B] shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* What is NIOS? */}
      <section
        id="a1"
        className="p-6 bg-white border border-[#E2E7ED] border-l-4 border-l-[#174F7A] rounded-xl space-y-3 text-xs sm:text-sm text-[#252E38] leading-relaxed"
      >
        <h2 className="text-lg sm:text-xl font-extrabold text-[#102B46]">What is NIOS?</h2>
        <p className="text-justify">
          NIOS is &ldquo;Open School&rdquo; to cater to the needs of a heterogeneous group of
          learners up to pre-degree level. It was started as a project with in-built flexibilities
          by the Central Board of Secondary Education (CBSE) in 1979. In 1986, the National Policy
          on Education suggested strengthening of Open School System for extending open learning
          facilities in a phased manner at secondary level all over the country as an independent
          system with its own curriculum and examination leading to certification.
        </p>
        <p className="text-justify">
          Consequently, the Ministry of Education (MOE), Government of India set up the National
          Open School (NOS) in November 1989. The pilot project of CBSE on Open School was
          amalgamated with NOS. Through a Resolution (No. F.5-24/90 Sch.3 dated 14 September 1990
          published in the{" "}
          <a
            href="https://www.nios.ac.in/departmentsunits/administration/government-circular-for-nios.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 underline underline-offset-2"
          >
            Gazette of India on 20 October 1990
          </a>
          ), the National Open School (NOS) was vested with the authority to register, examine
          and certify students registered with it up to pre-degree level courses. In July 2002, the
          Ministry of Education (MOE) amended the nomenclature from National Open School (NOS) to
          the National Institute of Open Schooling (NIOS) with a mission to contribute:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          {[
            "To universalisation of education",
            "To greater equity and justice in society",
            "To the evolution of a learning society",
          ].map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED] text-xs font-semibold text-[#102B46]"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Historical Evolution Timeline */}
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-extrabold text-[#102B46]">
          Institutional Milestones
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {MILESTONES.map((m) => (
            <div
              key={m.year}
              className="p-4 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl space-y-1.5"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#102B46] text-[#E89B32] text-xs font-extrabold">
                {m.year}
              </span>
              <h3 className="text-sm font-bold text-[#102B46] pt-1">{m.title}</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What Does NIOS Do? */}
      <section id="a2" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#102B46]">
            What Does NIOS Do?
          </h2>
          <Link
            href="/programmes"
            className="text-xs font-bold text-[#174F7A] hover:text-[#102B46] inline-flex items-center gap-1"
          >
            <span>All Programmes</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {PROGRAMMES_LIST.map((prog) => (
            <Link
              key={prog.title}
              href={prog.href}
              className="group p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-sm transition-all flex items-start gap-3"
            >
              <CheckCircle2
                className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-sm font-bold text-[#102B46] group-hover:text-[#174F7A]">
                  {prog.title}
                </h3>
                <p className="text-xs text-[#64748B] mt-1 leading-relaxed">{prog.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-3 text-xs sm:text-sm text-[#252E38] leading-relaxed text-justify">
          <p>
            At the Secondary and Senior Secondary levels, NIOS provides flexibility in the choice
            of subjects/courses, pace of learning, and transfer of credits from CBSE, State Boards
            of School Education, and State Open Schools. A learner is extended up to{" "}
            <strong>nine chances</strong> to appear in public examinations spread over{" "}
            <strong>five years</strong>, with learning through printed self-instructional
            material, audio/video programmes, Personal Contact Programmes (PCP), Tutor Marked
            Assignments (TMA), and the half-yearly magazine <em>&ldquo;Open Learning&rdquo;</em>.
          </p>
          <p>
            Within the overall provisions of NCF-2005, NIOS has also brought out the framework
            document{" "}
            <em>
              &ldquo;Vocational Education and Training: A Framework on Curriculum Imperatives with a
              Focus on Knowledge Acquisition and Skills Development&rdquo;
            </em>{" "}
            and pays special attention to first-generation learners, physically, mentally, and
            visually challenged learners, and candidates from disadvantaged sections of society.
          </p>
        </div>
      </section>

      {/* How Does NIOS Function? */}
      <section
        id="a3"
        className="p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-4"
      >
        <h2 className="text-lg sm:text-xl font-extrabold text-[#102B46]">
          How Does NIOS Function?
        </h2>
        <p className="text-xs sm:text-sm text-[#252E38] leading-relaxed text-justify">
          NIOS operates through a network of five Departments, 23 Regional Centres, two Sub-Regional
          Centres, two NIOS Cells, and more than 7,400 Study Centres (AIs/AVIs) spread all over
          the country and abroad. NIOS is the largest Open Schooling system in the world with a
          cumulative enrolment of <strong>4.13 million</strong> (during the last 5 years).
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link
            href="/about/departments"
            className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] transition-colors flex items-center gap-3"
          >
            <BookOpen className="w-5 h-5 text-[#174F7A] shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-extrabold text-[#102B46]">5 HQ Departments</p>
              <p className="text-[11px] text-[#64748B]">Sector-62, NOIDA</p>
            </div>
          </Link>
          <Link
            href="/regional-centres"
            className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] transition-colors flex items-center gap-3"
          >
            <Globe className="w-5 h-5 text-[#174F7A] shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-extrabold text-[#102B46]">23 Regional Centres</p>
              <p className="text-[11px] text-[#64748B]">+ 2 Sub-RCs &amp; 2 Cells</p>
            </div>
          </Link>
          <Link
            href="/study-centres"
            className="p-4 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] transition-colors flex items-center gap-3"
          >
            <Building2 className="w-5 h-5 text-[#174F7A] shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-extrabold text-[#102B46]">7,400+ Study Centres</p>
              <p className="text-[11px] text-[#64748B]">AIs, AVIs &amp; 853 OBE AAs</p>
            </div>
          </Link>
        </div>

        <div className="pt-1 flex flex-wrap gap-3">
          <Link
            href="/about/vision-mission"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors"
          >
            <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Vision &amp; Mission</span>
          </Link>
          <Link
            href="/about/chairman-message"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E7ED] bg-white text-xs font-bold text-[#102B46] hover:border-[#174F7A] transition-colors"
          >
            <span>Read Chairman&apos;s Message</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </AboutPageShell>
  );
}
