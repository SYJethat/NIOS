import type { Metadata } from "next";
import { LearnerPageShell } from "@/components/learners/LearnerPageShell";
import { LearnerSupportContent } from "@/components/learners/LearnerSupportContent";

export const metadata: Metadata = {
  title: "Learner Support Centre (LSC) | NIOS",
  description:
    "NIOS Multi-Mode Learner Support Centre (LSC) — Toll-Free Helpline 1800 180 9393, operating hours, communication channels, and lsc@nios.ac.in.",
};

export default function LearnerSupportPage() {
  return (
    <LearnerPageShell
      title="Learner Support Centre (LSC)"
      subtitle="Multi-Mode Response Centre established at NIOS Headquarters, NOIDA (functioning since February 2009) — All information at one call."
      breadcrumbs={[
        { label: "Learners Corner", href: "/learner-support" },
        { label: "Learner Support Centre" },
      ]}
    >
      <LearnerSupportContent />
    </LearnerPageShell>
  );
}
