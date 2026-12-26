"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Phone, Search, ShieldCheck } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { AnnouncementTicker } from "../ui/AnnouncementTicker";

export function MainHeader() {
  const { lang } = useAccessibility();
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled((prev) => (y > 100 ? true : y < 40 ? false : prev));
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/search");
    }
  };

  return (
    <div className="bg-white border-b border-[#E2E7ED] shadow-xs">
      {/* Institutional Branding Row */}
      <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-2">
        <div className="flex flex-row justify-between items-center gap-2 sm:gap-4 lg:gap-6">
          {/* Left: NIOS Logo + Divider + Bilingual Institutional Title */}
          <Link
            href="/"
            className="flex items-center gap-2 min-w-0 flex-1 group focus-visible:outline-offset-4"
          >
            <div className="relative w-9 h-9 sm:w-12 sm:h-16 shrink-0">
              <img
                src="/images/logos/nios-official-dec2024.jpg"
                alt="National Institute of Open Schooling Official Logo"
                className="object-contain h-full w-full"
              />
            </div>

            <div className="flex flex-col border-l border-slate-300 pl-2 py-0.5 sm:py-1 min-w-0">
              <h1 className="text-[12px] sm:text-[24px] font-bold text-slate-900 leading-tight uppercase tracking-tight truncate">
                राष्ट्रीय मुक्त विद्यालयी शिक्षा संस्थान
              </h1>
              <h2 className="text-[10px] sm:text-[15px] font-medium text-slate-600 leading-tight uppercase truncate">
                National Institute of Open Schooling
              </h2>
              <p className="hidden sm:block text-[10px] sm:text-[8px] text-slate-500 mt-1 font-semibold uppercase tracking-wider truncate">
                Autonomous Institution, Ministry of Education, Govt of India
              </p>
            </div>
          </Link>

          {/* Center Section: NIOS & Ministry of Education */}
          <div className="hidden lg:flex items-center justify-center gap-3 border-x border-slate-200 px-5 py-1 shrink-0">
            <img
              src="/images/logos/edu-logo.png"
              alt="Ministry of Education Emblem"
              className="h-11 w-auto object-contain shrink-0"
            />
            <div className="flex flex-col text-left">
              <span className="text-[12px] font-extrabold text-slate-800 uppercase tracking-wider mt-0.5">
                NIOS · Ministry of Education
              </span>
              <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest mt-0.5">
                Government of India
              </span>
            </div>
          </div>

          {/* Right Section: ISO 9001:2015 & National Initiative Logos (Single Row on Mobile & Desktop) */}
          <div className="flex items-center justify-end gap-2 sm:gap-6 shrink-0">
            <div className="hidden sm:flex items-center gap-4">
              <div className="text-right">
                <p className="text-[14px] font-bold text-blue-800 leading-none">ISO 9001:2015</p>
                <p className="text-[14px] font-medium text-slate-500 uppercase tracking-tighter mt-1">
                  Certified Institution
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 border-l border-slate-200 pl-2 sm:pl-6 h-8 sm:h-14">
              <img
                src="/images/logos/Viksit-bharat.png"
                alt="Viksit Bharat"
                className="h-10 sm:h-10 w-auto object-contain hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"
              />
              <img
                src="/images/logos/image.png"
                alt="NEP 2020 Logo"
                className="h-5 sm:h-9 w-auto object-contain hover:scale-105 transition-transform cursor-pointer"
              />
              <img
                src="/images/logos/amrit-mahotsav.png"
                alt="Azadi Ka Amrit Mahotsav"
                className="h-6 sm:h-10 w-auto object-contain hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"
              />
              <img
                src="/images/logos/swachh-bharat.png"
                alt="Swachh Bharat - Ek Kadam Swachhta Ki Ore"
                className="h-6 sm:h-10 w-auto object-contain hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>



      <AnnouncementTicker />
    </div>
  );
}
