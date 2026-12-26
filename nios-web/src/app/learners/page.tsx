import type { Metadata } from "next";
import { LearnerPageShell } from "@/components/learners/LearnerPageShell";
import { LearnerSupportContent } from "@/components/learners/LearnerSupportContent";

export const metadata: Metadata = {
  title: "Learners Corner — Learner Support Centre | NIOS",
  description:
    "NIOS Multi-Mode Learner Support Centre (LSC) — Toll-Free Helpline 1800 180 9393, operating hours, communication channels, and lsc@nios.ac.in.",
};

export default function LearnersCornerPage() {
  return (
    <LearnerPageShell
      title="Learner Support Centre (LSC)"
      subtitle="Multi-Mode Response Centre established at NIOS Headquarters, NOIDA (functioning since February 2009) — All information at one call."
      breadcrumbs={[
        { label: "Learners Corner", href: "/learners" },
        { label: "Learner Support Centre" },
      ]}
    >
      <LearnerSupportContent studyCentresHref="/learners/study-centres" />
    </LearnerPageShell>
  );
}
