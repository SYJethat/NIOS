import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Clock,
  Globe,
  GraduationCap,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { ContactPageShell } from "@/components/contact/ContactPageShell";
import { HeadquartersMap } from "@/components/contact/HeadquartersMap";
import { LearnerQueryForm } from "@/components/contact/LearnerQueryForm";
import { CONTACT_SCRAPED_DATA } from "@/data/contact-pages";
import { FOOTER_DATA } from "@/data/footer";
import { REGIONAL_CENTRES } from "@/data/regional-centres";

export const metadata: Metadata = {
  title: "Contact Us | NIOS",
  description:
    "Contact NIOS Headquarters in NOIDA, Toll-Free Learner Support Helpline 1800 180 9393, Subject Teachers, and Regional Centres across India.",
};

const CONTACT_DIRECTORY = [
  {
    title: "NIOS Headquarters",
    description:
      "A-24/25, Institutional Area, Sector-62, NOIDA — Switchboard 0120-2217700, Senior Officers & Public Dealing Hours.",
    href: "/contact/headquarter",
    icon: Building2,
  },
  {
    title: "Learner Support Centre (LSC)",
    description:
      "Multi-Mode Response Centre — Toll-Free 1800 180 9393 & lsc@nios.ac.in for admissions, TMA, results & study materials.",
    href: "/contact/learner-support",
    icon: Headphones,
  },
  {
    title: "Ask Your Teacher",
    description:
      "Direct subject-wise academic faculty email directory for 25 Secondary & Senior Secondary subjects.",
    href: "/contact/ask-your-teacher",
    icon: GraduationCap,
  },
  {
    title: "Regional Centres Directory",
    description: `Pan-India network of ${REGIONAL_CENTRES.length} Regional Centres & Sub-Centres with Regional Directors, addresses & emails.`,
    href: "/contact/regional-offices",
    icon: MapPin,
  },
  {
    title: "List of NIOS Official Portals",
    description:
      "Verified directory of official NIOS web portals, Regional Centre subdomains, mobile apps & social handles.",
    href: "/contact/official-portals",
    icon: Globe,
  },
  {
    title: "Study Centres (AI / AVI / OBE)",
    description:
      "Locate Accredited Institutions, Vocational Institutions & Open Basic Education centres.",
    href: "/contact/study-centres",
    icon: Users,
  },
  {
    title: "NIOS Staff List",
    description:
      "Searchable directory of 247 NIOS officers & Academic/Vocational faculty profiles.",
    href: "/contact/staff-list",
    icon: Users,
  },
];

export default function ContactPage() {
  const dedicatedHelplines = CONTACT_SCRAPED_DATA.hqHelplines.slice(1, 5);

  return (
    <ContactPageShell
      title="Contact NIOS"
      subtitle="One can contact NIOS Headquarters or its Regional Centres through various mediums by calling the concerned department or official, or by sending an email."
      breadcrumbs={[{ label: "Contact Us" }]}
    >
      {/* Primary Contact Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-2">
          <div className="inline-flex items-center gap-2 text-[#174F7A] font-bold text-xs uppercase tracking-wider">
            <MapPin className="w-4 h-4" />
            <span>Headquarters Address</span>
          </div>
          <p className="text-sm text-[#102B46] font-semibold leading-relaxed">
            {FOOTER_DATA.headquarters.address}
          </p>
          <p className="text-xs text-[#697586]">
            EPABX / Switchboard: <strong className="text-[#102B46]">0120-2217700</strong>
          </p>
        </div>

        <div className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-2">
          <div className="inline-flex items-center gap-2 text-[#174F7A] font-bold text-xs uppercase tracking-wider">
            <Phone className="w-4 h-4" />
            <span>Toll-Free Helpline</span>
          </div>
          <a
            href="tel:18001809393"
            className="block text-2xl font-extrabold text-[#102B46] hover:text-[#174F7A] transition-colors"
          >
            {FOOTER_DATA.headquarters.tollFree}
          </a>
          <p className="text-xs text-[#697586]">
            Learner Support Centre (LSC) — All information at one call
          </p>
        </div>

        <div className="p-5 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-2">
          <div className="inline-flex items-center gap-2 text-[#174F7A] font-bold text-xs uppercase tracking-wider">
            <Mail className="w-4 h-4" />
            <span>Official Support Email</span>
          </div>
          <a
            href={`mailto:${FOOTER_DATA.headquarters.email}`}
            className="block text-xl font-extrabold text-[#102B46] hover:text-[#174F7A] transition-colors"
          >
            {FOOTER_DATA.headquarters.email}
          </a>
          <p className="text-xs text-[#697586]">
            Include your Enrolment Number &amp; Regional Centre code
          </p>
        </div>
      </div>

      <HeadquartersMap />

      {/* Contact Directory Cards */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-[#102B46]">
          Contact Channels &amp; Directories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CONTACT_DIRECTORY.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group p-5 bg-white border border-[#E2E7ED] rounded-xl hover:border-[#174F7A] hover:shadow-md transition-all flex items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-[#102B46] font-bold text-sm group-hover:text-[#174F7A] transition-colors">
                    <Icon className="w-4 h-4 text-[#174F7A]" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-[#4A5568] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#174F7A] shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Public Dealing & Dedicated Helplines */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-[#102B46] font-bold text-sm">
            <Clock className="w-4 h-4 text-[#174F7A]" />
            <h2>HQ Public Dealing Hours</h2>
          </div>
          <div className="divide-y divide-[#F1F5F9] text-xs">
            <div className="py-2 flex items-center justify-between gap-2">
              <span className="font-semibold text-[#102B46]">Monday to Friday</span>
              <span className="text-[#4A5568]">10:00 AM – 12:30 PM &amp; 2:00 PM – 4:30 PM</span>
            </div>
            <div className="py-2 flex items-center justify-between gap-2">
              <span className="font-semibold text-[#102B46]">Saturday, Sunday &amp; Holidays</span>
              <span className="text-[#697586]">No Public Dealing</span>
            </div>
          </div>
        </section>

        <section className="p-5 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-[#102B46] font-bold text-sm">
            <Phone className="w-4 h-4 text-[#174F7A]" />
            <h2>Dedicated Service Helplines</h2>
          </div>
          <ul className="space-y-1.5 text-xs text-[#4A5568]">
            {dedicatedHelplines.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <span className="text-[#174F7A] font-bold">•</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* <LearnerQueryForm
        defaultCategory="Grievance"
        heading="Contact NIOS / Learner Grievance Form"
        subtitle="Submit your inquiry, feedback, or support request directly to the NIOS Support Desk."
      /> */}
    </ContactPageShell>
  );
}
