import type { Metadata } from "next";
import { Building2, Clock, MapPin, Phone, Users } from "lucide-react";
import { ContactPageShell } from "@/components/contact/ContactPageShell";
import { CONTACT_SCRAPED_DATA } from "@/data/contact-pages";

export const metadata: Metadata = {
  title: "NIOS Headquarter (NOIDA)",
  description:
    "Official NIOS Headquarters contact numbers, public dealing timings, helpline extensions, and officers directory at Sector-62, NOIDA.",
};

export default function HeadquarterPage() {
  const helplines = CONTACT_SCRAPED_DATA.hqHelplines.slice(1);

  return (
    <ContactPageShell
      title="NIOS Headquarter (NOIDA)"
      subtitle="A-24/25, Institutional Area, Sector-62, NOIDA - 201309 (Uttar Pradesh) — Official Reception, Helplines, Public Dealing & Officers Directory."
      breadcrumbs={[
        { label: "Contact Us", href: "/contact" },
        { label: "Headquarter" },
      ]}
    >
      {/* Top HQ Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-[#102B46] text-white space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-[#E89B32]">
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>HQ Reception</span>
          </div>
          <a href="tel:01202217700" className="text-xl font-extrabold block hover:text-[#E89B32]">
            0120-2217700
          </a>
          <p className="text-[11px] text-white/80">Working Days (Mon – Fri)</p>
        </div>

        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[#102B46] space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-[#174F7A]">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>HQ Address</span>
          </div>
          <p className="text-xs font-bold leading-relaxed">
            A-24/25, Institutional Area, Sector-62, NOIDA - 201309, U.P.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[#102B46] space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-[#9A5B06]">
            <Clock className="w-4 h-4" aria-hidden="true" />
            <span>Public Dealing Hours</span>
          </div>
          <p className="text-xs font-bold leading-relaxed">
            Mon–Fri: 10:00 AM – 12:30 PM &amp; 2:00 PM – 4:30 PM
          </p>
          <p className="text-[11px] text-[#64748B]">Sat, Sun &amp; Holidays: Closed</p>
        </div>
      </div>

      {/* Dedicated Working-Hour Helplines */}
      <section className="p-6 bg-white border border-[#E2E7ED] border-l-4 border-l-[#174F7A] rounded-xl space-y-3">
        <h2 className="text-base sm:text-lg font-extrabold text-[#102B46] flex items-center gap-2">
          <Building2 className="w-4 h-4 text-[#174F7A]" aria-hidden="true" />
          <span>Dedicated Section Helplines (Working Hours)</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {helplines.map((line) => (
            <div
              key={line}
              className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED] text-xs sm:text-sm font-semibold text-[#102B46]"
            >
              {line}
            </div>
          ))}
        </div>
      </section>

      {/* Officers Directory Table */}
      <section className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-2xs">
        <div className="px-5 py-3.5 bg-[#102B46] text-white border-b-2 border-[#E89B32] flex items-center gap-2">
          <Users className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
          <h2 className="text-sm sm:text-base font-bold">
            NIOS Headquarter — Key Officers Directory
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E7ED] text-[11px] uppercase tracking-wider text-[#64748B]">
              <tr>
                <th className="px-5 py-3 font-bold">Name &amp; Designation</th>
                <th className="px-5 py-3 font-bold">Contact Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7ED]">
              {CONTACT_SCRAPED_DATA.hqOfficers.map((officer) => (
                <tr key={officer.name} className="hover:bg-blue-50/40 transition-colors">
                  <td className="px-5 py-3.5 font-bold text-[#102B46]">{officer.name}</td>
                  <td className="px-5 py-3.5 text-[#252E38]">{officer.contact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </ContactPageShell>
  );
}
