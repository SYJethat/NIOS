import type { Metadata } from "next";
import { AdmissionVideosClientView } from "@/components/admission/AdmissionVideosClientView";

export const metadata: Metadata = {
  title: "Admission Procedure & Videos | NIOS Media",
  description:
    "NIOS Videos on Admission Procedure & Related Information — Official video guides for Courses, Sessions, Scheme of Admission, Eligibility, Fees, and TMA.",
};

export default function MediaAdmissionVideosPage() {
  return <AdmissionVideosClientView sidebarVariant="media" />;
}
