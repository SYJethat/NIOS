import type { Metadata } from "next";
import { ContactPageShell } from "@/components/contact/ContactPageShell";
import { RegionalCentresBrowser } from "@/components/regional/RegionalCentresBrowser";

export const metadata: Metadata = {
  title: "Regional Centre Website & Directory | NIOS",
  description:
    "Dedicated websites and contact directory for all NIOS Regional Centres and Sub-Centres across India.",
};

export default function ContactRegionalCentresPage() {
  return (
    <ContactPageShell
      title="Regional Centre Websites & Directory"
      subtitle="Pan-India network of Regional Centres and Sub-Regional Centres with official portals, Regional Directors, addresses, and contact emails."
      breadcrumbs={[
        { label: "Contact Us", href: "/contact" },
        { label: "Regional Centre Website" },
      ]}
    >
      <RegionalCentresBrowser portalsHref="/contact/official-portals" />
    </ContactPageShell>
  );
}
