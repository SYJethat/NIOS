import React from "react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import type { SidebarLink } from "@/components/ui/SidebarNavigation";

export const CONTACT_SIDEBAR_LINKS: SidebarLink[] = [
  { label: "Contact Us Overview", href: "/contact" },
  { label: "Headquarter (NOIDA)", href: "/contact/headquarter" },
  { label: "Regional Offices", href: "/contact/regional-offices" },
  { label: "List of NIOS Official Portals", href: "/contact/official-portals" },
  { label: "Study Centres (AIs)", href: "/contact/study-centres" },
  { label: "Learner Support Centre", href: "/contact/learner-support" },
  { label: "Regional Centre Website", href: "/contact/regional-centres" },
  { label: "Ask Your Teacher", href: "/contact/ask-your-teacher" },
  { label: "Staff List", href: "/contact/staff-list" },
];

export function ContactPageShell({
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
      sidebarTitle="Contact Us"
      sidebarLinks={CONTACT_SIDEBAR_LINKS}
    >
      {children}
    </InnerPageShell>
  );
}
