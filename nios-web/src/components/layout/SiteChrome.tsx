"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { GovernmentTopBar } from "@/components/layout/GovernmentTopBar";
import { MainHeader } from "@/components/layout/MainHeader";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { Footer } from "@/components/layout/Footer";
import { LanguageSelectorModal } from "@/components/layout/LanguageSelectorModal";
import { PageTranslator } from "@/components/layout/PageTranslator";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <LanguageSelectorModal />
      <PageTranslator />
      <GovernmentTopBar />
      <header className="sticky top-0 z-50 w-full">
        <MainHeader />
        <NavigationBar />
      </header>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
