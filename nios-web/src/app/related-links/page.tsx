import type { Metadata } from "next";
import { Building2, ExternalLink, Globe, GraduationCap } from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { MAIN_NAVIGATION } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Related Links | NIOS",
  description:
    "Official directory of Ministry of Education, National Boards, Open Learning institutions, Universities, and International Partners linked with NIOS.",
};

const LINK_DESCRIPTIONS: Record<string, string> = {
  "Ministry of Education (MOE)":
    "Apex ministry under the Government of India overseeing School Education, Literacy, and Higher Education.",
  "National Consortium for Open Schooling (NCOS)":
    "Collaborative platform for State Open Schools and ODL institutions across India.",
  "SWAYAM (Study Webs of Active–Learning for Young Aspiring Minds)":
    "Government of India MOOCs platform hosting NIOS Secondary, Senior Secondary & Vocational online courses.",
  "Indira Gandhi National Open University (IGNOU)":
    "National open university for higher education and distance learning.",
  "National Council of Educational Research and Training (NCERT)":
    "National apex body for curriculum framework, textbooks, and educational research.",
  "Central Board of Secondary Education (CBSE)":
    "National school education board under the Ministry of Education.",
  "Kendriya Vidyalaya Sangathan (KVS)":
    "Network of central government schools and NIOS On-Demand Examination centres.",
  "Navodaya Vidyalaya Samiti (NVS)":
    "Autonomous organisation managing Jawahar Navodaya Vidyalayas across India.",
  "Commonwealth of Learning (COL)":
    "Intergovernmental organisation promoting open learning and distance education across the Commonwealth.",
  "United Nations Educational, Scientific and Cultural Organization (UNESCO)":
    "Global UN agency partnering with NIOS on inclusive literacy and quality education.",
  "University of Delhi (DU)":
    "Central university recognising NIOS Senior Secondary certification for undergraduate admissions.",
  "Jawaharlal Nehru University (JNU)":
    "Central university in New Delhi recognising NIOS qualifications.",
  "Yashwantrao Chavan Maharashtra Open University (YCMOU)":
    "State open university partner in open and distance learning.",
};

export default function RelatedLinksPage() {
  const relatedNav = MAIN_NAVIGATION.find((item) => item.id === "related-links");
  const groups = relatedNav?.groups ?? [];

  return (
    <InnerPageShell
      title="Related Links"
      subtitle="Ministry of Education, National School Boards, Open Learning Platforms, Universities, and International Educational Partners."
      breadcrumbs={[{ label: "Related Links" }]}
    >
      <div className="space-y-8">
        {groups.map((group, idx) => {
          const GroupIcon = idx === 0 ? Building2 : GraduationCap;
          return (
            <section key={group.groupTitle} className="space-y-4">
              <div className="flex items-center gap-2.5 pb-2 border-b border-[#E2E7ED]">
                <GroupIcon className="w-5 h-5 text-[#174F7A]" aria-hidden="true" />
                <h2 className="text-lg font-extrabold text-[#102B46]">
                  {group.groupTitle}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.items.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-5 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-md transition-all flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="inline-flex items-center gap-2">
                          <Globe className="w-4 h-4 text-[#174F7A] shrink-0" />
                          <h3 className="text-sm font-bold text-[#102B46] group-hover:text-[#174F7A] transition-colors">
                            {item.label}
                          </h3>
                        </div>
                        <ExternalLink className="w-4 h-4 text-[#697586] group-hover:text-[#174F7A] shrink-0" />
                      </div>
                      {LINK_DESCRIPTIONS[item.label] && (
                        <p className="text-xs text-[#4A5568] leading-relaxed">
                          {LINK_DESCRIPTIONS[item.label]}
                        </p>
                      )}
                    </div>
                    <p className="text-[11px] font-medium text-[#174F7A] truncate">
                      {item.href}
                    </p>
                  </a>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </InnerPageShell>
  );
}
