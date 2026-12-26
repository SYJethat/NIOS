import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ExternalLink, FileText, Globe, Video } from "lucide-react";
import { AcademicsPageShell } from "@/components/academics/AcademicsPageShell";

export const metadata: Metadata = {
  title: "Secondary Courses (Class X) — Online Course Material | NIOS",
  description:
    "Complete list of 33 NIOS Secondary Course (Class X) subjects, Curricula 2020, Regional Mediums, TMA, Sample Question Papers, and NIOS LIVE Video playlists.",
};

interface SecondarySubjectRow {
  sno: number;
  name: string;
  slug?: string;
  officialUrl?: string;
}

const SECONDARY_SUBJECTS: SecondarySubjectRow[] = [
  { sno: 1, name: "Hindi (201)", slug: "secondary-courses-hindi-201-syllabus", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/hindi-(201)-syllabus.aspx" },
  { sno: 2, name: "English (202)", slug: "secondary-courses-english-202-syllabus", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/english-(202)-syllabus.aspx" },
  { sno: 3, name: "Social Science (213)", slug: "secondary-courses-social-science-213-syllabus", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/Social-Science-(213)-Syllabus.aspx" },
  { sno: 4, name: "Indian Culture and Heritage (223)" },
  { sno: 5, name: "Painting (225)", slug: "secondary-courses-painting-225-syllabus", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/painting-(225)-syllabus.aspx" },
  { sno: 6, name: "Data Entry Operations (229)", slug: "secondary-courses-data-entry-operations-229-syllabus", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/data-entry-operations-(229)-syllabus.aspx" },
  { sno: 7, name: "Home Science (216)", slug: "secondary-courses-home-science-216-syllabus", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/home-science-(216)-syllabus.aspx" },
  { sno: 8, name: "Mathematics (211)", slug: "secondary-courses-mathematics-211-syllabus", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/Mathematics-(211)-Syllabus.aspx" },
  { sno: 9, name: "Science and Technology (212)", slug: "secondary-courses-science-and-technology-212-syllabus", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/Science-and-Technology-(212)-Syllabus.aspx" },
  { sno: 10, name: "Economics (214)", slug: "secondary-courses-economics-214-syllabus", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/economics-(214)-syllabus.aspx" },
  { sno: 11, name: "Business Studies (215)", slug: "secondary-courses-business-studies-215-syllabus", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/business-studies-(215)-syllabus.aspx" },
  { sno: 12, name: "Psychology (222)", slug: "secondary-courses-psychology-222-syllabus", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/psychology-(222)-syllabus.aspx" },
  { sno: 13, name: "Accountancy (224)", slug: "secondary-courses-accountancy-224", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/accountancy-224.aspx" },
  { sno: 14, name: "Sanskrit (209)", slug: "secondary-courses-sanskrit-209-syllabus", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/Sanskrit-(209)-Syllabus.aspx" },
  { sno: 15, name: "Urdu (206)", slug: "secondary-courses-urdu-206", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/urdu-(206).aspx" },
  { sno: 16, name: "Arabic (235)", slug: "secondary-courses-arabic-235-syllabus", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/Arabic-(235)-Syllabus.aspx" },
  { sno: 17, name: "Sindhi (238)", slug: "secondary-courses-sindhi-238", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/sindhi-(238).aspx" },
  { sno: 18, name: "Hindustani Music (242)", slug: "secondary-courses-hindustani-music", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/hindustani-music.aspx" },
  { sno: 19, name: "Carnatic Music (243)", slug: "secondary-courses-carnatic-music", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/carnatic-music.aspx" },
  { sno: 20, name: "Persian (236)", slug: "secondary-courses-persian-236", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/persian-(236).aspx" },
  { sno: 21, name: "Veda Adhyayan (245)", slug: "secondary-courses-veda-adhyayan-245", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/veda-adhyayan-(245).aspx" },
  { sno: 22, name: "Sanskrit Vyakarana (246)", slug: "secondary-courses-sanskrit-vyakarana-246", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/sanskrit-vyakarana-(246).aspx" },
  { sno: 23, name: "Bharatiya Darshan (247)", slug: "secondary-courses-bharatiya-darshan-247", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/bharatiya-darshan-(247).aspx" },
  { sno: 24, name: "Sanskrit Sahitya (248)", slug: "secondary-courses-sanskrit-sahitya-248", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/sanskrit-sahitya-(248).aspx" },
  { sno: 25, name: "Entrepreneurship (249)", slug: "secondary-courses-entrepreneurship-249", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/entrepreneurship-(249).aspx" },
  { sno: 26, name: "Folk Art (244)", slug: "secondary-courses-folk-art", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/folk-art.aspx" },
  { sno: 27, name: "Indian Sign Language (230)", slug: "secondary-courses-indian-sign-language-230", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/indian-sign-language-(230).aspx" },
  { sno: 28, name: "Natyakala (285)", slug: "secondary-courses-natyakala-285", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/natyakala-(285).aspx" },
  { sno: 29, name: "Logistics & Supply Chain Management (258)", slug: "secondary-courses-lscm-258", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/lscm-(258).aspx" },
  { sno: 30, name: "Warehouse Principles & Inventory Management (259)", slug: "secondary-courses-warehouse-principles-inventory-management-259", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/warehouse-principles-inventory-management-(259).aspx" },
  { sno: 31, name: "Bhoti Language (234)", slug: "secondary-courses-bhoti-language-234", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/bhoti-language-(234).aspx" },
  { sno: 32, name: "Bodh Darshan (241)", slug: "secondary-courses-bodh-darshan-241", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/bodh-darshan-(241).aspx" },
  { sno: 33, name: "Physical Education (273)", slug: "secondary-courses-physical-education-273", officialUrl: "https://www.nios.ac.in/online-course-material/secondary-courses/physical-education-(273).aspx" },
];

const REGIONAL_MEDIUMS = [
  { label: "Telugu Medium", href: "/study-materials/secondary-courses-telugu-medium" },
  { label: "Odia Medium", href: "https://rcbhubaneswar.nios.ac.in/secondary-courses-odia-medium.html", external: true },
  { label: "Gujarati Medium", href: "/study-materials/secondary-courses-gujrati-medium-secondary" },
  { label: "Tamil Medium", href: "/study-materials/secondary-courses-tamil-medium" },
  { label: "Punjabi Medium", href: "/study-materials/secondary-courses-punjabi-medium" },
  { label: "Malayalam Medium", href: "/study-materials/secondary-courses-malayalam-medium" },
  { label: "Marathi Medium", href: "/study-materials/secondary-courses-marathi-medium" },
  { label: "Assamese Medium", href: "/study-materials/secondary-courses-assamese-medium" },
  { label: "Kannada Medium", href: "/study-materials/secondary-courses-kannada-medium" },
  { label: "Urdu Medium", href: "/study-materials/secondary-courses-secondary-urdu-medium" },
];

export default function SecondaryCoursesPage() {
  return (
    <AcademicsPageShell
      title="Secondary Courses (Class X) — Online Course Material"
      subtitle="Syllabus of Secondary Courses, Curricula 2020, subject-wise Self-Learning Materials (33 subjects), Regional Mediums, and NIOS LIVE Video playlists."
      breadcrumbs={[
        { label: "Academics", href: "/programmes" },
        { label: "Study Materials", href: "/study-materials" },
        { label: "Secondary Courses" },
      ]}
    >
      {/* Curricula & Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <a
          href="https://www.nios.ac.in/media/documents/seccurriculum2020.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] transition-colors space-y-1.5"
        >
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A]">
            <FileText className="w-4 h-4" />
            <span>PDF (72.80 MB)</span>
          </div>
          <p className="text-xs font-extrabold text-[#102B46]">
            CURRICULA 2020 of Secondary Course →
          </p>
        </a>

        <a
          href="https://www.nios.ac.in/student-information-section/syllabus-sample-question-paper(secondary).aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] transition-colors space-y-1.5"
        >
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A]">
            <BookOpen className="w-4 h-4" />
            <span>Exam Prep</span>
          </div>
          <p className="text-xs font-extrabold text-[#102B46]">
            Syllabus Bifurcation, Sample Papers &amp; Marking Scheme →
          </p>
        </a>

        <a
          href="https://www.youtube.com/playlist?list=PLcmCiVjGnp8LldFPEzQacMEyQl0KXpjRs"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] transition-colors space-y-1.5"
        >
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A]">
            <Video className="w-4 h-4" />
            <span>YouTube Playlist</span>
          </div>
          <p className="text-xs font-extrabold text-[#102B46]">
            NIOS LIVE Video Lectures →
          </p>
        </a>
      </div>

      {/* 33 Secondary Subjects Table */}
      <section className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 bg-[#102B46] text-white flex items-center justify-between">
          <h2 className="text-sm font-extrabold">
            Secondary Course Subjects &amp; Study Materials (33 Subjects)
          </h2>
          <a
            href="https://www.nios.ac.in/online-course-material/secondary-courses.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#E89B32] hover:underline"
          >
            <span>Official NIOS Page</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E7ED] text-[11px] uppercase tracking-wider text-[#64748B]">
                <th className="py-3 px-4 w-16">S.No</th>
                <th className="py-3 px-4">Subject &amp; Code</th>
                <th className="py-3 px-4">Internal Course Page</th>
                <th className="py-3 px-4">Official NIOS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {SECONDARY_SUBJECTS.map((subj) => (
                <tr key={subj.sno} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="py-2.5 px-4 font-bold text-[#64748B]">{subj.sno}.</td>
                  <td className="py-2.5 px-4 font-bold text-[#102B46]">{subj.name}</td>
                  <td className="py-2.5 px-4">
                    {subj.slug ? (
                      <Link
                        href={`/study-materials/${subj.slug}`}
                        className="font-semibold text-[#174F7A] hover:underline"
                      >
                        View Chapters &amp; Syllabus →
                      </Link>
                    ) : (
                      <span className="text-[#94A3B8]">—</span>
                    )}
                  </td>
                  <td className="py-2.5 px-4">
                    {subj.officialUrl ? (
                      <a
                        href={subj.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#174F7A] hover:underline"
                      >
                        <span>PDFs</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[#94A3B8]">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Regional Mediums */}
      <section className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="flex items-center gap-2 text-[#102B46] font-bold text-sm">
          <Globe className="w-4 h-4 text-[#174F7A]" />
          <h2>Regional Mediums (Secondary Course)</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {REGIONAL_MEDIUMS.map((m) =>
            m.external ? (
              <a
                key={m.label}
                href={m.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED] hover:border-[#174F7A] text-xs font-bold text-[#174F7A]"
              >
                <span>{m.label}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ) : (
              <Link
                key={m.label}
                href={m.href}
                className="px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED] hover:border-[#174F7A] text-xs font-bold text-[#102B46]"
              >
                {m.label} →
              </Link>
            )
          )}
        </div>
        <div className="pt-2 flex flex-wrap gap-3 text-xs font-semibold">
          <Link href="/study-materials/secondary-courses-bgp" className="text-[#174F7A] hover:underline">
            भारतीय ज्ञान परंपरा (245–248) →
          </Link>
          <a
            href="https://www.nios.ac.in/media/documents/Worksheet_Senior_Secondary/Instructions_for_Worksheet-ed.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#174F7A] hover:underline"
          >
            General Instructions for Worksheet (PDF)
          </a>
        </div>
      </section>

      {/* Group A & B Certification Rules */}
      <section className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-2.5 text-xs text-[#334155] leading-relaxed">
        <h2 className="text-sm font-extrabold text-[#102B46]">
          Subject Grouping &amp; Certification Rules (Class X Equivalent)
        </h2>
        <p>
          <strong>Group A (Languages):</strong> English, Hindi, Urdu, Bengali, Telugu, Gujarati,
          Kannada, Punjabi, Nepali, Assamese, Marathi, Sanskrit, Malayalam, Odia, Arabic, Persian
          and Tamil.
        </p>
        <p>
          <strong>Group B (Academic Subjects):</strong> Mathematics, Science and Technology, Social
          Science, Economics, Business Studies, Home Science, Data Entry Operations, Psychology,
          Indian Culture and Heritage, Accountancy, and Painting.
        </p>
        <p className="font-semibold text-[#102B46]">
          For Certification, a minimum of five subjects including at least one language or at most
          two languages are compulsory. This course is equivalent to the Xth Standard.
        </p>
      </section>

      {/* Related Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Tutor Marked Assignments (TMA)", href: "https://www.nios.ac.in/student-information-section/tutor-mark-assignment-status.aspx", external: true },
          { label: "Previous Exam Question Papers", href: "https://www.nios.ac.in/student-information-section/question-paper-of-previous-year-examination-academic.aspx", external: true },
          { label: "Syllabus & Sample Papers (Secondary)", href: "https://www.nios.ac.in/student-information-section/syllabus-sample-question-paper(secondary).aspx", external: true },
          { label: "Online Admission (SDMIS)", href: "https://sdmis.nios.ac.in/", external: true },
        ].map((r) => (
          <a
            key={r.label}
            href={r.href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] text-xs font-bold text-[#174F7A] flex items-center justify-between gap-2"
          >
            <span>{r.label}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        ))}
      </div>
    </AcademicsPageShell>
  );
}
