import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ExternalLink } from "lucide-react";
import { LearnerPageShell } from "@/components/learners/LearnerPageShell";
import { StudyMaterialsBrowser } from "@/components/academics/StudyMaterialsBrowser";

export const metadata: Metadata = {
  title: "Online Course Material | Learners Corner",
  description:
    "Free downloadable Self-Learning Materials (SLMs) for Open Basic Education, Secondary, Senior Secondary, Vocational, and D.El.Ed. courses.",
};

export default function LearnersStudyMaterialsPage() {
  return (
    <LearnerPageShell
      title="Online Course Material"
      subtitle="Free downloadable Self-Learning Materials (SLMs) for Open Basic Education, Secondary, Senior Secondary, Vocational, and D.El.Ed. courses."
      breadcrumbs={[
        { label: "Learners Corner", href: "/learners" },
        { label: "Online Course Material" },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/study-materials/secondary-courses"
          className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] transition-colors flex flex-col justify-between gap-3"
        >
          <div className="space-y-1.5">
            <BookOpen className="w-4 h-4 text-[#174F7A]" />
            <h2 className="text-base font-extrabold text-[#102B46]">
              Secondary Courses (Class X)
            </h2>
            <p className="text-xs text-[#4A5568]">
              All 33 subjects, Curricula 2020, Regional Mediums &amp; TMA.
            </p>
          </div>
          <span className="text-xs font-bold text-[#174F7A]">Browse 33 Subjects →</span>
        </Link>

        <a
          href="https://www.nios.ac.in/online-course-material/sr-secondary-courses.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] transition-colors flex flex-col justify-between gap-3"
        >
          <div className="space-y-1.5">
            <BookOpen className="w-4 h-4 text-[#174F7A]" />
            <h2 className="text-base font-extrabold text-[#102B46]">
              Senior Secondary (Class XII)
            </h2>
            <p className="text-xs text-[#4A5568]">
              Physics, Chemistry, Biology, Maths, Accountancy, Political Science &amp; more.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#174F7A]">
            <span>Official Repository</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </span>
        </a>

        <a
          href="https://www.nios.ac.in/online-course-material.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] transition-colors flex flex-col justify-between gap-3"
        >
          <div className="space-y-1.5">
            <BookOpen className="w-4 h-4 text-[#174F7A]" />
            <h2 className="text-base font-extrabold text-[#102B46]">
              Vocational, OBE &amp; D.El.Ed.
            </h2>
            <p className="text-xs text-[#4A5568]">
              Skill manuals, भारतीय ज्ञान परंपरा, OBE Levels A/B/C &amp; D.El.Ed. archives.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#174F7A]">
            <span>Official Repository</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </span>
        </a>
      </div>

      <StudyMaterialsBrowser />
    </LearnerPageShell>
  );
}
