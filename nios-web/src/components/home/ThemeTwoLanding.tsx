"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CalendarClock,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Compass,
  ExternalLink,
  FileText,
  Globe,
  Globe2,
  GraduationCap,
  GraduationCapIcon,
  Headphones,
  Layers,
  MapPin,
  Maximize2,
  MonitorPlay,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  User,
  UserPlus,
  X,
} from "lucide-react";
import {
  ABOUT_NIOS_SUMMARY,
  HERO_SLIDES,
  QUICK_ACCESS_ITEMS,
  type HeroSlide,
  type QuickAccessItem,
} from "@/data/homepage";
import { ACADEMIC_PROGRAMMES, type Programme } from "@/data/programmes";
import {
  NOTIFICATIONS,
  type NotificationCategory,
  type NotificationItem,
} from "@/data/notifications";
import type { DignitaryItem } from "@/components/home/MandateLeadershipSection";
import { PartnerLogosSection } from "@/components/home/PartnerLogosSection";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/data/gallery";

const DEFAULT_HERO_FALLBACK = "/images/hero/default-hero.jpg";

const PROGRAMME_IMAGE_MAP: Record<string, string> = {
  obe: "/images/programmes/obe.png",
  secondary: "/images/programmes/lombb.png",
  "senior-secondary": "/images/programmes/senior-secondary.png",
  vocational: "/images/hero/default-hero.jpg",
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  UserPlus,
  BookOpen,
  ClipboardCheck,
  Building2,
  GraduationCap,
  CalendarClock,
  Award,
  Layers,
  FileText,
  Globe,
  MapPin,
  Headphones,
  MonitorPlay,
  ShieldCheck,
};

const ACCENT_STYLES: Record<string, string> = {
  blue: "bg-sky-50 text-sky-700 ring-sky-200/70",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-200/70",
  amber: "bg-amber-50 text-amber-700 ring-amber-200/70",
  indigo: "bg-indigo-50 text-indigo-700 ring-indigo-200/70",
  rose: "bg-rose-50 text-rose-700 ring-rose-200/70",
  teal: "bg-teal-50 text-teal-700 ring-teal-200/70",
  violet: "bg-violet-50 text-violet-700 ring-violet-200/70",
  red: "bg-red-50 text-red-700 ring-red-200/70",
  sky: "bg-sky-50 text-sky-700 ring-sky-200/70",
  orange: "bg-orange-50 text-orange-700 ring-orange-200/70",
  navy: "bg-slate-100 text-[#102B46] ring-slate-200",
  purple: "bg-purple-50 text-purple-700 ring-purple-200/70",
};

const ECOSYSTEM_PORTALS = [
  {
    name: "SDMIS Portal",
    tag: "Admissions & Enrollment",
    desc: "Student Data Management Information System for Stream I–IV online admissions.",
    href: "https://sdmis.nios.ac.in/",
    external: true,
    icon: UserPlus,
  },
  {
    name: "On-Demand Exam",
    tag: "Flexible Assessment",
    desc: "Appear for Secondary & Senior Secondary exams year-round as per readiness.",
    href: "/on-demand-examination",
    external: false,
    icon: CalendarClock,
  },
  {
    name: "Digital Library",
    tag: "OER & E-Books",
    desc: "Free PDF textbooks, audio books, and Indian Sign Language video lessons.",
    href: "/digital-library",
    external: false,
    icon: BookOpen,
  },
  {
    name: "PM e-VIDYA & SWAYAM",
    tag: "Live & MOOCs",
    desc: "24x7 DTH educational channels and interactive MOOC courses for learners.",
    href: "/official-portals",
    external: false,
    icon: MonitorPlay,
  },
];

const LEARNER_STEPS = [
  {
    step: "01",
    title: "Register Online on SDMIS",
    desc: "Choose Secondary, Senior Secondary, or Vocational stream and upload documents.",
  },
  {
    step: "02",
    title: "Access Study Material",
    desc: "Download free self-learning PDFs, video lectures, and join your Study Centre (AI).",
  },
  {
    step: "03",
    title: "Submit TMAs & Practicals",
    desc: "Complete Tutor Marked Assignments (20% weightage) before exam deadlines.",
  },
  {
    step: "04",
    title: "Appear & Get Certified",
    desc: "Take Public or On-Demand exams and receive DigiLocker-verified certificates.",
  },
];

const NOTIFICATION_FILTERS: Array<"All" | NotificationCategory> = [
  "All",
  "Notification",
  "Circular",
  "Tender",
  "Recruitment",
];

const STATS = [
  {
    id: "countries",
    count: "200+",
    label: "Countries & Global Reach",
    icons: Globe2,
    iconBg: "bg-sky-50 text-sky-700 ring-sky-200/80",
  },
  {
    id: "learners",
    count: "10M+",
    label: "Enrolled Learners",
    icons: User,
    iconBg: "bg-amber-50 text-amber-700 ring-amber-200/80",
  },
  {
    id: "graduates",
    count: "1M+",
    label: "Certified Graduates",
    icons: GraduationCapIcon,
    iconBg: "bg-emerald-50 text-emerald-700 ring-emerald-200/80",
  },
  {
    id: "courses",
    count: "100+",
    label: "Academic & Skill Courses",
    icons: BookOpen,
    iconBg: "bg-indigo-50 text-indigo-700 ring-indigo-200/80",
  },
];

const DEFAULT_DIGNITARIES: DignitaryItem[] = [
  // {
  //   id: "president",
  //   role: "Hon'ble President of India",
  //   name: "Smt. Droupadi Murmu",
  //   image: "/images/leadership/president.png",
  //   href: "https://www.presidentofindia.gov.in/",
  // },
  {
    id: "pm",
    role: "Hon'ble Prime Minister",
    name: "Shri Narendra Modi",
    image: "/images/leadership/modi.png",
    href: "https://www.pmindia.gov.in/",
  },
  {
    id: "edu-minister",
    role: "Hon'ble Union Minister",
    name: "Shri Pralhad Joshi",
    image: "/images/leadership/parhalad-joshi.png",
    href: "https://www.education.gov.in/",
  },
  {
    id: "mos",
    role: "Hon'ble MoS for Education",
    name: "Shri Jayant Chaudhary",
    image: "/images/leadership/jayant-chaudary.png",
    href: "https://www.education.gov.in/",
  },
  {
    id: "chairperson",
    role: "Chairperson, NIOS",
    name: "Prof. Akhilesh Mishra",
    image: "/images/leadership/akhilesh-mishra.png",
    href: "/about/chairman-message",
  },
];

interface ThemeTwoLandingProps {
  slides?: HeroSlide[];
  quickAccess?: QuickAccessItem[];
  notifications?: NotificationItem[];
  programmes?: Programme[];
  dignitaries?: DignitaryItem[];
}

export function ThemeTwoLanding({
  slides,
  quickAccess,
  notifications,
  programmes,
  dignitaries,
}: ThemeTwoLandingProps) {
  const slideList = slides && slides.length > 0 ? slides : HERO_SLIDES;
  const serviceList = (quickAccess && quickAccess.length > 0 ? quickAccess : QUICK_ACCESS_ITEMS).slice(0, 8);
  const notifList = notifications && notifications.length > 0 ? notifications : NOTIFICATIONS;
  const progList = programmes && programmes.length > 0 ? programmes : ACADEMIC_PROGRAMMES;
  const dignitaryList = (dignitaries && dignitaries.length > 0 ? dignitaries : DEFAULT_DIGNITARIES).slice(0, 5);

  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const [failedProgImages, setFailedProgImages] = useState<Record<string, boolean>>({});
  const [notifFilter, setNotifFilter] = useState<"All" | NotificationCategory>("All");
  const [galleryFilter, setGalleryFilter] = useState<string>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const galleryScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollGallery = (direction: "left" | "right") => {
    const el = galleryScrollRef.current;
    if (!el) return;
    const distance = Math.max(320, Math.round(el.clientWidth * 0.75));
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  const galleryCategories = useMemo(
    () => ["All", ...Array.from(new Set(GALLERY_PHOTOS.map((p) => p.category)))],
    []
  );

  const filteredGallery: GalleryPhoto[] = useMemo(
    () =>
      galleryFilter === "All"
        ? GALLERY_PHOTOS
        : GALLERY_PHOTOS.filter((p) => p.category === galleryFilter),
    [galleryFilter]
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filteredGallery.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filteredGallery.length) % filteredGallery.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, filteredGallery.length]);

  useEffect(() => {
    if (paused || slideList.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slideList.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, slideList.length]);

  const activeSlide = slideList[slideIdx % slideList.length];
  const activeImageSrc =
    !activeSlide.image || failedSlides[activeSlide.id]
      ? DEFAULT_HERO_FALLBACK
      : activeSlide.image;

  const filteredNotifications = useMemo(() => {
    const base =
      notifFilter === "All"
        ? notifList
        : notifList.filter((n) => n.category === notifFilter);
    return base.slice(0, 6);
  }, [notifFilter, notifList]);

  return (
    <div className="bg-[#F8FAFC] text-[#102B46]">
      {/* Top Theme Switcher Bar */}
      <div className="bg-[#081726] border-b border-white/10">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-[#E89B32]" aria-hidden="true" />
            <span>
              Viewing <strong className="text-white">Theme 2 — Modern Bento</strong> (/index1)
            </span>
          </div>
          <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-full border border-white/10">
            <Link
              href="/"
              className="px-3 py-1 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors font-medium"
            >
              Theme 1 (Classic)
            </Link>
            <span className="px-3 py-1 rounded-full bg-[#E89B32] text-[#081726] font-bold">
              Theme 2 (Modern)
            </span>
          </div>
        </div>
      </div>

      {/* Hero Section — Deep Navy Editorial + Interactive Showcase */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07182B] via-[#0D2B49] to-[#123B63] text-white">
        {/* Subtle ambient radial accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#E89B32]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full bg-sky-400/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-6 space-y-6">


              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
                  Open Schooling,{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5B95C] to-[#FDE68A]">
                    Reimagined
                  </span>{" "}
                  for Every Learner
                </h1>
                <p className="font-[family-name:var(--font-devanagari)] text-sm sm:text-base text-sky-200/90 font-medium">
                  राष्ट्रीय मुक्त विद्यालयी शिक्षा संस्थान — सबके लिए सुलभ, लचीली एवं गुणवत्तापूर्ण शिक्षा
                </p>
                <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-xl">
                  Explore recognized school education from Open Basic Education (OBE) to
                  Secondary (Class X), Senior Secondary (Class XII), and NSQF-aligned
                  Vocational programmes across India and abroad.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/admission"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E89B32] hover:bg-[#f2a944] text-[#081726] font-bold text-sm shadow-lg shadow-amber-500/20 transition-all"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/programmes"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm backdrop-blur-xs transition-all"
                >
                  <Compass className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
                  <span>Explore Programmes</span>
                </Link>
              </div>


            </div>

            {/* Right Interactive Showcase Card */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden bg-[#0B2239] border border-white/15 shadow-2xl">
                <div className="relative aspect-[16/8] w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide.id}
                      initial={{ opacity: 0.25, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.25 }}
                      transition={{ duration: 0.35 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={activeImageSrc}
                        alt={activeSlide.imageAlt || activeSlide.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-center"
                        onError={() =>
                          setFailedSlides((prev) => ({
                            ...prev,
                            [activeSlide.id]: true,
                          }))
                        }
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07182B] via-[#07182B]/35 to-transparent" />




                  {/* Bottom slide caption & controls */}
                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div className="space-y-1 max-w-md">
                      <h2 className="text-base sm:text-lg font-bold text-white line-clamp-2">
                        {activeSlide.title}
                      </h2>
                      {activeSlide.subtitle && (
                        <p className="text-xs text-slate-200/90 line-clamp-1">
                          {activeSlide.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx((prev) => (prev - 1 + slideList.length) % slideList.length)
                        }
                        aria-label="Previous highlight"
                        className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#E89B32] text-white hover:text-[#081726] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaused((p) => !p)}
                        aria-label={paused ? "Play highlights" : "Pause highlights"}
                        className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#E89B32] text-white hover:text-[#081726] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSlideIdx((prev) => (prev + 1) % slideList.length)}
                        aria-label="Next highlight"
                        className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#E89B32] text-white hover:text-[#081726] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>


              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats Strip */}
      {/* <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 pt-10 pb-2">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#E2E7ED]">
          {STATS.map((item) => {
            const Icon = item.icons;
            return (
              <div
                key={item.id}
                className="group px-4 py-3 text-center flex flex-col items-center justify-center"
              >
                <div
                  className={`w-12 h-12 rounded-xl ring-1 flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5 ${item.iconBg}`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="mt-3.5 text-2xl sm:text-3xl font-extrabold text-[#102B46] tracking-tight tabular-nums group-hover:text-[#174F7A] transition-colors">
                  {item.count}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#697586]">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </section> */}

      {/* About NIOS (No Card) + 5 Dignitaries Portraits */}
      <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: About NIOS Copy (without card) */}
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#174F7A]">
              {ABOUT_NIOS_SUMMARY.eyebrow} • Established November 1989
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B46] leading-tight">
              {ABOUT_NIOS_SUMMARY.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {ABOUT_NIOS_SUMMARY.description}
            </p>
            <p className="text-sm text-[#697586] leading-relaxed">
              {ABOUT_NIOS_SUMMARY.secondaryText}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                href="/about/profile"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#174F7A] hover:text-[#102B46] transition-colors"
              >
                <span>About NIOS Profile</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/regional-centres"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#102B46] hover:text-[#174F7A] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
                <span>Find a Regional Centre</span>
              </Link>
            </div>
          </div>

          {/* Right: 5 Dignitaries Images (PM, President/VP, Ministers, Chairperson — without card) */}

          <div className="lg:col-span-6">
            <div className="flex justify-center items-start  rounded-md justify-end gap-x-5 gap-y-7 ">

              <img src="/nios-building.png" alt="" className=" rounded-md h-[350px]" />
            </div>
          </div>

        </div>
        <div className="lg:col-span-6 mt-12 border-2 bg-sky-50">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-7 m-4  justify-between ">
            {dignitaryList.map((person, idx) => {
              const isExternal = person.href.startsWith("http");
              const content = (
                <div className="group flex flex-col items-center text-center max-w-[165px]">
                  <div className="relative h-24 w-24 sm:h-24 sm:w-24 rounded-full overflow-hidden ring-2 ring-[#174F7A]/20 group-hover:ring-[#E89B32] transition-all duration-200 bg-slate-100">
                    <img
                      src={person.image || DEFAULT_HERO_FALLBACK}
                      alt={person.name}
                      onError={(e) => {
                        e.currentTarget.src = DEFAULT_HERO_FALLBACK;
                      }}
                      className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <p className="mt-3 text-[10px] font-extrabold uppercase tracking-wider text-[#174F7A] leading-tight">
                    {person.role}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm font-bold text-[#102B46] group-hover:text-[#174F7A] transition-colors leading-snug">
                    {person.name}
                  </p>
                </div>
              );

              return isExternal ? (
                <a
                  key={person.id || person.name}
                  href={person.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={idx === 3 ? "sm:col-start-1 sm:justify-self-end lg:col-start-auto lg:justify-self-center" : ""}
                >
                  {content}
                </a>
              ) : (
                <Link
                  key={person.id || person.name}
                  href={person.href}
                  className={idx === 3 ? "sm:col-start-1 sm:justify-self-end lg:col-start-auto lg:justify-self-center" : ""}
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </section>






      <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#174F7A]">
              Learner & Partner Services
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#102B46]">
              Quick Access Hub
            </h2>
          </div>
          <Link
            href="/e-services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#174F7A] hover:text-[#102B46]"
          >
            <span>All e-Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {serviceList.map((item) => {
            const Icon = ICON_MAP[item.icon] || GraduationCap;
            const accentCls = ACCENT_STYLES[item.accent] || ACCENT_STYLES.blue;
            const isExternal = item.external || item.href.startsWith("http");

            const cardInner = (
              <div className="group h-full rounded-2xl bg-white border border-[#E2E7ED] p-5 shadow-2xs hover:shadow-md hover:border-[#174F7A]/40 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl ring-1 flex items-center justify-center ${accentCls}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    {isExternal ? (
                      <ExternalLink
                        className="w-4 h-4 text-slate-400 group-hover:text-[#174F7A] transition-colors"
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowRight
                        className="w-4 h-4 text-slate-400 group-hover:text-[#174F7A] group-hover:translate-x-0.5 transition-all"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#102B46] group-hover:text-[#174F7A] transition-colors">
                    {item.title}
                  </h3>
                  {item.titleHi && (
                    <p className="font-[family-name:var(--font-devanagari)] text-[11px] text-[#697586] mt-0.5">
                      {item.titleHi}
                    </p>
                  )}
                  <p className="mt-2 text-xs text-[#697586] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );

            return isExternal ? (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                {cardInner}
              </a>
            ) : (
              <Link key={item.id} href={item.href} className="block h-full">
                {cardInner}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Academic & Vocational Programmes Showcase */}
      <section className="bg-white border-y border-[#E2E7ED] py-12 sm:py-16">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#174F7A]">
                Academic Pathways
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#102B46]">
                Recognized School & Skill Programmes
              </h2>
            </div>
            <Link
              href="/programmes"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#174F7A] hover:text-[#102B46]"
            >
              <span>Compare All Programmes</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {progList.map((prog) => {
              const preferredImg = PROGRAMME_IMAGE_MAP[prog.id] || prog.image || DEFAULT_HERO_FALLBACK;
              const imgSrc = failedProgImages[prog.id] ? DEFAULT_HERO_FALLBACK : preferredImg;

              return (
                <article
                  key={prog.id}
                  className="group rounded-2xl bg-[#F8FAFC] border border-[#E2E7ED] overflow-hidden hover:border-[#174F7A] hover:shadow-lg transition-all duration-200 flex flex-col"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-[#102B46]">
                    <Image
                      src={imgSrc}
                      alt={prog.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      onError={() =>
                        setFailedProgImages((prev) => ({ ...prev, [prog.id]: true }))
                      }
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081726]/85 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-[#E89B32] text-[#081726] text-[11px] font-bold">
                      {prog.code}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#174F7A]">
                        {prog.level}
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-[#102B46]">
                        {prog.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#697586] leading-relaxed line-clamp-3">
                        {prog.description}
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {prog.highlights.slice(0, 2).map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-xs text-[#252E38]"
                          >
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span className="line-clamp-1">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#E2E7ED]">
                      <Link
                        href={prog.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:text-[#102B46]"
                      >
                        <span>Explore Programme</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Announcements & Learner Journey Split */}
      <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Official Bulletins — Latest Notifications & Circulars */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E7ED] p-6 sm:p-7 shadow-xs flex flex-col">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E2E7ED]">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#174F7A]">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>Official Bulletins</span>
                </div>
                <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#102B46]">
                  Latest Notifications &amp; Circulars
                </h2>
              </div>
              <Link
                href="/notifications"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F1F5F9] hover:bg-[#102B46] text-[#102B46] hover:text-white text-xs font-bold transition-colors"
              >
                <span>View Archive</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Segmented Filter Tabs with Counts */}
            <div
              role="tablist"
              aria-label="Filter notifications by category"
              className="flex flex-wrap gap-1.5 my-5 p-1.5 rounded-xl bg-[#F4F7FA] border border-[#E2E7ED]/70"
            >
              {NOTIFICATION_FILTERS.map((cat) => {
                const selected = notifFilter === cat;
                const count =
                  cat === "All"
                    ? notifList.length
                    : notifList.filter((n) => n.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setNotifFilter(cat)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${selected
                      ? "bg-[#102B46] text-white shadow-2xs"
                      : "text-[#475569] hover:text-[#102B46] hover:bg-white/70"
                      }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] tabular-nums ${selected
                        ? "bg-white/15 text-amber-300"
                        : "bg-white text-[#64748B]"
                        }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Notification List */}
            <div className="divide-y divide-[#EDF2F7] flex-1">
              {filteredNotifications.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#697586]">
                  No bulletins available in this category.
                </div>
              ) : (
                filteredNotifications.map((n) => {
                  const isExternal = n.href.startsWith("http");
                  const catBadgeCls =
                    n.category === "Tender"
                      ? "bg-amber-50 text-amber-700 ring-amber-200/80"
                      : n.category === "Circular"
                        ? "bg-indigo-50 text-indigo-700 ring-indigo-200/80"
                        : n.category === "Recruitment"
                          ? "bg-emerald-50 text-emerald-700 ring-emerald-200/80"
                          : "bg-sky-50 text-[#174F7A] ring-sky-200/80";

                  const rowContent = (
                    <div className="group flex items-center justify-between gap-4 py-3.5 px-3 -mx-3 rounded-xl hover:bg-[#F8FAFC] transition-colors">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span
                            className={`px-2 py-0.5 rounded-md ring-1 text-[10px] font-bold uppercase tracking-wide ${catBadgeCls}`}
                          >
                            {n.category}
                          </span>
                          {n.department && (
                            <span className="text-[11px] font-medium text-[#475569]">
                              {n.department}
                            </span>
                          )}
                          <span className="text-[11px] text-[#94A3B8]">•</span>
                          <span className="text-[11px] font-medium text-[#64748B] tabular-nums">
                            {n.date}
                          </span>
                          {n.isNew && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-extrabold tracking-wide">
                              NEW
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-semibold text-[#102B46] group-hover:text-[#174F7A] transition-colors line-clamp-2 leading-snug">
                          {n.title}
                        </p>
                      </div>

                      <span className="w-8 h-8 rounded-full bg-[#F1F5F9] group-hover:bg-[#174F7A] text-[#475569] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                        {isExternal ? (
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                  );

                  return isExternal ? (
                    <a
                      key={n.id}
                      href={n.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      {rowContent}
                    </a>
                  ) : (
                    <Link key={n.id} href={n.href} className="block">
                      {rowContent}
                    </Link>
                  );
                })
              )}
            </div>
          </div>

          {/* Right: 4-Step Learner Journey */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#0B2239] via-[#102B46] to-[#174F7A] text-white p-6 sm:p-7 shadow-md flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-amber-300">
                How It Works
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold">
                Your NIOS Journey in 4 Steps
              </h2>

              <ol className="mt-6 space-y-3">
                {LEARNER_STEPS.map((s) => (
                  <li
                    key={s.step}
                    className="flex items-start gap-3.5 rounded-xl bg-white/6 border border-white/10 p-3.5 backdrop-blur-xs"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#E89B32] text-[#081726] text-xs font-extrabold flex items-center justify-center shrink-0">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-white">{s.title}</h3>
                      <p className="text-xs text-slate-200/90 mt-0.5 leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-amber-300">
                  <Headphones className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-300">
                    Toll-Free Learner Support
                  </p>
                  <p className="text-base font-extrabold text-amber-300 tabular-nums">
                    1800 180 9393
                  </p>
                </div>
              </div>
              <Link
                href="/learner-support"
                className="px-4 py-2.5 rounded-xl bg-white text-[#102B46] hover:bg-amber-100 text-xs font-bold transition-colors"
              >
                Get Help
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Ecosystem Dark Strip */}
      <section className="bg-sky-50 text-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold text-black">
                Digital Learning Infrastructure
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl text-[#102B46] font-extrabold">
                Official NIOS Portals & Platforms
              </h2>
            </div>
            <Link
              href="/official-portals"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:text-white"
            >
              <span>Verify All Official URLs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ECOSYSTEM_PORTALS.map((portal) => {
              const Icon = portal.icon;
              const inner = (
                <div className="group h-full rounded-2xl bg-blue-900 hover:bg-pink-900 border border-white/10 p-5 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-10 h-10 rounded-xl bg-[#E89B32]/15 text-[#E89B32] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
                        {portal.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                      {portal.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                      {portal.desc}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                    <span>Open Portal</span>
                    {portal.external ? (
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </div>
                </div>
              );

              return portal.external ? (
                <a
                  key={portal.name}
                  href={portal.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  {inner}
                </a>
              ) : (
                <Link key={portal.name} href={portal.href} className="block h-full">
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Institutional Photo Gallery — Animated Editorial Bento */}
      <section className="relative overflow-hidden mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#174F7A]">
              <Camera className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
              <span>Campus &amp; Institutional Moments</span>
            </div>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#102B46]">
              NIOS Photo Gallery
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-white border border-[#E2E7ED]">
              {galleryCategories.map((cat) => {
                const active = galleryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setGalleryFilter(cat);
                      setLightboxIdx(null);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${active
                      ? "bg-[#102B46] text-white shadow-2xs"
                      : "text-[#475569] hover:text-[#102B46] hover:bg-[#F1F5F9]"
                      }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#174F7A] hover:bg-[#102B46] text-white text-xs font-bold transition-colors shadow-2xs"
            >
              <span>Full Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => scrollGallery("left")}
            aria-label="Scroll gallery left"
            className="hidden sm:flex absolute -left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white hover:bg-[#102B46] text-[#102B46] hover:text-white border border-[#E2E7ED] shadow-lg items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => scrollGallery("right")}
            aria-label="Scroll gallery right"
            className="hidden sm:flex absolute -right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white hover:bg-[#102B46] text-[#102B46] hover:text-white border border-[#E2E7ED] shadow-lg items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Single-Row Scrollable Track */}
          <div
            ref={galleryScrollRef}
            className="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-2"
          >
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((photo, idx) => (
                <motion.button
                  key={photo.id}
                  layout
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-2xl bg-[#0B2239] border border-[#E2E7ED] text-left shadow-sm hover:shadow-xl hover:border-[#E89B32]/60 transition-shadow duration-300 cursor-pointer w-[280px] sm:w-[340px] lg:w-[380px] h-[240px] sm:h-[260px] shrink-0 snap-start"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_HERO_FALLBACK;
                    }}
                    className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07182B]/95 via-[#07182B]/30 to-black/10 group-hover:via-[#07182B]/40 transition-colors" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-[#07182B]/75 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      {photo.category}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Bottom Caption */}
                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-sm sm:text-base font-extrabold leading-snug group-hover:text-amber-200 transition-colors line-clamp-1">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-200/85 line-clamp-2">
                      {photo.caption}
                    </p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Animated Lightbox Modal */}
        <AnimatePresence>
          {lightboxIdx !== null && filteredGallery[lightboxIdx] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIdx(null)}
              className="fixed inset-0 z-50 bg-[#05101C]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
              role="dialog"
              aria-modal="true"
              aria-label={filteredGallery[lightboxIdx].title}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl rounded-2xl overflow-hidden bg-[#0B2239] border border-white/15 shadow-2xl text-white"
              >
                <div className="relative aspect-[16/10] w-full bg-black">
                  <img
                    src={filteredGallery[lightboxIdx].src}
                    alt={filteredGallery[lightboxIdx].title}
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_HERO_FALLBACK;
                    }}
                    className="h-full w-full object-cover object-center"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(null)}
                    aria-label="Close preview"
                    className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/60 hover:bg-[#E89B32] text-white hover:text-[#081726] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {filteredGallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIdx(
                            (lightboxIdx - 1 + filteredGallery.length) % filteredGallery.length
                          )
                        }
                        aria-label="Previous photo"
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-[#E89B32] text-white hover:text-[#081726] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIdx((lightboxIdx + 1) % filteredGallery.length)
                        }
                        aria-label="Next photo"
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-[#E89B32] text-white hover:text-[#081726] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E89B32]/20 text-[#F5B95C] text-[10px] font-bold uppercase tracking-wider">
                        {filteredGallery[lightboxIdx].category}
                      </span>
                      <span className="text-xs text-slate-400 tabular-nums">
                        {lightboxIdx + 1} / {filteredGallery.length}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold">
                      {filteredGallery[lightboxIdx].title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-300">
                      {filteredGallery[lightboxIdx].caption}
                    </p>
                  </div>
                  <Link
                    href="/gallery"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E89B32] hover:bg-[#f2a944] text-[#081726] text-xs font-bold shrink-0 transition-colors"
                  >
                    <span>Open Full Gallery</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>


    </div>
  );
}
