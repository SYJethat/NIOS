import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Map } from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";

export const metadata: Metadata = {
  title: "Sitemap | NIOS",
  description:
    "Complete hierarchical sitemap of the National Institute of Open Schooling (NIOS) portal — About, Departments, Programmes, Learners Corner, Notifications, Media, and Contact Us.",
};

interface SitemapLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

interface SitemapGroup {
  title: string;
  items: SitemapLinkItem[];
}

const SITEMAP_GROUPS: SitemapGroup[] = [
  {
    title: "About Us",
    items: [
      { label: "About NIOS Overview", href: "/about" },
      { label: "Profile", href: "/about/profile" },
      { label: "Chairperson's Message", href: "/about/chairman-message" },
      { label: "Objectives & Functions", href: "/about/vision-mission" },
      { label: "Vision & Mission", href: "/about/vision-mission" },
      { label: "Committees", href: "/about/committees" },
      { label: "List of Ex-Chairpersons", href: "/about/ex-chairpersons" },
      { label: "Staff List", href: "/about/staff-list" },
      { label: "Publication", href: "/about/publication" },
      { label: "At a Glance", href: "/about/at-a-glance" },
      { label: "International Activities", href: "/about/international-activities" },
      { label: "Research & Development Cell", href: "/about/research-development" },
      { label: "NCOS", href: "/about/ncos" },
      { label: "COMOSA", href: "https://www.nios.ac.in/about-us/comosa.aspx", external: true },
      { label: "Citizens' Charter", href: "/about/citizens-charter" },
      { label: "Regional Centre Website", href: "/regional-centres" },
    ],
  },
  {
    title: "Departments / Units",
    items: [
      { label: "All Departments & Units", href: "/about/departments" },
      { label: "Academic Department", href: "/academics/secondary" },
      { label: "Vocational Education", href: "/vocational" },
      { label: "Student Support Services", href: "/learners" },
      { label: "Administration", href: "/about/departments" },
      { label: "Evaluation Department", href: "/examination" },
      { label: "Media Unit / Telecast", href: "/media" },
      { label: "Computer Unit", href: "/about/departments" },
      { label: "Minority Cell", href: "/about/departments" },
      { label: "Material Production, Dispatch & Distribution", href: "/about/departments" },
    ],
  },
  {
    title: "Programmes & Academics",
    items: [
      { label: "All Academic Programmes", href: "/programmes" },
      { label: "Prospectus", href: "/academics/prospectus" },
      { label: "Secondary (Class X)", href: "/academics/secondary" },
      { label: "Sr. Secondary (Class XII)", href: "/academics/senior-secondary" },
      { label: "Open Basic Education (OBE)", href: "/academics/obe" },
      { label: "Vocational Education", href: "/vocational" },
      { label: "D.El.Ed (Dip. in Elementary Education)", href: "/academics/dled" },
      { label: "NIOS–DGT Scheme", href: "/academics/nios-dgt" },
    ],
  },
  {
    title: "Learners Corner & Results",
    items: [
      { label: "Learner Support Centre", href: "/learners" },
      { label: "Online Admission (Streams I–IV)", href: "/learners/admission" },
      { label: "Admission Procedure & Videos", href: "/learners/admission-videos" },
      { label: "SDMIS Admission Portal", href: "https://sdmis.nios.ac.in/", external: true },
      { label: "Study Material", href: "/learners/study-materials" },
      { label: "Secondary Textbooks (33 Subjects)", href: "/study-materials/secondary-courses" },
      { label: "Tutor Marked Assignment (TMA)", href: "/learners/tma" },
      { label: "e-Services & Student Information", href: "/learners/e-services" },
      { label: "Results Overview", href: "/learners/results" },
      { label: "Secondary & Senior Secondary Results", href: "https://results.nios.ac.in/", external: true },
      { label: "D.El.Ed. Archive", href: "https://projects.nios.ac.in/", external: true },
      { label: "Vocational Exam Results", href: "https://voc.nios.ac.in/", external: true },
      { label: "On-Demand Examination (ODES)", href: "/learners/on-demand-examination" },
    ],
  },
  {
    title: "Notifications & Publications",
    items: [
      { label: "Notifications, Orders & Office Orders", href: "/notifications" },
      { label: "Circulars & Office Orders", href: "/circulars" },
      { label: "Important Notice about Fake Websites", href: "/fake-website" },
      { label: "Tender Notices", href: "/tenders" },
      { label: "Vacancy & Recruitment", href: "/recruitment" },
      { label: "Publications & Document Library", href: "/publications" },
      { label: "Digital Library & OER", href: "/digital-library" },
    ],
  },
  {
    title: "Contact Us",
    items: [
      { label: "Contact Us Overview", href: "/contact" },
      { label: "Headquarter (NOIDA)", href: "/contact/headquarter" },
      { label: "Regional Offices", href: "/contact/regional-offices" },
      { label: "Regional Centre Website", href: "/contact/regional-centres" },
      { label: "Study Centres (AIs)", href: "/contact/study-centres" },
      { label: "Learner Support Centre", href: "/contact/learner-support" },
      { label: "Ask Your Teacher", href: "/contact/ask-your-teacher" },
      { label: "Staff List", href: "/contact/staff-list" },
      { label: "List of NIOS Official Portals", href: "/contact/official-portals" },
    ],
  },
  {
    title: "Media Gallery",
    items: [
      { label: "Media Hub Overview", href: "/media" },
      { label: "Image (Photo) Gallery — 60 Albums", href: "/gallery" },
      { label: "Video Gallery — 104 Videos", href: "/media/video-gallery" },
      { label: "Audio Gallery — 30 Tracks", href: "/media/audio-gallery" },
      { label: "Admission Procedure Videos", href: "/media/admission-videos" },
    ],
  },
  {
    title: "Information About & Important Links",
    items: [
      { label: "R.T.I. Disclosures", href: "/rti" },
      { label: "Download Section", href: "/info/download-section" },
      { label: "Court Decisions", href: "/info/court-decisions" },
      { label: "Academic Facilitator", href: "/info/academic-facilitator" },
      { label: "Conferences & Workshop", href: "/info/conferences-workshop" },
      { label: "Statistical Report", href: "/info/statistical-report" },
      { label: "Reports & Analytics Dashboards", href: "/reports" },
      { label: "Cancellation & Refund Policy", href: "/info/cancellation-refund-policy" },
      { label: "Articles / Papers & Research Projects", href: "/info/articles-papers" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Felicitations / Awards", href: "/felicitations-awards" },
      { label: "Meeting and Events", href: "/meeting-events" },
      { label: "Related Links", href: "/related-links" },
      { label: "F.A.Q.", href: "/faqs" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Help", href: "/info/help" },
      { label: "Accessibility Statement", href: "/accessibility" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <InnerPageShell
      title="Portal Sitemap"
      subtitle="Complete directory of all sections, institutional pages, learner services, media galleries, notifications, and official NIOS portals."
      breadcrumbs={[{ label: "Sitemap" }]}
    >
      <div className="p-4 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex items-center justify-between gap-3 text-xs">
        <span className="inline-flex items-center gap-2 font-bold text-[#102B46]">
          <Map className="w-4 h-4 text-[#174F7A]" />
          <span>8 Major Portal Sections • Complete Internal &amp; Official Portal Directory</span>
        </span>
        <a
          href="https://www.nios.ac.in/sitemap.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-bold text-[#174F7A] hover:underline shrink-0"
        >
          <span>Official NIOS Sitemap</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SITEMAP_GROUPS.map((group) => (
          <section
            key={group.title}
            className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-3"
          >
            <h2 className="text-base font-extrabold text-[#102B46] pb-2 border-b border-[#E2E7ED]">
              {group.title}
            </h2>
            <ul className="space-y-1.5">
              {group.items.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174F7A] hover:underline py-0.5"
                    >
                      <span>{item.label}</span>
                      <ExternalLink className="w-3 h-3 opacity-70" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#102B46] hover:text-[#174F7A] hover:underline py-0.5"
                    >
                      <ArrowRight className="w-3 h-3 text-[#E89B32] shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </InnerPageShell>
  );
}
