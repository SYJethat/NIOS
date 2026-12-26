import React from "react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import type { SidebarLink } from "@/components/ui/SidebarNavigation";

export const LEARNER_SIDEBAR_LINKS: SidebarLink[] = [
  { label: "Learner Support Centre", href: "/learners" },
  { label: "Online Admission (Streams I–IV)", href: "/learners/admission" },
  { label: "Admission Procedure Videos", href: "/learners/admission-videos" },
  { label: "Examinations & Date Sheets", href: "/learners/examination" },
  { label: "On-Demand Examination (ODES)", href: "/learners/on-demand-examination" },
  { label: "Results & DigiLocker", href: "/learners/results" },
  { label: "Online Course Material", href: "/learners/study-materials" },
  { label: "Tutor Marked Assignments (TMA)", href: "/learners/tma" },
  { label: "e-Services & Student Info", href: "/learners/e-services" },
  { label: "Locate Study Centre", href: "/learners/study-centres" },
  { label: "Frequently Asked Questions", href: "/learners/faqs" },
];

export function LearnerPageShell({
  title,
  subtitle,
  breadcrumbs,
  children,
}: {
  title: string;
  subtitle: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
  children: React.ReactNode;
}) {
  return (
    <InnerPageShell
      title={title}
      subtitle={subtitle}
      breadcrumbs={breadcrumbs}
      sidebarTitle="Learners Corner"
      sidebarLinks={LEARNER_SIDEBAR_LINKS}
    >
      {children}
    </InnerPageShell>
  );
}
