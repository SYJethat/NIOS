import type { Metadata } from "next";
import { VacancyArchiveClientView } from "@/components/notifications/VacancyArchiveClientView";

export const metadata: Metadata = {
  title: "Vacancy Archive (2022–2025) | NIOS",
  description:
    "Archived NIOS vacancy notifications, merit lists, syllabi, and contractual recruitment notices from 2022 to 2025.",
};

export default function VacancyArchivePage() {
  return <VacancyArchiveClientView />;
}
