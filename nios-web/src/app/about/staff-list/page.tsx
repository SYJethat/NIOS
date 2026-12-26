import type { Metadata } from "next";
import { AboutPageShell } from "@/components/about/AboutPageShell";
import { StaffListClientView } from "@/components/about/StaffListClientView";
import { STAFF_LIST_UPDATED } from "@/data/staff-list";

export const metadata: Metadata = {
  title: "Staff List | NIOS",
  description: `Official NIOS Staff List (Last updated ${STAFF_LIST_UPDATED}) covering Chairman Office, Administration, Academic, Vocational, Evaluation, and Regional Centres.`,
};

export default function StaffListPage() {
  return (
    <AboutPageShell
      title="NIOS Staff List"
      subtitle={`Official directory of NIOS officers and staff across Headquarters, Departments, and Regional Centres (Last updated: ${STAFF_LIST_UPDATED}).`}
      breadcrumbs={[
        { label: "About NIOS", href: "/about" },
        { label: "Staff List" },
      ]}
    >
      <StaffListClientView />
    </AboutPageShell>
  );
}
