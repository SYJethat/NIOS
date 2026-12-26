import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, ExternalLink, FileText, FlaskConical, User } from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";

export const metadata: Metadata = {
  title: "Articles, Papers & Research Projects | NIOS",
  description:
    "Official NIOS Research Projects, Tracer Studies, Evaluation Reports, and Published Articles & Papers on Open and Distance Learning.",
};

interface DocumentItem {
  id: number;
  title: string;
  size?: string;
  authorOrSource: string;
  href: string;
}

const RESEARCH_PROJECTS: DocumentItem[] = [
  {
    id: 1,
    title: "Research Report - Purvanchal Distt. of UP",
    size: "3129 KB",
    authorOrSource: "Prof. Pawan Kumar Sharma",
    href: "https://www.nios.ac.in/media/documents/UPSurveyreport2016.pdf",
  },
  {
    id: 2,
    title: "A Study of Effectiveness of Tutor Marked Assignments for NIOS Learners",
    size: "76 KB",
    authorOrSource: "Dr. B.K Rai",
    href: "https://www.nios.ac.in/media/documents/reo/bkrai.pdf",
  },
  {
    id: 3,
    title: "A Study on the preparation of Profile of NIOS Learners Enrolled in 2005-06",
    size: "34 KB",
    authorOrSource: "Dr. Manish chugh",
    href: "https://www.nios.ac.in/media/documents/reo/mc.pdf",
  },
  {
    id: 4,
    title:
      "Access and Success, Is Open schooling An answer? Feedback study of Open School students in Chhattisgarh State",
    size: "42 KB",
    authorOrSource: "Dr. Smiriti Sharma",
    href: "https://www.nios.ac.in/media/documents/reo/ss.pdf",
  },
  {
    id: 5,
    title: "A study of factors Affecting Enrollment in different subjects in the NIOS",
    size: "34 KB",
    authorOrSource: "Mr. Sukanta Mahaparta",
    href: "https://www.nios.ac.in/media/documents/reo/skm.pdf",
  },
  {
    id: 6,
    title: "Tracer Study of Successful Products of NIOS in U.P (Academic stream)",
    size: "36 KB",
    authorOrSource: "Prof. P.K. Sahoo",
    href: "https://www.nios.ac.in/media/documents/reo/pks.pdf",
  },
  {
    id: 7,
    title: "Identification of skill Gaps amongst Workers in select Trades of Priority Sector in India",
    size: "29 KB",
    authorOrSource: "Prof. J.S. Sodhi",
    href: "https://www.nios.ac.in/media/documents/reo/jss.pdf",
  },
];

const ARTICLES_PAPERS: DocumentItem[] = [
  {
    id: 1,
    title: "Give Exams Now AnyTime, Anywhere",
    authorOrSource: "Published in the Dialogue, October 2018",
    href: "https://www.nios.ac.in/media/documents/publication/nios_publishcation.pdf",
  },
  {
    id: 2,
    title: "Tracer Study of Successful Products of NIOS in U.P.",
    size: "76 KB",
    authorOrSource: "Prof. P.K. Sahoo",
    href: "https://www.nios.ac.in/media/documents/tracerstudy.pdf",
  },
  {
    id: 3,
    title: "NIOS: A Class apart",
    size: "4 MB",
    authorOrSource: "Published in the AIR India Magazine November 2011",
    href: "https://www.nios.ac.in/media/documents/airindianov2011.pdf",
  },
  {
    id: 4,
    title: "Why NIOS must succeed - Special Report",
    size: "10 MB",
    authorOrSource: "Published in the Education World, December 2010",
    href: "https://www.nios.ac.in/media/documents/why%20nios%20must%20succeed.pdf",
  },
];

export default function ArticlesPapersPage() {
  return (
    <InnerPageShell
      title="Articles, Papers & Research Projects"
      subtitle="Official NIOS research reports, learner tracer studies, skill gap surveys, and published articles on open and distance schooling."
      breadcrumbs={[
        { label: "Sitemap", href: "/sitemap" },
        { label: "Articles / Papers" },
      ]}
      customSidebar={<InformationAboutSidebar />}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/sitemap"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174F7A] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Sitemap</span>
        </Link>

        <a
          href="https://www.nios.ac.in/articlespapers.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102B46] text-white text-xs font-bold hover:bg-[#174F7A] transition-colors"
        >
          <span>Official NIOS Articles/Papers Page</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-[#DCE5F0] bg-[#F8FAFC] p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-[#174F7A]/10 text-[#174F7A] flex items-center justify-center shrink-0">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Research Projects
            </p>
            <p className="text-lg font-extrabold text-[#102B46]">
              {RESEARCH_PROJECTS.length} Official Reports (PDF)
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE5F0] bg-[#F8FAFC] p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-[#E37C22]/15 text-[#B45309] flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Articles &amp; Papers
            </p>
            <p className="text-lg font-extrabold text-[#102B46]">
              {ARTICLES_PAPERS.length} Published Documents (PDF)
            </p>
          </div>
        </div>
      </div>

      {/* Section 1: Research Project */}
      <section className="rounded-xl border border-[#DCE5F0] bg-white shadow-xs overflow-hidden">
        <div className="px-5 py-4 bg-[#102B46] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="w-4 h-4 text-[#FBBF24]" />
            <h2 className="text-sm font-extrabold tracking-tight">Research Project</h2>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-white">
            {RESEARCH_PROJECTS.length} Reports
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#DCE5F0] text-[11px] font-extrabold uppercase tracking-wider text-[#102B46]">
                <th className="px-4 py-3 w-14">S.No</th>
                <th className="px-4 py-3">Research Project</th>
                <th className="px-4 py-3 w-56">Author</th>
                <th className="px-4 py-3 w-28 text-right">Document</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {RESEARCH_PROJECTS.map((item) => (
                <tr key={item.id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-4 py-3.5 font-bold text-slate-500 align-top">
                    {item.id}.
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#174F7A] hover:text-[#E37C22] hover:underline transition-colors"
                    >
                      {item.title}
                    </a>
                    {item.size && (
                      <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600">
                        {item.size}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 font-medium align-top">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{item.authorOrSource}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right align-top">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#174F7A]/10 text-[#174F7A] hover:bg-[#174F7A] hover:text-white text-xs font-bold transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Articles / Papers */}
      <section className="rounded-xl border border-[#DCE5F0] bg-white shadow-xs overflow-hidden">
        <div className="px-5 py-4 bg-[#174F7A] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-[#FBBF24]" />
            <h2 className="text-sm font-extrabold tracking-tight">Articles / Papers</h2>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-white">
            {ARTICLES_PAPERS.length} Articles
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#DCE5F0] text-[11px] font-extrabold uppercase tracking-wider text-[#102B46]">
                <th className="px-4 py-3 w-14">S.No</th>
                <th className="px-4 py-3">Article / Paper</th>
                <th className="px-4 py-3 w-72">Author / Publication</th>
                <th className="px-4 py-3 w-28 text-right">Document</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {ARTICLES_PAPERS.map((item) => (
                <tr key={item.id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-4 py-3.5 font-bold text-slate-500 align-top">
                    {item.id}.
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#174F7A] hover:text-[#E37C22] hover:underline transition-colors"
                    >
                      {item.title}
                    </a>
                    {item.size && (
                      <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600">
                        {item.size}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 font-medium align-top">
                    {item.authorOrSource}
                  </td>
                  <td className="px-4 py-3.5 text-right align-top">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#E37C22]/15 text-[#B45309] hover:bg-[#E37C22] hover:text-white text-xs font-bold transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </InnerPageShell>
  );
}
