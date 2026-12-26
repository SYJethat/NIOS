import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Users } from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";

export const metadata: Metadata = {
  title: "Meeting & Events",
  description:
    "Official statutory meetings, national conferences, workshops, and institutional events at NIOS.",
};

const EVENTS = [
  {
    title: "NIOS Academic & Institutional Consultation Conference",
    category: "National Seminar",
    venue: "NIOS Headquarters, Sector-62, NOIDA",
    desc: "Curriculum alignment, NEP 2020 implementation, and multilingual Self-Learning Material (SLM) review.",
  },
  {
    title: "Regional Directors & Study Centre Coordinators Annual Meet",
    category: "Governance & Network",
    venue: "Pan-India Regional Centres",
    desc: "Review of Stream I–IV learner support, e-Accreditation standards, and examination administration.",
  },
  {
    title: "Vocational Skill Demonstration & AVI Orientation Workshop",
    category: "Vocational Education",
    venue: "NIOS HQ & Accredited Vocational Institutions",
    desc: "Hands-on training and NSQF-aligned skill assessment orientation for AVI coordinators.",
  },
  {
    title: "Statutory General Body & Executive Board Meetings",
    category: "Statutory Governance",
    venue: "Ministry of Education / NIOS HQ",
    desc: "Periodic policy reviews, academic approvals, and institutional governance resolutions.",
  },
];

export default function MeetingEventsPage() {
  return (
    <InnerPageShell
      title="Meeting & Events"
      subtitle="National seminars, statutory board meetings, coordinator workshops, and institutional events across NIOS."
      breadcrumbs={[{ label: "Meeting & Events" }]}
      customSidebar={<InformationAboutSidebar />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {EVENTS.map((ev) => (
          <article
            key={ev.title}
            className="p-5 bg-white border border-[#E2E7ED] border-l-4 border-l-[#E89B32] rounded-xl shadow-2xs space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-[#9A5B06] border border-amber-200 text-[11px] font-bold">
                {ev.category}
              </span>
              <CalendarDays className="w-4 h-4 text-[#174F7A]" aria-hidden="true" />
            </div>
            <h2 className="text-sm sm:text-base font-extrabold text-[#102B46]">
              {ev.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#252E38] leading-relaxed">
              {ev.desc}
            </p>
            <p className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5 pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#E89B32] shrink-0" aria-hidden="true" />
              <span>{ev.venue}</span>
            </p>
          </article>
        ))}
      </div>

      <div className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Users className="w-5 h-5 text-[#174F7A] shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-[#102B46]">
              Explore Event Photos &amp; Broadcasts
            </p>
            <p className="text-xs text-[#64748B]">
              View conference photographs, workshops, and telecast recordings in the NIOS Gallery.
            </p>
          </div>
        </div>
        <Link
          href="/gallery"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors shrink-0 self-start sm:self-center"
        >
          <span>Open Photo &amp; Video Gallery</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </InnerPageShell>
  );
}
