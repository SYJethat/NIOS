import type { Metadata } from "next";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";
import { TendersClientView } from "@/components/tenders/TendersClientView";

export const metadata: Metadata = {
  title: "Tender Notices & Procurement",
  description:
    "Active tender notices, shortlisted bids, corrigendums, NITs, and procurement updates from NIOS Headquarters, NOIDA.",
};

export default function TendersPage() {
  return (
    <InnerPageShell
      title="Tender Notices & Procurement"
      subtitle="Official Notices Inviting Tender (NIT), shortlisted results, corrigendums, and e-procurement schedules."
      breadcrumbs={[
        { label: "Notifications", href: "/notifications" },
        { label: "Tenders" },
      ]}
      customSidebar={<InformationAboutSidebar />}
    >
      <TendersClientView />
    </InnerPageShell>
  );
}
