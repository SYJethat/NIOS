import type { Metadata } from "next";
import { SuccessStoriesClientView } from "@/components/stories/SuccessStoriesClientView";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Inspiring success stories of NIOS Secondary, Senior Secondary, and Vocational alumni.",
};

export default function SuccessStoriesPage() {
  return <SuccessStoriesClientView />;
}
