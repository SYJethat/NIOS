"use client";

import React, { useEffect, useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";

interface StudyCentreRow {
  ai_code: string;
  name: string;
  state: string;
  district: string;
  rc_code: string;
  address: string;
  courses: string;
}

export function StudyCentresDirectory() {
  const [centres, setCentres] = useState<StudyCentreRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("/api/study-centres")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.items)) {
          setCentres(data.items);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return centres;
    return centres.filter((c) =>
      `${c.ai_code} ${c.name} ${c.state} ${c.district} ${c.address} ${c.courses}`
        .toLowerCase()
        .includes(q)
    );
  }, [centres, query]);

  if (!loading && centres.length === 0) return null;

  return (
    <section className="space-y-3 bg-white border border-[#E2E7ED] rounded-xl p-5 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-extrabold text-[#102B46] flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
            <span>Accredited Study Centres Directory ({centres.length})</span>
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Search accredited study centres by AI code, state, district, or courses offered.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="w-4 h-4 text-[#697586] absolute left-3 top-2.5"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search state, district, AI code..."
            aria-label="Search study centres"
            className="w-full h-9 pl-9 pr-3 text-xs bg-[#F8FAFC] border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>
      </div>

      {loading ? (
        <p className="py-6 text-center text-xs text-[#64748B]">
          Loading study centres…
        </p>
      ) : filtered.length === 0 ? (
        <p className="py-6 text-center text-xs text-[#64748B]">
          No study centres matched your search.
        </p>
      ) : (
        <div className="overflow-x-auto border border-[#E2E7ED] rounded-lg">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-[#102B46] text-white">
              <tr>
                <th className="px-3.5 py-2.5 font-semibold">AI Code</th>
                <th className="px-3.5 py-2.5 font-semibold">Centre Name &amp; Address</th>
                <th className="px-3.5 py-2.5 font-semibold">State / District</th>
                <th className="px-3.5 py-2.5 font-semibold">Courses</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E7ED]">
              {filtered.map((c) => (
                <tr key={c.ai_code} className="hover:bg-[#F8FAFC]">
                  <td className="px-3.5 py-2.5 font-mono font-bold text-[#174F7A]">
                    {c.ai_code}
                  </td>
                  <td className="px-3.5 py-2.5">
                    <div className="font-bold text-[#102B46]">{c.name}</div>
                    <div className="text-[11px] text-[#64748B]">{c.address}</div>
                  </td>
                  <td className="px-3.5 py-2.5 text-[#334155]">
                    {c.district}, {c.state}
                  </td>
                  <td className="px-3.5 py-2.5 text-[#475569]">{c.courses}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
