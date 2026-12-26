"use client";

import React from "react";
import Link from "next/link";
import { Accessibility, ChevronDown, Contrast, Globe, Loader2, Volume2 } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getLanguageOption } from "@/lib/languages";

export function GovernmentTopBar() {
  const {
    lang,
    setShowLanguageModal,
    isTranslating,
    fontSize,
    setFontSize,
    highContrast,
    toggleHighContrast,
  } = useAccessibility();
  const currentLanguage = getLanguageOption(lang);

  return (
    <div className="bg-[#0B1F33] text-white/90 text-[11px] sm:text-xs border-b border-white/10">
      <a href="#main-content" className="skip-link">
        {lang === "hi" ? "मुख्य सामग्री पर जाएँ" : "Skip to main content"}
      </a>

      <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-1.5 flex flex-nowrap items-center justify-between gap-2 overflow-hidden">
        {/* Left: Government of India Identity */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span className="inline-flex items-center gap-1.5 sm:gap-2 font-semibold tracking-wide text-white whitespace-nowrap">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 27 18"
              aria-label="Flag of India"
              className="w-[18px] h-3 shrink-0 rounded-[2px] ring-1 ring-white/20"
            >
              <rect width="27" height="6" y="0" fill="#FF9933" />
              <rect width="27" height="6" y="6" fill="#FFFFFF" />
              <rect width="27" height="6" y="12" fill="#138808" />
              <circle cx="13.5" cy="9" r="2.2" fill="none" stroke="#000080" strokeWidth="0.45" />
              <circle cx="13.5" cy="9" r="0.4" fill="#000080" />
            </svg>
            {/* */}
            {lang === "hi" ? "भारत सरकार" : "Government of India"}
          </span>
          <span className="hidden sm:inline text-white/35" aria-hidden="true">|</span>
          <span className="hidden sm:inline text-white/80 whitespace-nowrap">
            {lang === "hi" ? "शिक्षा मंत्रालय" : "Ministry of Education"}
          </span>
        </div>

        {/* Right: RTI, Staff Corner, Accessibility & Language Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/rti"
            className="hidden md:inline hover:text-[#E89B32] transition-colors font-medium whitespace-nowrap"
          >
            {lang === "hi" ? "आरटीआई प्रकटीकरण" : "RTI Disclosure"}
          </Link>

          <span className="hidden md:inline text-white/25" aria-hidden="true">|</span>

          <a
            href="https://www.nios.ac.in/staff-corner.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline hover:text-[#E89B32] transition-colors font-medium whitespace-nowrap"
          >
            {lang === "hi" ? "स्टाफ कॉर्नर" : "Staff Corner"}
          </a>

          <span className="hidden lg:inline text-white/25" aria-hidden="true">|</span>

          <Link
            href="#main-content"
            className="hidden lg:inline-flex items-center gap-1 hover:text-[#E89B32] transition-colors whitespace-nowrap"
          >
            {lang === "hi" ? "मुख्य सामग्री" : "Skip to Main Content"}
          </Link>

          <span className="hidden lg:inline text-white/25" aria-hidden="true">|</span>

          <Link
            href="/accessibility"
            className="hidden sm:inline-flex items-center gap-1 hover:text-[#E89B32] transition-colors whitespace-nowrap"
          >
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">
              {lang === "hi" ? "स्क्रीन रीडर एक्सेस" : "Screen Reader Access"}
            </span>
          </Link>

          <span className="hidden sm:inline text-white/25" aria-hidden="true">|</span>

          {/* Font Size Controls */}
          <div className="hidden sm:inline-flex items-center gap-1" role="group" aria-label="Text size controls">
            <Accessibility className="w-3.5 h-3.5 text-white/70 mr-0.5 hidden sm:inline" aria-hidden="true" />
            <span className="hidden xl:inline text-white/75 mr-0.5">
              {lang === "hi" ? "फ़ॉन्ट आकार:" : "Text Size:"}
            </span>
            <button
              type="button"
              onClick={() => setFontSize("sm")}
              aria-label="Decrease font size"
              aria-pressed={fontSize === "sm"}
              className={`px-1.5 py-0.5 rounded text-[11px] font-medium transition-colors ${fontSize === "sm" ? "bg-[#E89B32] text-[#102B46]" : "hover:bg-white/10"
                }`}
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => setFontSize("md")}
              aria-label="Default font size"
              aria-pressed={fontSize === "md"}
              className={`px-1.5 py-0.5 rounded text-[11px] font-medium transition-colors ${fontSize === "md" ? "bg-[#E89B32] text-[#102B46]" : "hover:bg-white/10"
                }`}
            >
              A
            </button>
            <button
              type="button"
              onClick={() => setFontSize("lg")}
              aria-label="Increase font size"
              aria-pressed={fontSize === "lg"}
              className={`px-1.5 py-0.5 rounded text-[11px] font-medium transition-colors ${fontSize === "lg" ? "bg-[#E89B32] text-[#102B46]" : "hover:bg-white/10"
                }`}
            >
              A+
            </button>
          </div>

          {/* High Contrast Toggle */}
          <button
            type="button"
            onClick={toggleHighContrast}
            aria-label="Toggle high contrast mode"
            aria-pressed={highContrast}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium border transition-colors ${highContrast
              ? "bg-[#E89B32] text-[#102B46] border-[#E89B32]"
              : "border-white/25 hover:border-white/50"
              }`}
          >
            <Contrast className="w-3 h-3" aria-hidden="true" />
            <span className="hidden sm:inline">{lang === "hi" ? "उच्च कंट्रास्ट" : "Contrast"}</span>
          </button>

          {/* 22-Language Bhashini Selector */}
          <button
            type="button"
            data-no-translate="true"
            onClick={() => setShowLanguageModal(true)}
            aria-label={`Change website language (current: ${currentLanguage.name})`}
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border border-white/25 hover:border-[#E89B32] hover:bg-white/10 text-white transition-colors text-[11px] font-semibold whitespace-nowrap"
          >
            {isTranslating ? (
              <Loader2 className="w-3 h-3 animate-spin text-[#E89B32]" aria-hidden="true" />
            ) : (
              <Globe className="w-3 h-3 text-[#E89B32]" aria-hidden="true" />
            )}
            <span>{currentLanguage.nativeName}</span>
            <ChevronDown className="w-3 h-3 text-white/70" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
