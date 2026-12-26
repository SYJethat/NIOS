"use client";

import React from "react";
import { Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAccessibility } from "@/context/AccessibilityContext";
import { Language, SUPPORTED_LANGUAGES } from "@/lib/languages";

export function LanguageSelectorModal() {
  const { lang, setLang, showLanguageModal, setShowLanguageModal } =
    useAccessibility();

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setLang(lang);
    } else {
      setShowLanguageModal(true);
    }
  };

  const handleSelect = (code: Language) => {
    setLang(code);
  };

  return (
    <Dialog open={showLanguageModal} onOpenChange={handleOpenChange}>
      <DialogContent
        data-no-translate="true"
        className="sm:max-w-3xl max-h-[88vh] flex flex-col p-0 overflow-hidden border border-[#102B46]/15 shadow-2xl bg-white"
      >
        <DialogTitle className="sr-only">
          Select Language
        </DialogTitle>

        {/* 22 Languages + English Cards */}
        <div className="px-6 py-6 pt-10 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {SUPPORTED_LANGUAGES.map((item) => {
              const isSelected = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleSelect(item.code)}
                  aria-pressed={isSelected}
                  className={`group text-left px-3.5 py-2.5 rounded-lg border transition-all flex items-center justify-between gap-2 ${
                    isSelected
                      ? "bg-[#102B46] text-white border-[#102B46] shadow-sm"
                      : "bg-white hover:bg-[#102B46]/5 border-slate-200 hover:border-[#102B46]/40 text-slate-800"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-sm truncate">
                      {item.nativeName}
                    </div>
                    <div
                      className={`text-[11px] truncate ${
                        isSelected ? "text-white/80" : "text-slate-500"
                      }`}
                    >
                      {item.name}
                      {item.region ? ` • ${item.region}` : ""}
                    </div>
                  </div>
                  {isSelected && (
                    <Check
                      className="w-4 h-4 text-[#E89B32] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
