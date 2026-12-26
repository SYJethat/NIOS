"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, MessageSquare } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface QueryRow {
  id: number;
  name: string;
  email: string;
  phone: string;
  enrolment_no: string;
  subject: string;
  category: string;
  message: string;
  status: "Pending" | "Replied" | "Closed";
  admin_reply: string | null;
  created_at: string;
}

export default function AdminQueriesPage() {
  const [queries, setQueries] = useState<QueryRow[]>([]);
  const [replies, setReplies] = useState<Record<number, string>>({});

  const load = async () => {
    const res = await fetch("/api/queries");
    if (res.ok) {
      const data = await res.json();
      setQueries(data.items || []);
    }
  };

  useEffect(() => {
    fetch("/api/queries")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setQueries(data.items || []);
      })
      .catch(() => {});
  }, []);

  const handleReply = async (id: number, status: "Replied" | "Closed") => {
    await fetch(`/api/queries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status,
        admin_reply: replies[id] || undefined,
      }),
    });
    load();
  };

  return (
    <AdminShell
      title="Learner Queries & Support Inbox"
      subtitle="Review and respond to Ask Your Teacher and Contact Us submissions."
    >
      <div className="space-y-4">
        {queries.length === 0 ? (
          <div className="bg-white p-10 rounded-xl border border-[#DCE5F0] text-center text-sm text-[#64748B]">
            No learner queries submitted yet.
          </div>
        ) : (
          queries.map((q) => (
            <div
              key={q.id}
              className="bg-white p-5 rounded-xl border border-[#DCE5F0] shadow-2xs space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#174F7A]" />
                  <span className="font-extrabold text-sm text-[#102B46]">
                    {q.subject}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {q.category}
                  </span>
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    q.status === "Pending"
                      ? "bg-amber-100 text-amber-800"
                      : q.status === "Replied"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {q.status}
                </span>
              </div>

              <p className="text-xs text-[#64748B]">
                From <strong>{q.name}</strong> ({q.email})
                {q.phone ? ` • ${q.phone}` : ""}
                {q.enrolment_no ? ` • Enrolment: ${q.enrolment_no}` : ""} &bull;{" "}
                {new Date(q.created_at).toLocaleString()}
              </p>

              <p className="text-sm text-[#102B46] bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E7ED]">
                {q.message}
              </p>

              {q.admin_reply && (
                <div className="text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 p-3 rounded-lg flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <strong>Official Reply:</strong> {q.admin_reply}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <input
                  type="text"
                  value={replies[q.id] ?? q.admin_reply ?? ""}
                  onChange={(e) =>
                    setReplies((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  placeholder="Write official reply..."
                  className="flex-1 h-9 px-3 text-xs border border-[#DCE5F0] rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => handleReply(q.id, "Replied")}
                  className="px-4 h-9 rounded-lg bg-[#174F7A] hover:bg-[#102B46] text-white text-xs font-bold cursor-pointer"
                >
                  Send Reply
                </button>
                <button
                  type="button"
                  onClick={() => handleReply(q.id, "Closed")}
                  className="px-4 h-9 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold cursor-pointer"
                >
                  Mark Closed
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </AdminShell>
  );
}
