"use client";

import React, { useState } from "react";
import { CheckCircle2, Send, AlertCircle } from "lucide-react";

interface LearnerQueryFormProps {
  defaultCategory?: string;
  heading?: string;
  subtitle?: string;
}

export function LearnerQueryForm({
  defaultCategory = "Academic Query",
  heading = "Submit Your Query Online",
  subtitle = "Send your academic or administrative question directly to NIOS. Your query is logged in our system for official response.",
}: LearnerQueryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enrolmentNo, setEnrolmentNo] = useState("");
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState(defaultCategory);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setToast(null);
    try {
      const res = await fetch("/api/queries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          enrolment_no: enrolmentNo,
          subject,
          category,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setToast({ type: "error", text: data.error || "Failed to submit query." });
      } else {
        setToast({
          type: "success",
          text: data.message || "Your query has been submitted successfully.",
        });
        setName("");
        setEmail("");
        setPhone("");
        setEnrolmentNo("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setToast({ type: "error", text: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-2xs">
      <div className="px-5 py-3.5 bg-[#102B46] text-white border-b-2 border-[#E89B32]">
        <h2 className="text-sm sm:text-base font-bold">{heading}</h2>
        <p className="text-xs text-slate-300 mt-0.5">{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        {toast && (
          <div
            role="status"
            className={`p-3.5 rounded-lg border text-xs sm:text-sm flex items-center gap-2.5 ${
              toast.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-red-50 border-red-200 text-red-800"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Aarav Sharma"
              className="w-full h-10 px-3 text-sm border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g., learner@example.com"
              className="w-full h-10 px-3 text-sm border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Mobile Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g., 9876543210"
              className="w-full h-10 px-3 text-sm border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Enrolment Number (Optional)
            </label>
            <input
              type="text"
              value={enrolmentNo}
              onChange={(e) => setEnrolmentNo(e.target.value)}
              placeholder="e.g., 270012345678"
              className="w-full h-10 px-3 text-sm border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-10 px-3 text-sm border border-[#E2E7ED] rounded-lg bg-white focus:border-[#174F7A] focus:outline-none"
            >
              <option value="Academic Query">Academic Query (Ask Your Teacher)</option>
              <option value="Admission">Admission / SDMIS</option>
              <option value="Examination">Examination / Hall Ticket / Result</option>
              <option value="TMA">Tutor Marked Assignment (TMA)</option>
              <option value="Study Material">Study Material / MPDD</option>
              <option value="Grievance">Grievance / General Support</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Subject / Topic <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Mathematics (211) TMA doubt"
              className="w-full h-10 px-3 text-sm border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#102B46] mb-1">
            Your Message <span className="text-red-500">*</span>
          </label>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe your question or issue clearly..."
            className="w-full p-3 text-sm border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#174F7A] hover:bg-[#102B46] text-white text-xs sm:text-sm font-bold transition-colors disabled:opacity-60 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {submitting ? "Submitting..." : "Submit Query"}
          </button>
        </div>
      </form>
    </section>
  );
}
