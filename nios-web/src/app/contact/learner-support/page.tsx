import type { Metadata } from "next";
import { ContactPageShell } from "@/components/contact/ContactPageShell";
import { LearnerSupportContent } from "@/components/learners/LearnerSupportContent";

export const metadata: Metadata = {
  title: "Learner Support Centre (LSC) | Contact Us",
  description:
    "NIOS Multi-Mode Learner Support Centre (LSC) — Toll-Free Helpline 1800 180 9393, operating hours, communication channels, and lsc@nios.ac.in.",
};

export default function ContactLearnerSupportPage() {
  return (
    <ContactPageShell
      title="Learner Support Centre (LSC)"
      subtitle="Multi-Mode Response Centre established at NIOS Headquarters, NOIDA (functioning since February 2009) — All information at one call."
      breadcrumbs={[
        { label: "Contact Us", href: "/contact" },
        { label: "Learner Support Centre" },
      ]}
    >
      <LearnerSupportContent studyCentresHref="/contact/study-centres" />
    </ContactPageShell>
  );
}
