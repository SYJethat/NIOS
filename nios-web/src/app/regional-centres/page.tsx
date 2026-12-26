import type { Metadata } from "next";
import { AboutPageShell } from "@/components/about/AboutPageShell";
import { RegionalCentresBrowser } from "@/components/regional/RegionalCentresBrowser";

export const metadata: Metadata = {
  title: "NIOS Regional Centres Directory",
  description:
    "Pan-India network of Regional Centres and Sub-Regional Centres coordinating Study Centres, learner support, admissions, and examinations.",
};

export default function RegionalCentresPage() {
  return (
    <AboutPageShell
      title="NIOS Regional Centres Directory"
      subtitle="Pan-India network of Regional Centres and Sub-Regional Centres coordinating Study Centres, learner support, admissions, and examinations."
      breadcrumbs={[
        { label: "About NIOS", href: "/about" },
        { label: "Regional Centres" },
      ]}
    >
      <RegionalCentresBrowser portalsHref="/official-portals" />
    </AboutPageShell>
  );
}
