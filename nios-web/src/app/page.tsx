import React, { Suspense } from "react";
import { connection } from "next/server";
import { HeroSlider } from "@/components/ui/HeroSlider";
import { MandateLeadershipSection, type DignitaryItem } from "@/components/home/MandateLeadershipSection";
import { QuickAccessSection } from "@/components/home/QuickAccessSection";
import { AnnouncementSection } from "@/components/home/AnnouncementSection";
import { InformationHubSection } from "@/components/home/InformationHubSection";
import { OfficialPortalsStripSection } from "@/components/home/OfficialPortalsStripSection";
import { CoreServicesPlatformsSection } from "@/components/home/CoreServicesPlatformsSection";
import { VideoCoverflowSection } from "@/components/home/VideoCoverflowSection";
import { WhatsNewCalendarSection } from "@/components/home/WhatsNewCalendarSection";
import { TrendingSocialSection } from "@/components/home/TrendingSocialSection";
import { PartnerLogosSection } from "@/components/home/PartnerLogosSection";
import { fetchFromBackend } from "@/lib/backend";
import { HERO_SLIDES, QUICK_ACCESS_ITEMS, type HeroSlide, type QuickAccessItem } from "@/data/homepage";
import { NOTIFICATIONS, type NotificationItem } from "@/data/notifications";

interface DbHeroSlide {
  id: string;
  badge: string;
  title: string;
  title_hi?: string;
  subtitle?: string;
  image_url: string;
  image_alt?: string;
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label?: string;
  secondary_cta_href?: string;
}

interface DbQuickAccess {
  id: string;
  title: string;
  title_hi?: string;
  description?: string;
  href: string;
  icon?: string;
  icon_name?: string;
  accent?: string;
  is_external?: number | boolean;
}

interface DbLeadership {
  id: string;
  role: string;
  name: string;
  image_url: string;
  href: string;
}

async function DynamicHomeContent() {
  await connection();
  const [homepageData, notifData] = await Promise.all([
    fetchFromBackend<{
      hero_slides?: DbHeroSlide[];
      quick_access_items?: DbQuickAccess[];
      leadership_dignitaries?: DbLeadership[];
    }>("/api/homepage", {}),
    fetchFromBackend<{ items?: NotificationItem[] }>("/api/notifications?limit=20", {}),
  ]);

  const slides: HeroSlide[] =
    homepageData.hero_slides && homepageData.hero_slides.length > 0
      ? homepageData.hero_slides.map((s) => ({
          id: s.id,
          badge: s.badge,
          title: s.title,
          titleHi: s.title_hi || "",
          subtitle: s.subtitle || "",
          image: s.image_url,
          imageAlt: s.image_alt || s.title,
          primaryCta: {
            label: s.primary_cta_label || "Learn More",
            href: s.primary_cta_href || "/notifications",
          },
          secondaryCta: {
            label: s.secondary_cta_label || "Notifications",
            href: s.secondary_cta_href || "/notifications",
          },
        }))
      : HERO_SLIDES;

  const quickAccess: QuickAccessItem[] =
    homepageData.quick_access_items && homepageData.quick_access_items.length > 0
      ? homepageData.quick_access_items.map((q) => ({
          id: q.id,
          title: q.title,
          titleHi: q.title_hi || "",
          description: q.description || "",
          href: q.href,
          icon: q.icon || q.icon_name || "GraduationCap",
          accent: (q.accent as QuickAccessItem["accent"]) || "blue",
          external: Boolean(q.is_external),
        }))
      : QUICK_ACCESS_ITEMS;

  const notifications =
    notifData.items && notifData.items.length > 0 ? notifData.items : NOTIFICATIONS;

  const dignitaries: DignitaryItem[] | undefined =
    homepageData.leadership_dignitaries && homepageData.leadership_dignitaries.length > 0
      ? homepageData.leadership_dignitaries.map((d) => ({
          id: d.id,
          role: d.role,
          name: d.name,
          image: d.image_url,
          href: d.href,
        }))
      : undefined;

  return (
    <>
      <HeroSlider slides={slides} />
      <MandateLeadershipSection dignitaries={dignitaries} />
      <QuickAccessSection items={quickAccess} />
      <AnnouncementSection notifications={notifications} />
    </>
  );
}

export default function HomePage() {
  return (
    <div>
      <Suspense
        fallback={
          <>
            <HeroSlider />
            <MandateLeadershipSection />
            <QuickAccessSection />
            <AnnouncementSection />
          </>
        }
      >
        <DynamicHomeContent />
      </Suspense>
      <InformationHubSection />
      <OfficialPortalsStripSection />
      <CoreServicesPlatformsSection />
      <Suspense fallback={null}>
        <WhatsNewCalendarSection />
      </Suspense>
      <VideoCoverflowSection />
      <TrendingSocialSection />
      <PartnerLogosSection />
    </div>
  );
}
