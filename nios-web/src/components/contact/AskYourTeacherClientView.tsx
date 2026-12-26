"use client";

import React, { useMemo, useState } from "react";
import { BookOpen, Mail, Search } from "lucide-react";
import { ContactPageShell } from "@/components/contact/ContactPageShell";
import { LearnerQueryForm } from "@/components/contact/LearnerQueryForm";
import { CONTACT_SCRAPED_DATA } from "@/data/contact-pages";

export function AskYourTeacherClientView() {
  const [query, setQuery] = useState("");
  const teachers = CONTACT_SCRAPED_DATA.askYourTeacher;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return teachers;
    return teachers.filter(
      (t) =>
        t.subject.toLowerCase().includes(q) || t.email.toLowerCase().includes(q)
    );
  }, [query, teachers]);

  return (
    <ContactPageShell
      title="Ask Your Teacher"
      subtitle="Subject-wise Academic Officer email directory for Secondary and Senior Secondary learners to resolve subject doubts directly."
      breadcrumbs={[
        { label: "Contact Us", href: "/contact" },
        { label: "Ask Your Teacher" },
      ]}
    >
      {/* Search Bar */}
      {/* <div className="p-4 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-[#697586] absolute left-3.5 top-3"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subject (e.g., Mathematics, Physics, Accountancy, English)..."
            aria-label="Search subject teacher email"
            className="w-full h-10 pl-10 pr-4 text-xs sm:text-sm bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>
        <span className="text-xs font-semibold text-[#64748B] shrink-0">
          Showing <strong className="text-[#102B46]">{filtered.length}</strong> of{" "}
          {teachers.length} Subjects
        </span>
      </div> */}

      {/* Subject-wise Academic Officer Directory */}
      <section className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-2xs">
        <div className="px-5 py-3.5 bg-[#102B46] text-white border-b-2 border-[#E89B32] flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
          <h2 className="text-sm sm:text-base font-bold">
            Subject-Wise Academic Officer Email Directory
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E7ED] text-[11px] uppercase tracking-wider text-[#64748B]">
              <tr>
                <th className="px-5 py-3 font-bold w-16">S.No</th>
                <th className="px-5 py-3 font-bold">Subject</th>
                <th className="px-5 py-3 font-bold">Academic Officer Email</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7ED]">
              {filtered.map((row, idx) => (
                <tr key={`${row.subject}-${idx}`} className="hover:bg-blue-50/40 transition-colors">
                  <td className="px-5 py-3 font-bold text-[#64748B]">{idx + 1}</td>
                  <td className="px-5 py-3 font-bold text-[#102B46]">{row.subject}</td>
                  <td className="px-5 py-3">
                    <a
                      href={`mailto:${row.email}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-red-700 hover:underline underline-offset-4"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{row.email}</span>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* <LearnerQueryForm
        defaultCategory="Academic Query"
        heading="Ask Your Teacher — Online Subject Query Form"
        subtitle="Submit your subject-related academic doubt online. Academic Officers and Admin staff can review and reply."
      /> */}
    </ContactPageShell>
  );
}
