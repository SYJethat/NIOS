import type { Metadata } from "next";
import { RecruitmentClientView } from "@/components/notifications/RecruitmentClientView";

export const metadata: Metadata = {
  title: "Vacancies & Recruitment | NIOS",
  description:
    "Regular, deputation, and contractual recruitment notifications, skill test shortlists, and final merit lists at NIOS.",
};

export default function RecruitmentPage() {
  return <RecruitmentClientView />;
}
