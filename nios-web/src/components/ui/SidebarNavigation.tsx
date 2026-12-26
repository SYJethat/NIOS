"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, ExternalLink } from "lucide-react";

export interface SidebarLink {
  label: string;
  href: string;
  external?: boolean;
}

export function SidebarNavigation({
  title,
  links,
}: {
  title: string;
  links: SidebarLink[];
}) {
  const pathname = usePathname();

  return (
    <aside aria-label={`${title} navigation`} className="bg-white border border-[#E2E7ED] rounded-md overflow-hidden">
      <div className="px-4 py-3 bg-[#102B46] text-white border-b-2 border-[#E89B32]">
        <h2 className="text-xs font-bold uppercase tracking-wider">{title}</h2>
      </div>
      <ul className="divide-y divide-[#E2E7ED]">
        {links.map((link, idx) => {
          const active = !link.external && pathname === link.href;
          const itemClass = `flex items-center justify-between gap-2 px-4 py-2.5 text-xs sm:text-sm transition-colors ${
            active
              ? "bg-[#F6F7F9] font-bold text-[#102B46] border-l-4 border-[#E89B32]"
              : "text-[#252E38] hover:bg-[#F6F7F9] hover:text-[#174F7A]"
          }`;

          return (
            <li key={`${link.label}-${idx}`}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={itemClass}
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#697586] shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <Link href={link.href} className={itemClass}>
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-[#697586] shrink-0" aria-hidden="true" />
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
