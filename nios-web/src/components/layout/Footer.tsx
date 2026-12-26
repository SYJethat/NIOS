import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { FOOTER_DATA } from "@/data/footer";
import { GOVERNMENT_LINKS } from "@/data/homepage";
import ThemeToggle from "@/components/ui/footer";
import { FooterBackgroundGradient } from "@/components/ui/hover-footer";

export function Footer() {
  return (
    <footer className="bg-[#0B1F33] relative h-fit overflow-hidden border-t-4 border-[#E89B32] mt-auto text-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 pt-12 pb-6 z-40 relative">
        {/* Top Grid (Brand + Links + Contact) */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 pb-8 sm:pb-10">
          {/* Brand Section */}
          <div className="col-span-2 lg:col-span-4 flex flex-col space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative h-14 w-60 rounded-md bg-white px-2 py-1 shrink-0">
                <Image
                  src="/images/logos/nios-footer-logo.jpg"
                  alt="National Institute of Open Schooling (NIOS) — An autonomous institution under Ministry of Education, Govt. of India"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div className="relative h-14 w-28 rounded-md bg-white px-2 py-1 shrink-0">
                <Image
                  src="/images/logos/edu-logo.png"
                  alt="Ministry of Education, Government of India"
                  fill
                  className="object-contain p-1"
                />
              </div>
            </div>
            <p className="text-[13px] font-semibold text-white/95 leading-relaxed">
              Established in November 1989 by the Ministry of Education, Government of India —
              delivering inclusive Open Basic Education, Secondary, Senior Secondary, and Vocational
              programmes worldwide.
            </p>
            <div>
              <span className="inline-block px-3 py-1 rounded bg-[#081726] border border-[#E89B32]/50 font-mono text-xs font-bold text-[#E89B32]">
                Visitors: {FOOTER_DATA.visitorNumber}
              </span>
            </div>
          </div>

          {/* Link Sections */}
          {FOOTER_DATA.columns.map((section) => (
            <div key={section.title} className="col-span-1 lg:col-span-2">
              <h3 className="text-[#E89B32] text-xs sm:text-sm font-extrabold uppercase tracking-wider mb-3.5 sm:mb-5">
                {section.title}
              </h3>
              <ul className="space-y-2.5 text-[13px] font-semibold">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white hover:text-[#3ca2fa] hover:underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Us Section */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-[#E89B32] text-xs sm:text-sm font-extrabold uppercase tracking-wider mb-3.5 sm:mb-5">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-[13px] font-semibold text-white">
              <li className="flex items-start space-x-2.5">
                <Mail size={17} className="text-[#3ca2fa] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${FOOTER_DATA.headquarters.email}`}
                  className="hover:text-[#3ca2fa] transition-colors break-all"
                >
                  {FOOTER_DATA.headquarters.email}
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone size={17} className="text-[#3ca2fa] shrink-0" aria-hidden="true" />
                <a
                  href="tel:18001809393"
                  className="hover:text-[#3ca2fa] transition-colors"
                >
                  {FOOTER_DATA.headquarters.tollFree}
                </a>
              </li>
              <li className="flex items-start space-x-2.5">
                <MapPin size={17} className="text-[#3ca2fa] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{FOOTER_DATA.headquarters.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Government Portals Strip (Centered, Wrapped) */}
        <div className="py-3.5 border-t border-white/15 flex flex-col sm:flex-row flex-wrap items-center justify-center text-center gap-x-5 gap-y-2 text-xs font-bold">
          <span className="text-[#E89B32] uppercase tracking-wider shrink-0">
            Government Portals:
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 xl:gap-x-5">
            {GOVERNMENT_LINKS.map((g) => (
              <a
                key={g.url}
                href={g.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white hover:text-[#3ca2fa] transition-colors"
              >
                <span>{g.name}</span>
                <ExternalLink className="w-3 h-3 opacity-80 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <hr className="border-t border-white/20 my-3" />

        {/* Legal Warning & Accessibility Statement (Compact) */}
        <div className="space-y-1.5 mb-3 text-center text-xs font-semibold text-white/95 leading-snug">
          {/* <p className="px-3 py-2 rounded bg-[#081726]/70 border border-[#E89B32]/40">
            <a
              href={FOOTER_DATA.copyrightWarning.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E89B32] transition-colors"
            >
              {FOOTER_DATA.copyrightWarning.text}
            </a>
          </p> */}
          <p>{FOOTER_DATA.accessibilityStatement}</p>
        </div>

        {/* Footer Bottom: Social Icons + Policies + Copyright + Visitor Counter + ThemeToggle */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-3 text-xs font-bold text-white pb-3">
          {/* Social Icons */}
          <div className="flex items-center space-x-5 text-white">
            <a
              href="https://www.facebook.com/NIOSHQ/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NIOS on Facebook"
              className="hover:text-[#3ca2fa] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.3l.7-3H13V9.5c0-.28.22-.5.5-.5z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/nioshq/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NIOS on Instagram"
              className="hover:text-[#3ca2fa] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
              </svg>
            </a>
            <a
              href="https://twitter.com/niostwit"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NIOS on X (Twitter)"
              className="hover:text-[#3ca2fa] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@NIOSLive"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NIOS on YouTube"
              className="hover:text-[#3ca2fa] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.2 28.7 28.7 0 0 0 1.93 12a28.7 28.7 0 0 0 .49 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22.07 12a28.7 28.7 0 0 0-.49-4.81zM10 15V9l5.2 3-5.2 3z" />
              </svg>
            </a>
            <a
              href="https://whatsapp.com/channel/0029Vb6LK1QGzzKQXibcVi1X"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NIOS on WhatsApp Channel"
              className="hover:text-[#3ca2fa] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3s.75-2.12 1.01-2.41c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
              </svg>
            </a>
          </div>

          {/* Policy Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            {FOOTER_DATA.policies.map((p) =>
              p.external ? (
                <a
                  key={p.label}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#3ca2fa]  transition-colors"
                >
                  {p.label}
                </a>
              ) : (
                <Link
                  key={p.label}
                  href={p.href}
                  className="hover:text-[#3ca2fa]  transition-colors"
                >
                  {p.label}
                </Link>
              )
            )}
          </div>

          {/* Copyright & ThemeToggle */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <p>© 2026 The National Institute of Open Schooling. All Rights Reserved.</p>
            <ThemeToggle />
          </div>
        </div>

        {/* Attribution & Compliance Badges */}
        <div className="pt-3 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-2 text-xs font-bold text-white">
          <p>
            This site is designed, hosted and maintained by{" "}
            <a
              href="http://jethat.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E89B32] hover:underline underline-offset-4 transition-colors"
            >
              JetHat Cyber Security Pvt. Ltd
            </a>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {FOOTER_DATA.complianceBadges.map((badge) => (
              <span
                key={badge}
                className="px-2.5 py-1 rounded bg-[#081726] border border-white/25 text-xs font-bold text-white"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
}
