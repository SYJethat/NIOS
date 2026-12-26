import React from "react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import type { SidebarLink } from "@/components/ui/SidebarNavigation";

export const MEDIA_SIDEBAR_LINKS: SidebarLink[] = [
  { label: "Media Hub Overview", href: "/media" },
  { label: "Image (Photo) Gallery", href: "/gallery" },
  { label: "Video Gallery", href: "/media/video-gallery" },
  { label: "Audio Gallery", href: "/media/audio-gallery" },
  { label: "Admission Procedure Videos", href: "/media/admission-videos" },
];

export function MediaPageShell({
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
      sidebarTitle="Media Gallery"
      sidebarLinks={MEDIA_SIDEBAR_LINKS}
    >
      {children}
    </InnerPageShell>
  );
}
