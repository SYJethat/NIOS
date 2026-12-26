import React from "react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";

export const ABOUT_SIDEBAR_LINKS = [
  { label: "About NIOS Overview", href: "/about" },
  { label: "Profile & History", href: "/about/profile" },
  { label: "Chairman's Message", href: "/about/chairman-message" },
  { label: "Objectives & Functions", href: "/about/vision-mission" },
  { label: "Leadership & Governance", href: "/about/leadership" },
  { label: "Departments & Units", href: "/about/departments" },
  { label: "Committees", href: "/about/committees" },
  { label: "List of Ex-Chairpersons", href: "/about/ex-chairpersons" },
  { label: "Staff List", href: "/about/staff-list" },
  { label: "About Publications", href: "/about/publication" },
  { label: "At a Glance", href: "/about/at-a-glance" },
  { label: "International Activities", href: "/about/international-activities" },
  { label: "Research & Development Cell", href: "/about/research-development" },
  { label: "NCOS", href: "/about/ncos" },
  { label: "Regional Centres", href: "/regional-centres" },
  { label: "Citizens' Charter", href: "/about/citizens-charter" },
  { label: "RTI Disclosures", href: "/rti" },
];

interface AboutPageShellProps {
  title: string;
  subtitle: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
  children: React.ReactNode;
}

export function AboutPageShell({
  title,
  subtitle,
  breadcrumbs,
  children,
}: AboutPageShellProps) {
  return (
    <InnerPageShell
      title={title}
      subtitle={subtitle}
      breadcrumbs={breadcrumbs}
      sidebarTitle="About NIOS"
      sidebarLinks={ABOUT_SIDEBAR_LINKS}
    >
      {children}
    </InnerPageShell>
  );
}
