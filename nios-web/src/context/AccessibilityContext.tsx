"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  Language,
  SUPPORTED_LANGUAGE_CODES,
} from "@/lib/languages";

export type { Language };
export type FontSize = "sm" | "md" | "lg";

const STORAGE_KEY = "nios_preferred_language";

interface AccessibilityContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  fontSize: FontSize;
  setFontSize: (s: FontSize) => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  showLanguageModal: boolean;
  setShowLanguageModal: (open: boolean) => void;
  isTranslating: boolean;
  setIsTranslating: (translating: boolean) => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue>({
  lang: "en",
  setLang: () => {},
  fontSize: "md",
  setFontSize: () => {},
  highContrast: false,
  toggleHighContrast: () => {},
  showLanguageModal: false,
  setShowLanguageModal: () => {},
  isTranslating: false,
  setIsTranslating: () => {},
});

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");
  const [fontSize, setFontSize] = useState<FontSize>("md");
  const [highContrast, setHighContrast] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);

  // On initial mount, load saved language or prompt the user to choose one
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGUAGE_CODES.has(saved)) {
        setLangState(saved as Language);
      } else {
        setShowLanguageModal(true);
      }
    } catch {
      setShowLanguageModal(true);
    }
  }, []);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
    setShowLanguageModal(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute("data-font-size", fontSize);
  }, [fontSize]);

  useEffect(() => {
    document.documentElement.setAttribute("data-contrast", highContrast ? "high" : "normal");
  }, [highContrast]);

  return (
    <AccessibilityContext.Provider
      value={{
        lang,
        setLang,
        fontSize,
        setFontSize,
        highContrast,
        toggleHighContrast: () => setHighContrast((prev) => !prev),
        showLanguageModal,
        setShowLanguageModal,
        isTranslating,
        setIsTranslating,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  return useContext(AccessibilityContext);
}
