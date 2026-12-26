"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, ShieldCheck, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@nios.ac.in");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loginWith = async (loginEmail: string, loginPassword: string) => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await loginWith(email, password);
  };

  const handleOneClickLogin = async () => {
    setEmail("admin@nios.ac.in");
    setPassword("NiosAdmin@2026");
    await loginWith("admin@nios.ac.in", "NiosAdmin@2026");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#102B46] via-[#174F7A] to-[#0D2238] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
        <div className="bg-[#102B46] px-6 py-5 text-white border-b-2 border-[#E89B32] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#E89B32] text-[#102B46] flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold">NIOS Admin CMS</h1>
            <p className="text-xs text-slate-300">
              National Institute of Open Schooling
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#64748B] absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 pl-9 pr-3 text-sm border border-[#DCE5F0] rounded-lg focus:border-[#174F7A] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#102B46] mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#64748B] absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full h-10 pl-9 pr-3 text-sm border border-[#DCE5F0] rounded-lg focus:border-[#174F7A] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-lg bg-[#174F7A] hover:bg-[#102B46] text-white text-sm font-bold transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Signing In..." : "Sign In to Admin CMS"}
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={handleOneClickLogin}
            className="w-full h-11 rounded-lg bg-[#E89B32] hover:bg-[#d88c22] text-[#102B46] text-sm font-extrabold transition-colors disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>One-Click Admin Sign In</span>
          </button>

          <div className="pt-2 text-center">
            <Link
              href="/"
              className="text-xs font-semibold text-[#174F7A] hover:underline"
            >
              &larr; Return to NIOS Public Portal
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
