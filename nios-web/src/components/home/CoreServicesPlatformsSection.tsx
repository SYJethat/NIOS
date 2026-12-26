"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  Layers,
  Laptop,
  Radio,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { MotionReveal, MotionTextReveal } from "@/components/ui/MotionPrimitives";

interface CoreServiceItem {
  id: string;
  title: string;
  href: string;
  icon: React.ReactNode;
  iconBg: string;
}

const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: "sdmis",
    title: "Online Admission (SDMIS)",
    href: "https://sdmis.nios.ac.in/",
    iconBg: "bg-sky-50 text-sky-600 border-sky-200",
    icon: <UserPlus className="w-9 h-9" />,
  },
  {
    id: "odes",
    title: "On-Demand Examination",
    href: "https://exams.nios.ac.in/",
    iconBg: "bg-amber-50 text-amber-600 border-amber-200",
    icon: <Award className="w-9 h-9" />,
  },
  {
    id: "deep",
    title: "Digital Library (DEEP)",
    href: "https://digitallibrary.nios.ac.in/",
    iconBg: "bg-indigo-50 text-indigo-600 border-indigo-200",
    icon: <BookOpen className="w-9 h-9" />,
  },
  {
    id: "vos",
    title: "Virtual Open School",
    href: "https://virtual.nios.ac.in/",
    iconBg: "bg-emerald-50 text-emerald-600 border-emerald-200",
    icon: <Globe className="w-9 h-9" />,
  },
  {
    id: "eaccr",
    title: "e-Accreditation Portal",
    href: "https://eaccr.nios.ac.in/",
    iconBg: "bg-rose-50 text-rose-600 border-rose-200",
    icon: <ShieldCheck className="w-9 h-9" />,
  },
  {
    id: "voc",
    title: "Vocational & Skill Portal",
    href: "https://voc.nios.ac.in/",
    iconBg: "bg-violet-50 text-violet-600 border-violet-200",
    icon: <Layers className="w-9 h-9" />,
  },
  {
    id: "mvv",
    title: "Mukta Vidya Vani",
    href: "https://www.nios.ac.in/mukta-vidya-vani.aspx",
    iconBg: "bg-teal-50 text-teal-600 border-teal-200",
    icon: <Radio className="w-9 h-9" />,
  },
  {
    id: "results",
    title: "NIOS Results & Verification",
    href: "https://results.nios.ac.in/",
    iconBg: "bg-blue-50 text-blue-600 border-blue-200",
    icon: <Database className="w-9 h-9" />,
  },
];

interface PlatformItem {
  id: string;
  name: string;
  description: string;
  href: string;
  accentColor: string;
  icon: React.ReactNode;
}

const PLATFORMS: PlatformItem[] = [
  {
    id: "swayam",
    name: "SWAYAM",
    description:
      "National MOOCs platform hosting NIOS Secondary & Senior Secondary online courses for anytime, anywhere learning.",
    href: "https://swayam.gov.in/",
    accentColor: "text-[#0284C7]",
    icon: <Laptop className="w-16 h-16 sm:w-20 sm:h-20 text-[#2563EB]" strokeWidth={1.5} />,
  },
  {
    id: "diksha",
    name: "DIKSHA",
    description:
      "National Digital Infrastructure for Teachers & Learners offering QR-coded NIOS textbooks and e-content.",
    href: "https://diksha.gov.in/",
    accentColor: "text-[#2563EB]",
    icon: <GraduationCap className="w-16 h-16 sm:w-20 sm:h-20 text-[#2563EB]" strokeWidth={1.5} />,
  },
  {
    id: "digilocker",
    name: "DigiLocker",
    description:
      "Instant digital access to verified NIOS marksheets, migration certificates, and passing certificates.",
    href: "https://www.digilocker.gov.in/",
    accentColor: "text-[#4F46E5]",
    icon: <ShieldCheck className="w-16 h-16 sm:w-20 sm:h-20 text-[#2563EB]" strokeWidth={1.5} />,
  },
  {
    id: "pm-evidya",
    name: "PM e-VIDYA",
    description:
      "Multi-mode digital education initiative delivering live DTH TV telecasts and audio broadcasts for NIOS learners.",
    href: "https://www.youtube.com/@NIOSLive",
    accentColor: "text-[#0369A1]",
    icon: <Cpu className="w-16 h-16 sm:w-20 sm:h-20 text-[#2563EB]" strokeWidth={1.5} />,
  },
];

export function CoreServicesPlatformsSection() {
  const [servicePage, setServicePage] = useState(0);
  const [serviceDir, setServiceDir] = useState<1 | -1>(1);
  const servicePages = Math.ceil(CORE_SERVICES.length / 4);
  const visibleServices = CORE_SERVICES.slice(servicePage * 4, servicePage * 4 + 4);

  const [platformIdx, setPlatformIdx] = useState(1);
  const [platformDir, setPlatformDir] = useState<1 | -1>(1);
  const totalPlatforms = PLATFORMS.length;
  const prevPlatform = PLATFORMS[(platformIdx - 1 + totalPlatforms) % totalPlatforms];
  const activePlatform = PLATFORMS[platformIdx];
  const nextPlatform = PLATFORMS[(platformIdx + 1) % totalPlatforms];

  const stepServices = (dir: -1 | 1) => {
    setServiceDir(dir);
    setServicePage((p) => (p + dir + servicePages) % servicePages);
  };

  const stepPlatform = (dir: -1 | 1) => {
    setPlatformDir(dir);
    setPlatformIdx((p) => (p + dir + totalPlatforms) % totalPlatforms);
  };

  return (
    <section
      aria-labelledby="core-services-heading"
      className="bg-white border-b border-[#E2E7ED] overflow-hidden"
    >
      {/* Part 1: Core Services with Overlapping Deep Purple Band */}
      <div className="relative pt-10 pb-12 bg-gradient-to-b from-[#EEF0FA] from-55% to-white to-55%">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <MotionTextReveal className="text-center mb-7">
            <h2
              id="core-services-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#0F172A]"
            >
              Core Services
            </h2>
          </MotionTextReveal>

          <MotionReveal className="relative">
            {/* Deep Purple Overlapping Backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 top-14 sm:top-16 bg-[#42259B] rounded-2xl shadow-md"
            />

            {/* 4 White Overlapping Service Cards */}
            <div className="relative z-10 px-4 sm:px-10 pb-6 overflow-hidden">
              <AnimatePresence mode="wait" custom={serviceDir}>
                <motion.div
                  key={servicePage}
                  custom={serviceDir}
                  initial={{ opacity: 0, x: serviceDir * 56 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: serviceDir * -56 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6"
                >
                  {visibleServices.map((srv) => (
                    <motion.a
                      key={srv.id}
                      href={srv.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 280, damping: 24 }}
                      className="bg-white rounded-xl shadow-[0_8px_24px_rgba(16,43,70,0.12)] p-4 sm:p-6 flex flex-col items-center justify-center text-center gap-3 sm:gap-4 min-h-[145px] sm:min-h-[175px] hover:shadow-lg transition-shadow"
                    >
                      <div
                        className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl border flex items-center justify-center ${srv.iconBg}`}
                      >
                        {srv.icon}
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-[#1E1B4B] leading-snug">
                        {srv.title}
                      </span>
                    </motion.a>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Centered Arrows Inside Purple Band */}
              <div className="mt-5 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => stepServices(-1)}
                  aria-label="Previous core services"
                  className="w-8 h-8 rounded-full bg-white text-[#42259B] flex items-center justify-center hover:bg-[#E89B32] hover:text-[#102B46] transition-colors shadow-xs cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepServices(1)}
                  aria-label="Next core services"
                  className="w-8 h-8 rounded-full bg-white text-[#42259B] border-2 border-[#E89B32] flex items-center justify-center hover:bg-[#E89B32] hover:text-[#102B46] transition-colors shadow-xs cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>

      {/* Part 2: Technology Enablement — Products & Platforms */}
      <div className="py-12 sm:py-14 bg-white">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <MotionTextReveal className="text-center mb-10">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#42259B]">
              Technology Enablement
            </p>
            <div className="w-10 h-[2px] bg-[#42259B]/40 mx-auto my-2" />
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
              Products &amp; Platforms
            </h3>
          </MotionTextReveal>

          <MotionReveal className="relative flex items-center justify-center gap-3 sm:gap-5">
            {/* Left Arrow */}
            <button
              type="button"
              onClick={() => stepPlatform(-1)}
              aria-label="Previous platform"
              className="w-9 h-9 rounded-full bg-[#42259B] text-white flex items-center justify-center hover:bg-[#102B46] transition-colors shadow-sm shrink-0 cursor-pointer z-20"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* 3-Card Focus Track */}
            <div className="relative flex items-center justify-center w-full max-w-6xl overflow-hidden py-4">
              {/* Left Peek Card */}
              <button
                type="button"
                onClick={() => stepPlatform(-1)}
                className="hidden md:flex items-center justify-between gap-4 w-[340px] -mr-12 p-6 rounded-xl bg-[#EEF0FA] text-left opacity-75 hover:opacity-95 transition-opacity shrink-0 cursor-pointer"
              >
                <div className="min-w-0">
                  <p className={`text-base font-extrabold ${prevPlatform.accentColor}`}>
                    {prevPlatform.name}
                  </p>
                  <p className="text-[11px] text-[#475569] line-clamp-2 mt-1">
                    {prevPlatform.description}
                  </p>
                </div>
                <div className="shrink-0 opacity-60 scale-75">{prevPlatform.icon}</div>
              </button>

              {/* Center Active Featured Card */}
              <AnimatePresence mode="wait" custom={platformDir}>
                <motion.a
                  key={activePlatform.id}
                  href={activePlatform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  custom={platformDir}
                  initial={{ opacity: 0, x: platformDir * 64, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: platformDir * -64, scale: 0.96 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 w-full max-w-2xl bg-white rounded-2xl border border-[#E2E7ED] shadow-[0_14px_38px_rgba(16,43,70,0.12)] p-7 sm:p-9 flex items-center justify-between gap-6 hover:border-[#42259B]/40 transition-colors"
                >
                  <div className="min-w-0 space-y-2">
                    <h4
                      className={`text-xl sm:text-2xl font-extrabold ${activePlatform.accentColor}`}
                    >
                      {activePlatform.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                      {activePlatform.description}
                    </p>
                  </div>
                  <div className="shrink-0 p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100">
                    {activePlatform.icon}
                  </div>
                </motion.a>
              </AnimatePresence>

              {/* Right Peek Card */}
              <button
                type="button"
                onClick={() => stepPlatform(1)}
                className="hidden md:flex items-center justify-between gap-4 w-[340px] -ml-12 p-6 rounded-xl bg-[#EEF0FA] text-left opacity-75 hover:opacity-95 transition-opacity shrink-0 cursor-pointer"
              >
                <div className="min-w-0">
                  <p className={`text-base font-extrabold ${nextPlatform.accentColor}`}>
                    {nextPlatform.name}
                  </p>
                  <p className="text-[11px] text-[#475569] line-clamp-2 mt-1">
                    {nextPlatform.description}
                  </p>
                </div>
                <div className="shrink-0 opacity-60 scale-75">{nextPlatform.icon}</div>
              </button>
            </div>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={() => stepPlatform(1)}
              aria-label="Next platform"
              className="w-9 h-9 rounded-full bg-[#42259B] text-white flex items-center justify-center hover:bg-[#102B46] transition-colors shadow-sm shrink-0 cursor-pointer z-20"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
