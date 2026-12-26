"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MarqueeGalleryImage {
  id?: string;
  src: string;
  title?: string;
  category?: string;
  caption?: string;
}

interface AnimatedMarqueeHeroProps {
  tagline: string;
  title: React.ReactNode;
  description: string;
  ctaText: string;
  ctaHref?: string;
  images: Array<string | MarqueeGalleryImage>;
  className?: string;
}

const ActionButton = ({ children, href }: { children: React.ReactNode; href: string }) => (
  <Link href={href}>
    <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="mt-8 inline-block px-8 py-3 rounded-full bg-[#102B46] text-white font-semibold shadow-lg transition-colors hover:bg-[#174F7A] focus:outline-none focus:ring-2 focus:ring-[#E89B32]"
    >
      {children}
    </motion.span>
  </Link>
);

export const AnimatedMarqueeHero: React.FC<AnimatedMarqueeHeroProps> = ({
  tagline,
  title,
  description,
  ctaText,
  ctaHref = "/gallery",
  images,
  className,
}) => {
  const [selected, setSelected] = useState<MarqueeGalleryImage | null>(null);

  const normalized: MarqueeGalleryImage[] = images.map((item, idx) =>
    typeof item === "string"
      ? { id: `img-${idx}`, src: item, title: `Gallery Image ${idx + 1}` }
      : item
  );

  // Duplicate images for a seamless infinite loop
  const duplicatedImages = [...normalized, ...normalized, ...normalized];

  const FADE_IN_ANIMATION_VARIANTS = {
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  return (
    <>
      <div
        className={cn(
          "relative w-full h-[85vh] min-h-[680px] overflow-hidden bg-white flex flex-col items-center justify-center text-center px-4",
          className
        )}
      >
        <div className="z-10 flex flex-col items-center pb-44 sm:pb-52">
          {/* Tagline */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={FADE_IN_ANIMATION_VARIANTS}
            className="mb-4 inline-block rounded-full border border-[#E2E7ED] bg-[#F6F7F9]/90 px-4 py-1.5 text-sm font-semibold text-[#174F7A] backdrop-blur-sm"
          >
            {tagline}
          </motion.div>

          {/* Main Title */}
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-[#102B46]"
          >
            {typeof title === "string"
              ? title.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    variants={FADE_IN_ANIMATION_VARIANTS}
                    className="inline-block"
                  >
                    {word}&nbsp;
                  </motion.span>
                ))
              : title}
          </motion.h2>

          {/* Description */}
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={FADE_IN_ANIMATION_VARIANTS}
            transition={{ delay: 0.25 }}
            className="mt-5 max-w-xl text-base sm:text-lg text-[#697586]"
          >
            {description}
          </motion.p>

          {/* Call to Action Button */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={FADE_IN_ANIMATION_VARIANTS}
            transition={{ delay: 0.35 }}
          >
            <ActionButton href={ctaHref}>{ctaText}</ActionButton>
          </motion.div>
        </div>

        {/* Animated Image Marquee (Exact Mask + Tilted Cards + Clickable) */}
        <div className="absolute bottom-0 left-0 w-full h-1/3 md:h-2/5 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]">
          <motion.div
            className="flex gap-4 w-max"
            animate={{
              x: ["-33.333%", "0%"],
              transition: {
                ease: "linear",
                duration: 35,
                repeat: Infinity,
              },
            }}
          >
            {duplicatedImages.map((img, index) => (
              <button
                key={`${img.src}-${index}`}
                type="button"
                onClick={() => setSelected(img)}
                aria-label={img.title ? `View ${img.title}` : `Showcase image ${index + 1}`}
                className="relative aspect-[3/4] h-48 md:h-64 flex-shrink-0 cursor-pointer group focus-visible:outline-2"
                style={{
                  rotate: `${index % 2 === 0 ? -2 : 5}deg`,
                }}
              >
                <Image
                  src={img.src}
                  alt={img.title || `Showcase image ${index + 1}`}
                  fill
                  className="w-full h-full object-cover rounded-2xl shadow-md group-hover:ring-2 group-hover:ring-[#E89B32] transition-all"
                />
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Clickable Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title || "Gallery Image"}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#102B46] text-white">
              <div>
                {selected.category && (
                  <p className="text-[11px] uppercase tracking-wider text-[#E89B32] font-bold">
                    {selected.category}
                  </p>
                )}
                <h3 className="text-sm sm:text-base font-bold">{selected.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
                className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative h-[55vh] w-full bg-[#0B1F33]">
              <Image
                src={selected.src}
                alt={selected.title || "NIOS Gallery Photo"}
                fill
                className="object-contain"
              />
            </div>
            {selected.caption && (
              <div className="px-5 py-3 text-sm text-[#252E38] bg-[#F6F7F9] border-t border-[#E2E7ED]">
                {selected.caption}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
