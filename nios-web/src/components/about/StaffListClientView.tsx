"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Building2,
  Calendar,
  ExternalLink,
  GraduationCap,
  Search,
  Users,
} from "lucide-react";
import { STAFF_LIST_UPDATED } from "@/data/staff-list";

interface StaffMember {
  id: number | string;
  sno?: string;
  name: string;
  designation: string;
  department: string;
  category?: string;
  email?: string;
  phone?: string;
  photo_url?: string;
}

interface FacultyProfile {
  slug: string;
  name: string;
  role: string;
  department: string;
  image?: string;
}

export function StaffListClientView() {
  const [staffList, setStaffList] = useState<StaffMember[]>([]);
  const [facultyList, setFacultyList] = useState<FacultyProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [activeTab, setActiveTab] = useState<"directory" | "academic">("directory");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/staff?type=regular&include=faculty")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data) {
          if (Array.isArray(data.items)) setStaffList(data.items);
          if (Array.isArray(data.faculty)) setFacultyList(data.faculty);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const departments = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of staffList) {
      const dept = s.department || s.category || "Administration";
      counts.set(dept, (counts.get(dept) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([d]) => d);
  }, [staffList]);

  const filteredStaff = useMemo(() => {
    const q = query.trim().toLowerCase();
    return staffList.filter((s) => {
      const dept = s.department || s.category || "Administration";
      const matchDept = selectedDept === "All" || dept === selectedDept;
      const matchQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        (s.designation || "").toLowerCase().includes(q) ||
        (s.email || "").toLowerCase().includes(q) ||
        dept.toLowerCase().includes(q);
      return matchDept && matchQuery;
    });
  }, [staffList, selectedDept, query]);

  const filteredAcademic = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return facultyList;
    return facultyList.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.role.toLowerCase().includes(q) ||
        a.department.toLowerCase().includes(q)
    );
  }, [facultyList, query]);

  const perPage = 25;
  const totalPages = Math.max(1, Math.ceil(filteredStaff.length / perPage));
  const pagedStaff = filteredStaff.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-4 rounded-xl bg-[#102B46] text-white">
          <div className="flex items-center justify-between">
            <Users className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
            <span className="text-xl font-extrabold">{staffList.length}</span>
          </div>
          <p className="text-xs font-bold mt-2">Total NIOS Officials &amp; Staff</p>
        </div>

        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <Building2 className="w-4 h-4 text-blue-700" aria-hidden="true" />
            <span className="text-xl font-extrabold">{departments.length}</span>
          </div>
          <p className="text-xs font-bold mt-2">Departments, Units &amp; RCs</p>
        </div>

        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <Calendar className="w-4 h-4 text-[#9A5B06]" aria-hidden="true" />
            <span className="text-sm font-extrabold">{STAFF_LIST_UPDATED}</span>
          </div>
          <p className="text-xs font-bold mt-2">Official Staff List Last Updated</p>
        </div>
      </div>

      {/* Official Reference Links Strip */}
      <div className="p-4 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <a
            href="https://www.nios.ac.in/media/documents/notification/nios_staff_list.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E2E7ED] text-[#174F7A] font-semibold hover:border-[#174F7A] transition-colors"
          >
            <span>Official NIOS Staff List ({STAFF_LIST_UPDATED})</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://www.nios.ac.in/about-us/staff-list/brief-profile-academic.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E2E7ED] text-[#174F7A] font-semibold hover:border-[#174F7A] transition-colors"
          >
            <span>Brief Profile of Academic Staff</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
          <Link href="/contact/headquarter" className="text-[#174F7A] hover:underline">
            HQ Contact Directory →
          </Link>
          <Link href="/contact/ask-your-teacher" className="text-[#174F7A] hover:underline">
            Ask Your Teacher Emails →
          </Link>
        </div>
      </div>

      {/* View Switcher & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="inline-flex p-1 bg-[#F1F5F9] rounded-lg border border-[#E2E7ED] w-fit">
          <button
            type="button"
            onClick={() => {
              setActiveTab("directory");
              setPage(1);
            }}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              activeTab === "directory"
                ? "bg-[#102B46] text-white shadow-xs"
                : "text-[#4A5568] hover:text-[#102B46]"
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Complete Staff List ({staffList.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("academic")}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              activeTab === "academic"
                ? "bg-[#102B46] text-white shadow-xs"
                : "text-[#4A5568] hover:text-[#102B46]"
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic &amp; Vocational Faculty ({facultyList.length})</span>
          </button>
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-[#697586] absolute left-3 top-2.5"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name, designation, posting..."
            aria-label="Search staff directory"
            className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>
      </div>

      {activeTab === "directory" ? (
        <div className="space-y-4">
          {/* Department Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {["All", ...departments].map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => {
                  setSelectedDept(dept);
                  setPage(1);
                }}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  selectedDept === dept
                    ? "bg-[#102B46] text-white border-[#102B46]"
                    : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          <p className="text-xs text-[#697586]">
            {loading ? (
              "Loading staff directory from database..."
            ) : (
              <>
                Showing <strong className="text-[#102B46]">{pagedStaff.length}</strong> of{" "}
                <strong className="text-[#102B46]">{filteredStaff.length}</strong> officials
                (Source: NIOS Staff List dated {STAFF_LIST_UPDATED})
              </>
            )}
          </p>

          {/* Staff Table */}
          <div className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#102B46] text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4 w-12">#</th>
                    <th className="py-3 px-4">Photo &amp; Name</th>
                    <th className="py-3 px-4">Designation</th>
                    <th className="py-3 px-4">Posting / Contact</th>
                    <th className="py-3 px-4">Department / Unit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9] text-xs">
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-sm text-[#697586]">
                        Loading staff records...
                      </td>
                    </tr>
                  ) : (
                    pagedStaff.map((staff, index) => (
                      <tr
                        key={staff.id}
                        className="hover:bg-[#F8FAFC] transition-colors"
                      >
                        <td className="py-2.5 px-4 font-semibold text-[#697586]">
                          {(page - 1) * perPage + index + 1}
                        </td>
                        <td className="py-2.5 px-4">
                          <div className="flex items-center gap-2.5">
                            {staff.photo_url ? (
                              <img
                                src={staff.photo_url}
                                alt={staff.name}
                                className="h-8 w-8 rounded-full object-cover border border-[#E2E7ED] shrink-0 bg-slate-100"
                              />
                            ) : (
                              <span className="h-8 w-8 rounded-full bg-slate-100 text-[#102B46] font-bold flex items-center justify-center shrink-0">
                                {staff.name
                                  .replace(/^(Dr\.|Ms\.|Sh\.|Smt\.|Prof\.?|\(Ms\.\))\s*/gi, "")
                                  .charAt(0)
                                  .toUpperCase()}
                              </span>
                            )}
                            <span className="font-bold text-[#102B46]">{staff.name}</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-4 text-[#334155]">
                          {staff.designation || "—"}
                        </td>
                        <td className="py-2.5 px-4 text-[#4A5568]">
                          {[staff.email, staff.phone].filter(Boolean).join(" · ") || "—"}
                        </td>
                        <td className="py-2.5 px-4">
                          <span className="inline-block px-2 py-0.5 rounded-full bg-blue-50 text-[#174F7A] border border-blue-200 text-[11px] font-semibold">
                            {staff.department || staff.category || "Administration"}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                  {!loading && filteredStaff.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-8 text-center text-sm text-[#697586]"
                      >
                        No staff members match your filter. Try a shorter search term.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="px-4 py-3 border-t border-[#E2E7ED] flex items-center justify-between text-xs bg-[#F8FAFC]">
                <span className="text-[#697586]">
                  Page {page} of {totalPages} ({filteredStaff.length} staff)
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="px-3 py-1.5 rounded-lg border border-[#E2E7ED] bg-white disabled:opacity-40 cursor-pointer font-semibold"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="px-3 py-1.5 rounded-lg border border-[#E2E7ED] bg-white disabled:opacity-40 cursor-pointer font-semibold"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-xs text-[#697586]">
            Academic &amp; Vocational Department Faculty ({" "}
            <strong className="text-[#102B46]">{filteredAcademic.length}</strong> officers)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredAcademic.map((faculty) => (
              <Link
                key={faculty.slug}
                href={`/about/staff-list/${faculty.slug}`}
                className="group p-4 bg-white border border-[#E2E7ED] rounded-xl space-y-3 hover:border-[#174F7A] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="flex items-start gap-3">
                  {faculty.image ? (
                    <div className="h-14 w-14 rounded-lg overflow-hidden border border-[#E2E7ED] bg-[#F8FAFC] shrink-0">
                      <img
                        src={faculty.image}
                        alt={faculty.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="h-14 w-14 rounded-lg bg-[#102B46] text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                      {faculty.name
                        .replace(/^(Dr\.|Ms\.|Sh\.|Smt\.|\(Ms\.\))\s*/gi, "")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0 space-y-1">
                    <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#174F7A] uppercase tracking-wide">
                      <BookOpen className="w-3 h-3 shrink-0" />
                      <span className="truncate">{faculty.department}</span>
                    </div>
                    <h3 className="text-sm font-extrabold text-[#102B46] group-hover:text-[#174F7A] transition-colors leading-snug">
                      {faculty.name}
                    </h3>
                    <p className="text-xs text-[#4A5568] leading-snug">{faculty.role}</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#174F7A] inline-block">
                  View Full Profile →
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
