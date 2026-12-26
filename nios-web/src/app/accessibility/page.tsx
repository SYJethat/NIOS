import type { Metadata } from "next";
import { InnerPageShell } from "@/components/ui/InnerPageShell";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "Accessibility commitment, WCAG 2.2 AA alignment, and GIGW guidelines for the NIOS portal.",
};

export default function AccessibilityPage() {
  return (
    <InnerPageShell
      title="Accessibility Statement & Screen Reader Access"
      subtitle="Commitment to inclusive digital access aligned with WCAG 2.2 AA and Guidelines for Indian Government Websites (GIGW)."
      breadcrumbs={[{ label: "Accessibility" }]}
    >
      <div className="space-y-4 text-sm sm:text-base text-[#252E38] leading-relaxed">
        <p>
          We are committed to ensuring that the National Institute of Open Schooling (NIOS) portal
          is accessible to all users regardless of device, technology, or ability.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sm">
          <li><strong>Keyboard Navigation:</strong> All menus, forms, sliders, and modal dialogs are operable via keyboard with visible focus indicators.</li>
          <li><strong>Text Size & Contrast Controls:</strong> Use the Top Government Bar controls (A-, A, A+, and High Contrast) to adjust readability.</li>
          <li><strong>Semantic Structure:</strong> Landmark regions, descriptive headings, and alternative text are used across pages.</li>
          <li><strong>Screen Reader Support:</strong> Compatible with NVDA, JAWS, and VoiceOver.</li>
        </ul>
        <p className="text-xs text-[#697586]">
          Note: Formal third-party GIGW / WCAG 2.2 AA audit certification should be completed prior to production launch.
        </p>
      </div>
    </InnerPageShell>
  );
}
