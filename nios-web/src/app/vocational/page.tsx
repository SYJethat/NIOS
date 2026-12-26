import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { AcademicsPageShell } from "@/components/academics/AcademicsPageShell";
import { DocumentCard } from "@/components/ui/DocumentCard";
import { DOCUMENTS } from "@/data/documents";

export const metadata: Metadata = {
  title: "Vocational Education",
  description: "NSQF-aligned Vocational Education, skill development, and Accredited Vocational Institutions (AVI) at NIOS.",
};

const VOCATIONAL_SECTORS = [
  { sector: "Computer & Information Technology", examples: "Certificate in Data Entry Operations (632), Desktop Publishing (613), Web Designing" },
  { sector: "Health & Paramedical", examples: "Diploma in Naturopathy & Yogic Sciences (DNYS), Community Health, Homeopathic Dispensing" },
  { sector: "Agriculture & Allied", examples: "Vermicomposting (621), Beekeeping, Poultry Farming, Rural Technology" },
  { sector: "Home Science & Hospitality", examples: "Indian Embroidery (628), Bakery & Confectionery, Early Childhood Care & Education (ECCE)" },
  { sector: "Engineering & Technology", examples: "Electrical Technician (601/602), Refrigeration & Air Conditioning, Plumbing" },
  { sector: "Arts, Music & Humanities", examples: "Hindustani Music (609), Carnatic Music (625), Indian Sign Language" },
];

export default function VocationalPage() {
  const vocDocs = DOCUMENTS.filter((d) => d.category === "Vocational");
  return (
    <AcademicsPageShell
      title="Vocational Education & Training"
      subtitle="Skill-based and livelihood-oriented programmes aligned with the National Skills Qualifications Framework (NSQF)."
      breadcrumbs={[
        { label: "Academics", href: "/programmes" },
        { label: "Vocational Education" },
      ]}
    >
      <div className="p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#102B46]">Official Vocational Portal</h2>
          <p className="text-sm text-[#697586] mt-1">
            Access vocational admission, AVI accreditation, and practical examination schedules.
          </p>
        </div>
        <a
          href="https://voc.nios.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] shrink-0"
        >
          <span>Open voc.nios.ac.in</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#102B46]">Key Vocational Sectors</h2>
        <div className="overflow-x-auto border border-[#E2E7ED] rounded-md">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-[#102B46] text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Sector</th>
                <th className="px-4 py-3 font-semibold">Representative Courses</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7ED] bg-white">
              {VOCATIONAL_SECTORS.map((s) => (
                <tr key={s.sector}>
                  <td className="px-4 py-3 font-semibold text-[#102B46]">{s.sector}</td>
                  <td className="px-4 py-3 text-[#697586]">{s.examples}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#102B46]">Vocational Documents & Norms</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {vocDocs.map((d) => (
            <DocumentCard key={d.id} doc={d} />
          ))}
        </div>
      </section>
    </AcademicsPageShell>
  );
}
