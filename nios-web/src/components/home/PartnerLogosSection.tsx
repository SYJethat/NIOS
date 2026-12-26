import React from "react";
import Image from "next/image";
import { MotionReveal } from "@/components/ui/MotionPrimitives";

const PARTNER_LOGOS = [
  {
    name: "Ministry of Education",
    src: "/images/logos/edu-logo.png",
    href: "https://www.education.gov.in/",
  },
  {
    name: "National Portal of India",
    src: "/images/logos/india-gov.gif",
    href: "https://www.india.gov.in/",
  },
  {
    name: "National Education Policy 2020",
    src: "/images/logos/image.png",
    href: "https://www.education.gov.in/",
  },
  {
    name: "Azadi Ka Amrit Mahotsav",
    src: "/images/logos/amrit-mahotsav.png",
    href: "https://www.nios.ac.in/AKAM_activity.aspx",
  },
  {
    name: "Swachh Bharat Mission",
    src: "/images/logos/swachh-bharat.png",
    href: "https://swachhbharatmission.ddws.gov.in/",
  },
  {
    name: "NIOS Open Educational Resources",
    src: "/images/logos/oer-logo.png",
    href: "https://digitallibrary.nios.ac.in/",
  },
  {
    name: "Jethat Cyber Security Pvt Ltd",
    src: "/images/logos/jethat-logo.png",
    href: "https://jethat.in/",
  },
];

export function PartnerLogosSection() {
  return (
    <section
      aria-label="Government and Institutional Partners"
      className="py-12 bg-white border-t border-[#E2E7ED]"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal className="relative overflow-x-auto no-scrollbar py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max items-center gap-12 sm:gap-16 px-6 animate-nios-marquee">
            {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((partner, idx) => (
              <a
                key={`${partner.name}-${idx}`}
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                title={partner.name}
                aria-label={partner.name}
                className="relative h-14 w-36 shrink-0 hover:scale-110 transition-transform duration-200"
              >
                <Image
                  src={partner.src}
                  alt={partner.name}
                  fill
                  unoptimized={partner.src.endsWith(".gif")}
                  className="object-contain"
                />
              </a>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
