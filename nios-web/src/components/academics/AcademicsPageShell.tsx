import React from "react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";

export const ACADEMICS_SIDEBAR_LINKS = [
  { label: "All Academic Programmes", href: "/programmes" },
  { label: "Prospectus", href: "/academics/prospectus" },
  { label: "Secondary (Class X)", href: "/academics/secondary" },
  { label: "Sr. Secondary (Class XII)", href: "/academics/senior-secondary" },
  { label: "Open Basic Education (OBE)", href: "/academics/obe" },
  { label: "Vocational Education", href: "/vocational" },
  { label: "D.El.Ed (Elementary Education)", href: "/academics/dled" },
  { label: "NIOS–DGT Scheme", href: "/academics/nios-dgt" },
  { label: "Online Study Materials", href: "/study-materials" },
  { label: "Digital Library & OER", href: "/digital-library" },
];

export function AcademicsPageShell({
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
      sidebarTitle="Academics"
      sidebarLinks={ACADEMICS_SIDEBAR_LINKS}
    >
      {children}
    </InnerPageShell>
  );
}
