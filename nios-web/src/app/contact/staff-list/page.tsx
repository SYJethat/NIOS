import type { Metadata } from "next";
import { ContactPageShell } from "@/components/contact/ContactPageShell";
import { StaffListClientView } from "@/components/about/StaffListClientView";
import { STAFF_LIST_UPDATED } from "@/data/staff-list";

export const metadata: Metadata = {
  title: "NIOS Staff List | Contact Us",
  description: `Official NIOS Staff List (Last updated ${STAFF_LIST_UPDATED}) covering Headquarters, Departments, and Regional Centres.`,
};

export default function ContactStaffListPage() {
  return (
    <ContactPageShell
      title="NIOS Staff List"
      subtitle={`Official directory of NIOS officers and staff across Headquarters, Departments, and Regional Centres (Last updated: ${STAFF_LIST_UPDATED}).`}
      breadcrumbs={[
        { label: "Contact Us", href: "/contact" },
        { label: "Staff List" },
      ]}
    >
      <StaffListClientView />
    </ContactPageShell>
  );
}
