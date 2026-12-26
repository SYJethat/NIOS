import type { Metadata } from "next";
import { TmaDirectoryView } from "@/components/learners/TmaDirectoryView";

export const metadata: Metadata = {
  title: "Tutor Marked Assignments (TMA) | Learners Corner | NIOS",
  description:
    "Download Secondary & Senior Secondary Tutor Marked Assignments (TMA) for all subjects and regional mediums, and upload TMAs via SDMIS.",
};

export default function LearnersTmaPage() {
  return <TmaDirectoryView />;
}
