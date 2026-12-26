import type { Metadata } from "next";
import { InnerPageShell } from "@/components/ui/InnerPageShell";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms of use and disclaimer for the official NIOS web portal.",
};

export default function TermsPage() {
  return (
    <InnerPageShell
      title="Terms & Conditions"
      subtitle="Terms governing access and use of official National Institute of Open Schooling (NIOS) digital resources."
      breadcrumbs={[{ label: "Terms & Conditions" }]}
    >
      <div className="space-y-4 text-sm sm:text-base text-[#252E38] leading-relaxed">
        <p>
          This website is designed, developed, and maintained for the National Institute of Open
          Schooling (NIOS), Ministry of Education, Government of India. Though all efforts have
          been made to ensure the accuracy and currency of the content on this website, the same
          should not be construed as a statement of law or used for any legal purposes.
        </p>
        <p>
          Links to other websites and official subdomains that have been included on this portal
          are provided for public convenience only.
        </p>
      </div>
    </InnerPageShell>
  );
}
