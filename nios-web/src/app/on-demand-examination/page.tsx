import type { Metadata } from "next";
import { OnDemandExaminationView } from "@/components/learners/OnDemandExaminationView";

export const metadata: Metadata = {
  title: "On-Demand Examination System (ODES)",
  description:
    "Official NIOS On-Demand Examination System (ODES) guidelines, Secondary & Sr. Secondary subject lists, features, advantages, schedule summary, and learner portal links.",
};

export default function OnDemandExaminationPage() {
  return <OnDemandExaminationView sidebarVariant="information" />;
}
