"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const TextHoverEffect = ({
  text,
  duration,
  className,
}: {
  text: string;
  duration?: number;
  automatic?: boolean;
  className?: string;
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });

  useEffect(() => {
    if (svgRef.current && cursor) {
      const svgRect = svgRef.current.getBoundingClientRect();
      if (svgRect.width > 0 && svgRect.height > 0) {
        const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100;
        const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100;
        setMaskPosition({
          cx: `${cxPercentage}%`,
          cy: `${cyPercentage}%`,
        });
      }
    }
  }, [cursor]);

  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const isMultiLine = lines.length > 1;
  const isLong = !isMultiLine && text.length > 10;
  const viewBox = isMultiLine ? "0 0 1200 230" : isLong ? "0 0 1200 120" : "0 0 300 100";

  const renderLines = (
    variant: "base" | "animated" | "gradient",
    extraClass: string,
    style?: React.CSSProperties,
    mask?: string
  ) => {
    return lines.map((line, i) => {
      const yPos = isMultiLine ? `${32 + i * 44}%` : "50%";
      const fontSize = isMultiLine ? "text-[82px]" : isLong ? "text-[52px]" : "text-7xl";
      const commonProps = {
        x: "50%",
        y: yPos,
        textAnchor: "middle" as const,
        dominantBaseline: "middle" as const,
        className: cn("fill-transparent font-sans font-extrabold", fontSize, extraClass),
      };

      if (variant === "animated") {
        return (
          <motion.text
            key={`${variant}-${i}`}
            {...commonProps}
            strokeWidth="0.9"
            initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
            animate={{ strokeDashoffset: 0, strokeDasharray: 1000 }}
            transition={{ duration: 4, ease: "easeInOut" }}
          >
            {line}
          </motion.text>
        );
      }

      if (variant === "gradient") {
        return (
          <text
            key={`${variant}-${i}`}
            {...commonProps}
            stroke="url(#textGradient)"
            strokeWidth="1.2"
            mask={mask}
          >
            {line}
          </text>
        );
      }

      return (
        <text
          key={`${variant}-${i}`}
          {...commonProps}
          strokeWidth="0.9"
          style={style}
        >
          {line}
        </text>
      );
    });
  };

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className={cn("select-none uppercase cursor-pointer", className)}
    >
      <defs>
        <linearGradient
          id="textGradient"
          gradientUnits="userSpaceOnUse"
          cx="50%"
          cy="50%"
          r="25%"
        >
          {hovered && (
            <>
              <stop offset="0%" stopColor="#E89B32" />
              <stop offset="25%" stopColor="#ef4444" />
              <stop offset="50%" stopColor="#80eeb4" />
              <stop offset="75%" stopColor="#3ca2fa" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </>
          )}
        </linearGradient>

        <motion.radialGradient
          id="revealMask"
          gradientUnits="userSpaceOnUse"
          r="22%"
          initial={{ cx: "50%", cy: "50%" }}
          animate={maskPosition}
          transition={{ duration: duration ?? 0, ease: "easeOut" }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id="textMask">
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="url(#revealMask)"
          />
        </mask>
      </defs>

      {renderLines("base", "stroke-white/30", { opacity: hovered ? 0.85 : 0.3 })}
      {renderLines("animated", "stroke-[#3ca2fa]/75")}
      {renderLines("gradient", "", undefined, "url(#textMask)")}
    </svg>
  );
};

export const FooterBackgroundGradient = () => {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(125% 125% at 50% 10%, rgba(16, 43, 70, 0.92) 50%, rgba(60, 162, 250, 0.22) 100%)",
      }}
    />
  );
};
