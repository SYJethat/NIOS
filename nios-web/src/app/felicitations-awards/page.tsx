import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Medal, Sparkles, Trophy } from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";
import { AWARDS_DATA } from "@/data/awards";

export const metadata: Metadata = {
  title: "NIOS Felicitations & Awards",
  description:
    "National and international awards, felicitations, and recognitions conferred upon the National Institute of Open Schooling (NIOS).",
};

export default function FelicitationsAwardsPage() {
  return (
    <InnerPageShell
      title="NIOS Felicitations & Awards"
      subtitle="National and international honours recognizing NIOS's leadership in inclusive open schooling, digital accessibility, e-governance, and educational innovation."
      breadcrumbs={[{ label: "Felicitations / Awards" }]}
      customSidebar={<InformationAboutSidebar />}
    >
      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-4 rounded-xl bg-[#102B46] text-white">
          <div className="flex items-center justify-between">
            <Trophy className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
            <span className="text-xl font-extrabold">{AWARDS_DATA.length}</span>
          </div>
          <p className="text-xs font-bold mt-2">Major Honours &amp; Awards</p>
        </div>

        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <Sparkles className="w-4 h-4 text-amber-700" aria-hidden="true" />
            <span className="text-xl font-extrabold">UNESCO</span>
          </div>
          <p className="text-xs font-bold mt-2">International Literacy Prize 2021</p>
        </div>

        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <Medal className="w-4 h-4 text-blue-700" aria-hidden="true" />
            <span className="text-xl font-extrabold">COL</span>
          </div>
          <p className="text-xs font-bold mt-2">Award of Excellence (1999)</p>
        </div>
      </div>

      {/* Awards List */}
      <div className="space-y-3">
        {AWARDS_DATA.map((award) => (
          <article
            key={award.id}
            className="p-4 sm:p-5 bg-white border border-[#E2E7ED] border-l-4 border-l-[#E89B32] rounded-xl shadow-2xs hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              {award.images[0] ? (
                <div className="relative h-14 w-16 rounded-lg overflow-hidden border border-[#E2E7ED] bg-[#F8FAFC] shrink-0">
                  <Image
                    src={award.images[0]}
                    alt={award.title}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <span className="h-10 w-10 rounded-xl bg-amber-50 border border-amber-200 text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </span>
              )}

              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#102B46] text-white text-[11px] font-bold">
                    {award.year}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#174F7A] border border-blue-200 text-[11px] font-bold">
                    {award.category}
                  </span>
                </div>
                <h2 className="text-sm sm:text-base font-bold text-[#102B46] leading-snug">
                  {award.title}
                </h2>
              </div>
            </div>

            {award.slug && (
              <Link
                href={`/felicitations-awards/${award.slug}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E7ED] bg-[#F8FAFC] text-xs font-bold text-[#102B46] hover:bg-[#102B46] hover:text-white transition-colors shrink-0 self-start sm:self-center"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            )}
          </article>
        ))}
      </div>
    </InnerPageShell>
  );
}
