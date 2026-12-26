"use client";

import React from "react";
import { ArrowUp, Moon, Sun } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";

function handleScrollTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

export function ThemeToggle() {
  const { highContrast, toggleHighContrast } = useAccessibility();

  const setLight = () => {
    if (highContrast) toggleHighContrast();
    document.documentElement.classList.remove("dark");
  };

  const setDark = () => {
    if (!highContrast) toggleHighContrast();
    document.documentElement.classList.add("dark");
  };

  return (
    <div className="flex items-center justify-center">
      <div className="flex items-center rounded-full border border-dotted border-white/40 bg-[#0B1F33] px-1 py-1">
        <button
          type="button"
          onClick={setLight}
          aria-label="Standard light mode"
          aria-pressed={!highContrast}
          className={`mr-2 rounded-full p-1.5 transition-colors ${
            !highContrast
              ? "bg-[#E89B32] text-[#102B46]"
              : "text-white/80 hover:bg-white/10"
          }`}
        >
          <Sun className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleScrollTop}
          aria-label="Scroll to top"
          className="rounded-full p-1.5 text-white hover:bg-white/10 transition-colors"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={setDark}
          aria-label="High contrast dark mode"
          aria-pressed={highContrast}
          className={`ml-2 rounded-full p-1.5 transition-colors ${
            highContrast
              ? "bg-[#E89B32] text-[#102B46]"
              : "text-white/80 hover:bg-white/10"
          }`}
        >
          <Moon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default ThemeToggle;
