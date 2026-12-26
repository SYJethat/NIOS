import React from "react";
import { BreadcrumbItem, Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SidebarLink, SidebarNavigation } from "@/components/ui/SidebarNavigation";

interface InnerPageShellProps {
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  sidebarTitle?: string;
  sidebarLinks?: SidebarLink[];
  customSidebar?: React.ReactNode;
  lastUpdated?: string;
  children: React.ReactNode;
}

export function InnerPageShell({
  title,
  subtitle,
  breadcrumbs,
  sidebarTitle,
  sidebarLinks,
  customSidebar,
  lastUpdated = "Verified from Official NIOS Repository",
  children,
}: InnerPageShellProps) {
  const hasSidebar = Boolean(customSidebar || (sidebarLinks && sidebarTitle));

  return (
    <div>
      {/* Institutional Page Banner */}
      <div className="bg-[#102B46] text-white border-b-4 border-[#E89B32]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            {title}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-white/80 max-w-3xl leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className={`grid grid-cols-1 ${hasSidebar ? "lg:grid-cols-12 gap-8" : ""}`}>
          {hasSidebar && (
            <div className="lg:col-span-3 lg:sticky lg:top-28 lg:self-start space-y-6">
              {customSidebar ? (
                customSidebar
              ) : (
                <>
                  {sidebarLinks && sidebarTitle && (
                    <SidebarNavigation title={sidebarTitle} links={sidebarLinks} />
                  )}
                  <div className="p-4 bg-[#F6F7F9] border border-[#E2E7ED] rounded-md text-xs text-[#697586]">
                    <p className="font-bold text-[#102B46] uppercase tracking-wider mb-1">
                      Learner Helpline
                    </p>
                    <p>
                      Toll-Free: <strong className="text-[#102B46]">1800 180 9393</strong>
                    </p>
                    <p className="mt-0.5">
                      Email: <strong className="text-[#102B46]">lsc@nios.ac.in</strong>
                    </p>
                  </div>
                </>
              )}
            </div>
          )}

          <div className={hasSidebar ? "lg:col-span-9 space-y-8" : "space-y-8"}>
            {children}

            <div className="pt-4 border-t border-[#E2E7ED] text-xs text-[#697586] flex items-center justify-between">
              <span>Source Status: {lastUpdated}</span>
              <span>National Institute of Open Schooling (NIOS)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
