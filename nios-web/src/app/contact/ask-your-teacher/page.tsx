import type { Metadata } from "next";
import { AskYourTeacherClientView } from "@/components/contact/AskYourTeacherClientView";

export const metadata: Metadata = {
  title: "Ask Your Teacher",
  description:
    "Subject-wise Academic Officer email directory for NIOS Secondary and Senior Secondary learners.",
};

export default function AskYourTeacherPage() {
  return <AskYourTeacherClientView />;
}
