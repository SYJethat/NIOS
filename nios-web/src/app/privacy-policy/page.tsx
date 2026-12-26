import type { Metadata } from "next";
import { InnerPageShell } from "@/components/ui/InnerPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Website Privacy Policy of the National Institute of Open Schooling (NIOS).",
};

export default function PrivacyPolicyPage() {
  return (
    <InnerPageShell
      title="Privacy Policy"
      subtitle="Standard Government of India website privacy statement for the NIOS portal."
      breadcrumbs={[{ label: "Privacy Policy" }]}
    >
      <div className="space-y-4 text-sm sm:text-base text-[#252E38] leading-relaxed">
        <p>
          As a general rule, this website does not collect Personal Information about you when you
          visit the site. You can generally visit the site without revealing Personal Information,
          unless you choose to provide such information on official learner portals (such as SDMIS
          for admission or examination registration).
        </p>
        <p>
          Any personal information collected on authorized NIOS portals is used strictly for
          academic administration, examination processing, and learner support services in
          accordance with Government of India data protection guidelines.
        </p>
      </div>
    </InnerPageShell>
  );
}
