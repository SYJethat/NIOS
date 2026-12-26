import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter, Manrope, Noto_Sans_Devanagari, Geist } from "next/font/google";
import "./globals.css";
import { AccessibilityProvider } from "@/context/AccessibilityContext";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "National Institute of Open Schooling (NIOS) | Ministry of Education, Govt. of India",
    template: "%s | National Institute of Open Schooling (NIOS)",
  },
  description:
    "Official portal of the National Institute of Open Schooling (NIOS), an autonomous institution under the Ministry of Education, Government of India — providing Open Basic Education, Secondary, Senior Secondary, and Vocational Education.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", inter.variable, manrope.variable, devanagari.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-full flex flex-col bg-white text-[#252E38]">
        <TooltipProvider>
          <AccessibilityProvider>
            <Suspense fallback={null}>
              <SiteChrome>{children}</SiteChrome>
            </Suspense>
          </AccessibilityProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
