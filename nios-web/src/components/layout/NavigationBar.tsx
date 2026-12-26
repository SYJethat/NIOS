"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, ChevronRight, ExternalLink, Home, Menu, Search, X } from "lucide-react";
import { MAIN_NAVIGATION, NavItem } from "@/data/navigation";
import { useAccessibility } from "@/context/AccessibilityContext";
import { DropdownSlider, SLIDER_SECTIONS } from "@/components/layout/ContactDropdownSlider";

export function NavigationBar() {
  const pathname = usePathname();
  const router = useRouter();
  const { lang } = useAccessibility();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [openSubLabel, setOpenSubLabel] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);
  const [mobileSubExpanded, setMobileSubExpanded] = useState<string | null>(null);
  const [mobileQuery, setMobileQuery] = useState("");
  const navRef = useRef<HTMLElement>(null);

  const handleMobileSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = mobileQuery.trim();
    setMobileOpen(false);
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  const activeItem: NavItem | undefined = MAIN_NAVIGATION.find((n) => n.id === openMenuId);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenuId(null);
        setOpenSubLabel(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
        setOpenSubLabel(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const closeAll = () => {
    setOpenMenuId(null);
    setOpenSubLabel(null);
  };

  return (
    <nav
      ref={navRef}
      aria-label="Primary Navigation"
      className="relative z-40 w-full bg-[#102B46] text-white shadow-md border-b-2 border-[#E89B32]"
      onMouseLeave={closeAll}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center justify-between">
          <ul className="flex items-center flex-wrap">
            {MAIN_NAVIGATION.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              const hasGroups = Boolean(item.groups && item.groups.length > 0);
              const isOpen = openMenuId === item.id;

              return (
                <li
                  key={item.id}
                  onMouseEnter={() => {
                    setOpenMenuId(hasGroups ? item.id : null);
                    setOpenSubLabel(null);
                  }}
                  className="relative"
                >
                  <Link
                    href={item.href}
                    onFocus={() => {
                      setOpenMenuId(hasGroups ? item.id : null);
                      setOpenSubLabel(null);
                    }}
                    onClick={closeAll}
                    aria-haspopup={hasGroups ? "true" : undefined}
                    aria-expanded={hasGroups ? isOpen : undefined}
                    className={`inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-3 text-[13.5px] font-semibold tracking-tight transition-colors border-b-2 ${isActive || isOpen
                      ? "bg-[#174F7A] text-white border-[#E89B32]"
                      : "text-white border-transparent hover:bg-[#174F7A]/80 hover:text-white"
                      }`}
                  >
                    <span>{lang === "hi" ? item.labelHi : item.label}</span>
                    {hasGroups && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 opacity-85 transition-transform ${isOpen ? "rotate-180" : ""
                          }`}
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mobile Header Row */}
        <div className="flex lg:hidden items-center justify-between py-2.5">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className={`inline-flex items-center gap-1.5 text-sm font-bold tracking-wide transition-colors ${
              pathname === "/" ? "text-[#E89B32]" : "text-white/95 hover:text-[#E89B32]"
            }`}
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>{lang === "hi" ? "मुख्य पृष्ठ" : "Home"}</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#174F7A] text-white text-xs font-semibold border border-white/15"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{mobileOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Dropdown + Sub-Dropdowns */}
      {activeItem && activeItem.groups && (
        <div className="hidden lg:block absolute left-0 right-0 bg-white text-[#252E38] border-b-2 border-[#E2E7ED] shadow-xl">
          <div className="max-w-[1600px] mx-auto px-8 py-6">
            <div className="flex items-center justify-between border-b border-[#E2E7ED] pb-3 mb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#174F7A]">
                  {lang === "hi" ? "एनआईओएस अनुभाग" : "NIOS Section"}
                </p>
                <h2 className="text-lg font-bold text-[#102B46]">
                  {lang === "hi" ? activeItem.labelHi : activeItem.label}
                </h2>
              </div>
              <Link
                href={activeItem.href}
                onClick={closeAll}
                className="text-xs font-bold text-[#174F7A] hover:text-[#102B46] underline underline-offset-4"
              >
                {lang === "hi" ? "सभी देखें →" : `Explore ${activeItem.label} →`}
              </Link>
            </div>

            <div className="flex items-start justify-between gap-8">
              <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-6">
                {activeItem.groups.map((group) => (
                  <div key={group.groupTitle}>
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#697586] mb-2.5">
                      {lang === "hi" && group.groupTitleHi ? group.groupTitleHi : group.groupTitle}
                    </h3>
                    <ul className="space-y-1">
                      {group.items.map((sub) => {
                        const hasSubDropdown = Boolean(sub.subItems && sub.subItems.length > 0);
                        const isSubOpen = openSubLabel === sub.label;

                        return (
                          <li
                            key={sub.label}
                            onMouseEnter={() => setOpenSubLabel(hasSubDropdown ? sub.label : null)}
                            className="relative"
                          >
                            <div className="flex items-start justify-between gap-2 p-2 rounded hover:bg-[#F6F7F9] transition-colors group">
                              {sub.external ? (
                                <a
                                  href={sub.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={closeAll}
                                  className="flex-1"
                                >
                                  <div className="flex items-center gap-1.5 text-sm font-bold text-[#102B46] group-hover:text-[#174F7A]">
                                    <span>{sub.label}</span>
                                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                                  </div>
                                  {sub.description && (
                                    <p className="text-xs text-[#697586] mt-0.5">{sub.description}</p>
                                  )}
                                </a>
                              ) : (
                                <Link
                                  href={sub.href}
                                  onClick={closeAll}
                                  className="flex-1"
                                >
                                  <div className="text-sm font-bold text-[#102B46] group-hover:text-[#174F7A]">
                                    {sub.label}
                                  </div>
                                  {sub.description && (
                                    <p className="text-xs text-[#697586] mt-0.5">{sub.description}</p>
                                  )}
                                </Link>
                              )}

                              {hasSubDropdown && (
                                <button
                                  type="button"
                                  onClick={() => setOpenSubLabel(isSubOpen ? null : sub.label)}
                                  aria-expanded={isSubOpen}
                                  aria-label={`Toggle ${sub.label} sub-menu`}
                                  className="p-1 rounded text-[#174F7A] hover:bg-[#E2E7ED]/70 shrink-0 mt-0.5"
                                >
                                  <ChevronRight
                                    className={`w-4 h-4 transition-transform ${isSubOpen ? "rotate-90" : ""
                                      }`}
                                  />
                                </button>
                              )}
                            </div>

                            {/* 3rd-Level Sub-Dropdown List */}
                            {hasSubDropdown && isSubOpen && sub.subItems && (
                              <ul className="ml-3 mb-2 pl-3 border-l-2 border-[#E89B32] space-y-1 bg-[#F6F7F9]/70 py-1.5 pr-2 rounded-r">
                                {sub.subItems.map((nested) => (
                                  <li key={nested.label}>
                                    {nested.external ? (
                                      <a
                                        href={nested.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={closeAll}
                                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#174F7A] hover:text-[#102B46] py-0.5"
                                      >
                                        <span>{nested.label}</span>
                                        <ExternalLink className="w-3 h-3 opacity-70" />
                                      </a>
                                    ) : (
                                      <Link
                                        href={nested.href}
                                        onClick={closeAll}
                                        className="block text-xs font-semibold text-[#174F7A] hover:text-[#102B46] py-0.5"
                                      >
                                        {nested.label}
                                      </Link>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
              {SLIDER_SECTIONS.has(activeItem.id) && (
                <div className="w-80 xl:w-96 shrink-0">
                  <DropdownSlider key={activeItem.id} sectionId={activeItem.id} onNavigate={closeAll} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer with Search + Collapsible Dropdowns & Sub-Dropdowns */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0E243B] border-t border-white/10 max-h-[75vh] overflow-y-auto">
          <form onSubmit={handleMobileSearch} role="search" className="p-4 pb-2 border-b border-white/10">
            <label htmlFor="mobile-menu-search" className="sr-only">
              Search NIOS portal
            </label>
            <div className="relative">
              <input
                id="mobile-menu-search"
                type="search"
                value={mobileQuery}
                onChange={(e) => setMobileQuery(e.target.value)}
                placeholder={
                  lang === "hi"
                    ? "पाठ्यक्रम, अधिसूचना, केंद्र खोजें..."
                    : "Search courses, notices, centres..."
                }
                className="w-full h-9 pl-3 pr-10 text-xs bg-white border border-[#E2E7ED] rounded text-[#252E38] placeholder:text-[#697586] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit mobile search"
                className="absolute right-1 top-1 h-7 w-7 flex items-center justify-center rounded bg-[#102B46] text-white"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </form>
          <ul className="divide-y divide-white/10 px-4 py-2">
            {MAIN_NAVIGATION.map((item) => {
              const hasGroups = Boolean(item.groups && item.groups.length > 0);
              const isExpanded = mobileExpandedId === item.id;
              return (
                <li key={item.id} className="py-2">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm font-semibold text-white py-1"
                    >
                      {lang === "hi" ? item.labelHi : item.label}
                    </Link>
                    {hasGroups && (
                      <button
                        type="button"
                        onClick={() => setMobileExpandedId(isExpanded ? null : item.id)}
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${item.label} submenu`}
                        className="p-1.5 rounded bg-white/10 text-white"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                        />
                      </button>
                    )}
                  </div>
                  {hasGroups && isExpanded && item.groups && (
                    <div className="mt-2 pl-3 border-l-2 border-[#E89B32] space-y-3">
                      {item.groups.map((grp) => (
                        <div key={grp.groupTitle}>
                          <p className="text-[11px] uppercase tracking-wider text-white/70 font-bold mb-1">
                            {grp.groupTitle}
                          </p>
                          <ul className="space-y-1">
                            {grp.items.map((sub) => {
                              const hasSub = Boolean(sub.subItems && sub.subItems.length > 0);
                              const isSubOpen = mobileSubExpanded === sub.label;
                              return (
                                <li key={sub.label}>
                                  <div className="flex items-center justify-between">
                                    {sub.external ? (
                                      <a
                                        href={sub.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => setMobileOpen(false)}
                                        className="inline-flex items-center gap-1 text-xs font-medium text-white/90 py-1 hover:text-[#E89B32]"
                                      >
                                        <span>{sub.label}</span>
                                        <ExternalLink className="w-3 h-3" />
                                      </a>
                                    ) : (
                                      <Link
                                        href={sub.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block text-xs font-medium text-white/90 py-1 hover:text-[#E89B32]"
                                      >
                                        {sub.label}
                                      </Link>
                                    )}
                                    {hasSub && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setMobileSubExpanded(isSubOpen ? null : sub.label)
                                        }
                                        aria-expanded={isSubOpen}
                                        aria-label={`Toggle ${sub.label} nested links`}
                                        className="p-1 text-white/80"
                                      >
                                        <ChevronDown
                                          className={`w-3.5 h-3.5 transition-transform ${isSubOpen ? "rotate-180" : ""
                                            }`}
                                        />
                                      </button>
                                    )}
                                  </div>

                                  {hasSub && isSubOpen && sub.subItems && (
                                    <ul className="pl-3 ml-1 border-l border-white/25 space-y-1 py-1">
                                      {sub.subItems.map((nested) => (
                                        <li key={nested.label}>
                                          {nested.external ? (
                                            <a
                                              href={nested.href}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              onClick={() => setMobileOpen(false)}
                                              className="inline-flex items-center gap-1 text-[11px] text-[#E89B32] py-0.5"
                                            >
                                              <span>{nested.label}</span>
                                              <ExternalLink className="w-2.5 h-2.5" />
                                            </a>
                                          ) : (
                                            <Link
                                              href={nested.href}
                                              onClick={() => setMobileOpen(false)}
                                              className="block text-[11px] text-[#E89B32] py-0.5"
                                            >
                                              {nested.label}
                                            </Link>
                                          )}
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
