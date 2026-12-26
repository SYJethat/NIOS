import type { Metadata } from "next";
import { ContactPageShell } from "@/components/contact/ContactPageShell";
import { RegionalCentresBrowser } from "@/components/regional/RegionalCentresBrowser";

export const metadata: Metadata = {
  title: "Regional Offices | NIOS",
  description:
    "Official directory of NIOS Regional Offices and Sub-Regional Centres across India with Regional Directors, addresses, telephone, fax, and email IDs.",
};

export default function ContactRegionalOfficesPage() {
  return (
    <ContactPageShell
      title="NIOS Regional Offices"
      subtitle="Pan-India network of Regional Centres and Sub-Regional Centres coordinating Study Centres, learner support, admissions, and examinations."
      breadcrumbs={[
        { label: "Contact Us", href: "/contact" },
        { label: "Regional Offices" },
      ]}
    >
      <RegionalCentresBrowser portalsHref="/contact/official-portals" />
    </ContactPageShell>
  );
}
