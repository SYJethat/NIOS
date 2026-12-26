import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import { AboutPageShell } from "@/components/about/AboutPageShell";
import { FACULTY_PROFILES } from "@/data/faculty-profiles";

export function generateStaticParams() {
  return FACULTY_PROFILES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const profile = FACULTY_PROFILES.find((p) => p.slug === slug);
  if (!profile) {
    return { title: "Staff Profile | NIOS" };
  }
  return {
    title: `${profile.name} — ${profile.role} | NIOS`,
    description: `Brief academic profile of ${profile.name}, ${profile.role} (${profile.department}), National Institute of Open Schooling (NIOS).`,
  };
}

export default async function FacultyProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = FACULTY_PROFILES.find((p) => p.slug === slug);

  if (!profile) {
    notFound();
  }

  const metaHeadings = profile.headings.filter(
    (h) =>
      h.includes(":") &&
      !h.toLowerCase().startsWith("brief profile")
  );

  const sectionLabels = [
    "Qualification",
    "Areas of Interest / Specialization",
    "Experience",
    "Contribution to NIOS",
    "Awards & Honors",
    "Publications & Research",
    "Additional Details",
  ];

  return (
    <AboutPageShell
      title={profile.name}
      subtitle={`${profile.role} • ${profile.department}`}
      breadcrumbs={[
        { label: "About NIOS", href: "/about" },
        { label: "Staff List", href: "/about/staff-list" },
        { label: profile.name },
      ]}
    >
      {/* Back + Official Link Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
        <Link
          href="/about/staff-list"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to NIOS Staff List</span>
        </Link>

        <a
          href={profile.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED] text-xs font-semibold text-[#174F7A] hover:border-[#174F7A] transition-colors"
        >
          <span>Official NIOS Profile</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Header Summary Card */}
      <section className="p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row items-start gap-5">
        {profile.image ? (
          <div className="relative h-28 w-24 rounded-xl overflow-hidden border border-[#E2E7ED] bg-white shrink-0 shadow-xs">
            <Image
              src={profile.image}
              alt={profile.name}
              fill
              sizes="96px"
              className="object-cover object-top"
            />
          </div>
        ) : (
          <div className="h-28 w-24 rounded-xl bg-[#102B46] text-white flex items-center justify-center font-extrabold text-xl shrink-0">
            {profile.name
              .replace(/^(Dr\.|Ms\.|Sh\.|Smt\.|\(Ms\.\))\s*/gi, "")
              .slice(0, 2)
              .toUpperCase()}
          </div>
        )}

        <div className="space-y-2.5 min-w-0">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#174F7A]">
            <GraduationCap className="w-4 h-4" />
            <span>{profile.department}</span>
          </div>
          <h2 className="text-xl font-extrabold text-[#102B46]">{profile.name}</h2>
          <p className="text-sm font-semibold text-[#334155]">{profile.role}</p>

          {metaHeadings.length > 0 && (
            <div className="pt-1 flex flex-wrap gap-2">
              {metaHeadings.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 bg-white border border-[#E2E7ED] rounded-lg text-xs text-[#102B46] font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Profile Paragraphs */}
      {profile.paragraphs.length > 0 && (
        <section className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[#102B46]">
            <BookOpen className="w-4 h-4 text-[#174F7A]" />
            <h3>Profile Overview &amp; Contact</h3>
          </div>
          <div className="space-y-2.5">
            {profile.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-sm text-[#334155] leading-relaxed text-justify"
              >
                {p}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Structured Lists (Qualification, Specialization, Experience, Awards, Publications) */}
      {profile.lists.length > 0 && (
        <div className="space-y-4">
          {profile.lists.map((items, idx) => (
            <section
              key={idx}
              className="p-6 bg-white border border-[#E2E7ED] rounded-xl space-y-3"
            >
              <h3 className="text-sm font-extrabold text-[#102B46] uppercase tracking-wide">
                {sectionLabels[idx] || `Details (${idx + 1})`}
              </h3>
              <ul className="space-y-2">
                {items.map((item, itemIdx) => (
                  <li
                    key={itemIdx}
                    className="flex items-start gap-2.5 text-sm text-[#4A5568] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#174F7A] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      {/* Tables (Assignments in Hand, etc.) */}
      {profile.tables.map((tbl, tIdx) => (
        <section
          key={tIdx}
          className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              {tbl.headers.length > 0 && (
                <thead className="bg-[#102B46] text-white text-xs uppercase tracking-wider">
                  <tr>
                    {tbl.headers.map((h, hIdx) => (
                      <th key={hIdx} className="py-3 px-4">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody className="divide-y divide-[#F1F5F9] text-xs text-[#334155]">
                {tbl.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#F8FAFC]">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="py-3 px-4">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </AboutPageShell>
  );
}
