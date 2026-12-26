import type { Metadata } from "next";
import { BookOpen, ExternalLink, FileText, GraduationCap, Tv } from "lucide-react";
import { AcademicsPageShell } from "@/components/academics/AcademicsPageShell";
import { ACADEMICS_SCRAPED_DATA } from "@/data/academics-pages";
import { getAcademicContent } from "@/lib/academic-content";

export const metadata: Metadata = {
  title: "D.El.Ed (Diploma in Elementary Education) | NIOS",
  description:
    "NIOS Diploma in Elementary Education (D.El.Ed) programme for in-service untrained teachers working in primary and upper primary schools.",
};

export default async function DledPage() {
  const dledData = await getAcademicContent("dled", ACADEMICS_SCRAPED_DATA.dled);

  return (
    <AcademicsPageShell
      title="D.El.Ed (Diploma in Elementary Education)"
      subtitle="Specifically designed teacher training programme for in-service untrained teachers working in primary and upper primary schools across India."
      breadcrumbs={[
        { label: "Academics", href: "/programmes" },
        { label: "D.El.Ed" },
      ]}
    >
      {/* Overview Card */}
      <section className="p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#174F7A]">
          <GraduationCap className="w-4 h-4" />
          <span>Diploma in Elementary Education</span>
        </div>
        {dledData.paragraphs.map((p, idx) => (
          <p
            key={idx}
            className="text-sm text-[#334155] leading-relaxed text-justify"
          >
            {p}
          </p>
        ))}
      </section>

      {/* D.El.Ed Official Resources */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <a
          href="https://www.nios.ac.in/dled/dledstudy.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="group p-5 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-md transition-all space-y-2"
        >
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#102B46] group-hover:text-[#174F7A]">
              <BookOpen className="w-4 h-4 text-[#174F7A]" />
              <span>D.El.Ed. Study Material</span>
            </div>
            <ExternalLink className="w-4 h-4 text-[#697586] group-hover:text-[#174F7A]" />
          </div>
          <p className="text-xs text-[#4A5568]">
            Course 501–510 self-learning materials in English, Hindi &amp; regional languages.
          </p>
        </a>

        <a
          href="https://www.nios.ac.in/dled/dledmed.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="group p-5 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-md transition-all space-y-2"
        >
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#102B46] group-hover:text-[#174F7A]">
              <FileText className="w-4 h-4 text-[#174F7A]" />
              <span>D.El.Ed. Mediums &amp; Practical Manual</span>
            </div>
            <ExternalLink className="w-4 h-4 text-[#697586] group-hover:text-[#174F7A]" />
          </div>
          <p className="text-xs text-[#4A5568]">
            Access Practical Manual (522 KB) and regional medium course availability.
          </p>
        </a>

        <a
          href="https://www.nios.ac.in/dled.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="group p-5 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-md transition-all space-y-2"
        >
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#102B46] group-hover:text-[#174F7A]">
              <Tv className="w-4 h-4 text-[#174F7A]" />
              <span>NIOS D.El.Ed LIVE &amp; Official Portal</span>
            </div>
            <ExternalLink className="w-4 h-4 text-[#697586] group-hover:text-[#174F7A]" />
          </div>
          <p className="text-xs text-[#4A5568]">
            View SWAYAM Prabha live sessions and official D.El.Ed notifications on nios.ac.in.
          </p>
        </a>
      </div>
    </AcademicsPageShell>
  );
}
