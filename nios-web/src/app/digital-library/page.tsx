import type { Metadata } from "next";
import { BookOpen, ExternalLink, Globe, Radio, Video } from "lucide-react";
import { AcademicsPageShell } from "@/components/academics/AcademicsPageShell";

export const metadata: Metadata = {
  title: "Digital Library & OER | NIOS",
  description:
    "NIOS Digital Library, Open Educational Resources (OER), SWAYAM MOOCs, Virtual Open School, Mukta Vidya Vani, and Indian Journal of Open Schooling.",
};

const DIGITAL_PLATFORMS = [
  {
    title: "NIOS Digital Library Repository",
    url: "https://digitallibrary.nios.ac.in/",
    desc: "Central institutional repository of digitized course books, journals, and historical publications.",
    icon: BookOpen,
  },
  {
    title: "NIOS Open Educational Resources (OER)",
    url: "http://oer.nios.ac.in/",
    desc: "Free, openly licensed educational modules, multimedia assets, and vocational learning resources.",
    icon: Globe,
  },
  {
    title: "NIOS Virtual Open School (VOS)",
    url: "https://virtual.nios.ac.in/",
    desc: "Interactive online classes, live faculty interaction, and digital academic mentoring.",
    icon: Video,
  },
  {
    title: "SWAYAM National MOOCs",
    url: "https://swayam.gov.in/",
    desc: "School-level Massive Open Online Courses offered by NIOS on the Ministry of Education SWAYAM platform.",
    icon: Globe,
  },
  {
    title: "Mukta Vidya Vani & Radio Vahini",
    url: "https://www.youtube.com/c/NIOSMuktaVidyaVaniRadioVahini",
    desc: "24×7 educational audio-visual web streaming and live academic interaction broadcasts.",
    icon: Radio,
  },
  {
    title: "Indian Journal of Open Schooling (IJOS)",
    url: "https://ijos.nios.ac.in/",
    desc: "Peer-reviewed scholarly journal on open schooling, distance education, and educational technology.",
    icon: BookOpen,
  },
];

export default function DigitalLibraryPage() {
  return (
    <AcademicsPageShell
      title="NIOS Digital Library & Open Educational Resources"
      subtitle="Open access digital textbooks, multimedia lectures, Indian Sign Language (ISL) content, and institutional repositories."
      breadcrumbs={[
        { label: "Academics", href: "/programmes" },
        { label: "Digital Library & OER" },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DIGITAL_PLATFORMS.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-base font-bold text-[#102B46] group-hover:text-[#174F7A] transition-colors">
                  <Icon className="w-4 h-4 text-[#174F7A] shrink-0" />
                  <h2>{item.title}</h2>
                </div>
                <p className="text-xs text-[#4A5568] leading-relaxed">{item.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A]">
                Launch Portal <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </a>
          );
        })}
      </div>
    </AcademicsPageShell>
  );
}
