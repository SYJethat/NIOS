import type { Metadata } from "next";
import { OfficialPortalsClientView } from "@/components/portals/OfficialPortalsClientView";

export const metadata: Metadata = {
  title: "List of NIOS Official Portals",
  description:
    "Verified list of official NIOS web portals, Regional Centre websites, official social media handles, and Android mobile applications.",
};

export default function OfficialPortalsPage() {
  return <OfficialPortalsClientView />;
}
