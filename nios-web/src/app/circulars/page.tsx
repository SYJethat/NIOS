import type { Metadata } from "next";
import { CircularsClientView } from "@/components/notifications/CircularsClientView";

export const metadata: Metadata = {
  title: "Circulars & Office Orders",
  description: "Official NIOS circulars, office orders, and administrative directives.",
};

export default function CircularsPage() {
  return <CircularsClientView />;
}
