"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";

interface SlideItem {
  src: string;
  badge: string;
  title: string;
  subtitle: string;
  href: string;
}

const SLIDES_BY_SECTION: Record<string, SlideItem[]> = {
  about: [
    {
      src: "/images/gallery/gallery-1.jpg",
      badge: "Established Nov 1989",
      title: "Largest Open Schooling System",
      subtitle: "Autonomous Institution under Ministry of Education, GoI",
      href: "/about/profile",
    },
    {
      src: "/images/gallery/gallery-4.jpg",
      badge: "Vision & Mission",
      title: "Inclusive & Flexible Learning",
      subtitle: "Departments, Regional Centres & Study Centres",
      href: "/about/vision-mission",
    },
  ],
  admission: [
    {
      src: "/images/banners/obe-banner.jpg",
      badge: "Online Admission",
      title: "Streams I, II, III & IV",
      subtitle: "100% Online Registration via SDMIS Portal",
      href: "/admission",
    },
    {
      src: "/images/banners/isl-banner.jpg",
      badge: "Inclusive Education",
      title: "Open Basic, Secondary & Sr. Sec.",
      subtitle: "Flexible learning up to pre-degree level",
      href: "/programmes",
    },
  ],
  "regional-centres": [
    {
      src: "/images/gallery/gallery-5.jpg",
      badge: "Pan-India Network",
      title: "20+ Regional Centres",
      subtitle: "Coordinating Study Centres across India",
      href: "/regional-centres",
    },
    {
      src: "/images/gallery/gallery-1.jpg",
      badge: "Accredited Institutions",
      title: "Locate Study Centres (AI / AVI)",
      subtitle: "Personal Contact Programmes & Practical Training",
      href: "/study-centres",
    },
  ],
  notifications: [
    {
      src: "/images/banners/yoga-banner.jpg",
      badge: "Official Gazette",
      title: "Notifications, Circulars & Orders",
      subtitle: "Academic, examination & equivalence updates",
      href: "/notifications",
    },
    {
      src: "/images/gallery/gallery-4.jpg",
      badge: "Tenders & Recruitment",
      title: "NITs, Vacancies & Advisories",
      subtitle: "Latest official releases from NIOS HQ",
      href: "/tenders",
    },
  ],
  publications: [
    {
      src: "/images/banners/dnys-banner.jpg",
      badge: "Document Library",
      title: "Prospectuses & Study Materials",
      subtitle: "Annual reports, journals & official manuals",
      href: "/publications",
    },
    {
      src: "/images/banners/obe-banner.jpg",
      badge: "Digital Resources",
      title: "Online Course Materials & OER",
      subtitle: "Free PDF textbooks in multiple languages",
      href: "/study-materials",
    },
  ],
  contact: [
    {
      src: "/images/gallery/gallery-1.jpg",
      badge: "NIOS Network",
      title: "NIOS Headquarters, NOIDA",
      subtitle: "A-24-25, Institutional Area, Sector-62",
      href: "/contact/headquarter",
    },
    {
      src: "/images/gallery/gallery-5.jpg",
      badge: "NIOS Network",
      title: "Pan-India Regional Centres",
      subtitle: "24 Regional Centres & Sub-Centres",
      href: "/contact/regional-offices",
    },
    {
      src: "/images/gallery/gallery-2.jpg",
      badge: "NIOS Network",
      title: "Learner Support Centre",
      subtitle: "Toll-Free: 1800 180 9393 • lsc@nios.ac.in",
      href: "/contact/learner-support",
    },
  ],
  academics: [
    {
      src: "/images/banners/obe-banner.jpg",
      badge: "Academic & Vocational",
      title: "Secondary, Sr. Sec. & OBE",
      subtitle: "Prospectus 2026–27, D.El.Ed. & NIOS–DGT Scheme",
      href: "/programmes",
    },
    {
      src: "/images/gallery/gallery-3.jpg",
      badge: "Study Materials",
      title: "134 Online Course Modules",
      subtitle: "Free Self-Learning Materials & Regional Mediums",
      href: "/study-materials",
    },
  ],
  learners: [
    {
      src: "/images/gallery/gallery-2.jpg",
      badge: "Learners Corner",
      title: "Multi-Mode Learner Support",
      subtitle: "Toll-Free 1800 180 9393 • Study Centres & FAQs",
      href: "/learners",
    },
    {
      src: "/images/banners/isl-banner.jpg",
      badge: "Video Guidance",
      title: "Admission Procedure Videos",
      subtitle: "Step-by-step SDMIS & ODES walkthroughs",
      href: "/learners/admission-videos",
    },
  ],
  reports: [
    {
      src: "/images/gallery/gallery-6.jpg",
      badge: "Analytics & RTI",
      title: "NIOS Dashboards & Reports",
      subtitle: "Registration analytics, AI/OBE & RTI disclosures",
      href: "/reports",
    },
    {
      src: "/images/gallery/gallery-1.jpg",
      badge: "Transparency",
      title: "RTI Section 4(1)(b) Disclosures",
      subtitle: "Statutory manuals, CPIO & institutional records",
      href: "/rti",
    },
  ],
  "related-links": [
    {
      src: "/images/gallery/gallery-4.jpg",
      badge: "Partner Institutions",
      title: "MOE, NCERT, CBSE & SWAYAM",
      subtitle: "National Boards, Open Universities & UNESCO/COL",
      href: "/related-links",
    },
    {
      src: "/images/gallery/gallery-5.jpg",
      badge: "Consortium",
      title: "National Consortium (NCOS)",
      subtitle: "Collaborating with State Open Schools across India",
      href: "/about/ncos",
    },
  ],
  media: [
    {
      src: "/images/gallery/gallery-4.jpg",
      badge: "60 Event Albums",
      title: "NIOS Image & Photo Gallery",
      subtitle: "1,315 official photos from Foundation Day, Yoga Day & MoUs",
      href: "/gallery",
    },
    {
      src: "/images/gallery/gallery-6.jpg",
      badge: "104 Videos • 30 Audio",
      title: "Video & Audio Galleries",
      subtitle: "Telecasts, Hindustani & Carnatic Music & Radio Vahini",
      href: "/media/video-gallery",
    },
  ],
};

export const SLIDER_SECTIONS = new Set(Object.keys(SLIDES_BY_SECTION));

export function DropdownSlider({
  sectionId,
  onNavigate,
}: {
  sectionId: string;
  onNavigate?: () => void;
}) {
  const slides = SLIDES_BY_SECTION[sectionId] || SLIDES_BY_SECTION.contact;
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const safeIdx = idx % slides.length;
  const slide = slides[safeIdx];

  return (
    <div className="rounded-md border border-[#E2E7ED] bg-[#F6F7F9] overflow-hidden flex flex-col justify-between">
      <div className="relative h-44 w-full bg-[#102B46] overflow-hidden">
        <Image
          src={slide.src}
          alt={slide.title}
          fill
          className="object-cover transition-opacity duration-500"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#102B46]/90 via-[#102B46]/30 to-transparent"
        />
        <div className="absolute bottom-2.5 left-3 right-3 text-white">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#E89B32] inline-flex items-center gap-1">
            <MapPin className="w-3 h-3" aria-hidden="true" />
            <span>{slide.badge}</span>
          </p>
          <p className="text-sm font-bold leading-snug">{slide.title}</p>
          <p className="text-[11px] text-white/85">{slide.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setIdx((p) => (p - 1 + slides.length) % slides.length)}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/45 text-white hover:bg-[#102B46] transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setIdx((p) => (p + 1) % slides.length)}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/45 text-white hover:bg-[#102B46] transition-colors"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 bg-white border-t border-[#E2E7ED]">
        <div className="flex items-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Show ${s.title}`}
              className={`h-1.5 rounded-full transition-all ${
                i === safeIdx ? "w-5 bg-[#E89B32]" : "w-1.5 bg-[#E2E7ED] hover:bg-[#697586]"
              }`}
            />
          ))}
        </div>
        <Link
          href={slide.href}
          onClick={onNavigate}
          className="text-xs font-bold text-[#174F7A] hover:text-[#102B46]"
        >
          Explore →
        </Link>
      </div>
    </div>
  );
}
