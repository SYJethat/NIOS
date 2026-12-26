"use client";

import React, { useEffect, useState } from "react";
import { Building2, ExternalLink, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface RcRow {
  code: string;
  city: string;
  state: string;
  zone: string;
  director_name: string;
  designation: string;
  address: string;
  phone: string;
  fax: string;
  email: string;
  portal_url: string;
  jurisdiction: string;
}

export default function AdminCentresPage() {
  const [centres, setCentres] = useState<RcRow[]>([]);
  const [form, setForm] = useState({ code: "", city: "", state: "", zone: "North", director_name: "", designation: "", address: "", phone: "", fax: "", email: "", portal_url: "", jurisdiction: "" });
  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const res = await fetch("/api/regional-centres");
    if (!res.ok) throw new Error("Could not load regional centres.");
    const data = await res.json();
    setCentres(data.items || []);
  };

  useEffect(() => {
    fetch("/api/regional-centres")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Could not load regional centres."))))
      .then((data) => setCentres(data.items || []))
      .catch((error: unknown) => setMessage(error instanceof Error ? error.message : "Could not load regional centres."));
  }, []);

  const resetForm = () => {
    setForm({ code: "", city: "", state: "", zone: "North", director_name: "", designation: "", address: "", phone: "", fax: "", email: "", portal_url: "", jurisdiction: "" });
    setEditingCode(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch(editingCode ? `/api/regional-centres/${editingCode}` : "/api/regional-centres", {
        method: editingCode ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingCode ? Object.fromEntries(Object.entries(form).filter(([key]) => key !== "code")) : form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not save regional centre.");
      await load();
      resetForm();
      setMessage(editingCode ? "Regional centre updated." : "Regional centre added.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save regional centre.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (rc: RcRow) => {
    setEditingCode(rc.code);
    setForm({ code: rc.code, city: rc.city || "", state: rc.state || "", zone: rc.zone || "North", director_name: rc.director_name || "", designation: rc.designation || "", address: rc.address || "", phone: rc.phone || "", fax: rc.fax || "", email: rc.email || "", portal_url: rc.portal_url || "", jurisdiction: rc.jurisdiction || "" });
    setMessage("");
  };

  const handleDelete = async (rcCode: string) => {
    if (!window.confirm(`Delete regional centre RC-${rcCode}?`)) return;
    try {
      const res = await fetch(`/api/regional-centres/${rcCode}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not delete regional centre.");
      await load();
      if (editingCode === rcCode) resetForm();
      setMessage("Regional centre deleted.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not delete regional centre.");
    }
  };

  const filteredCentres = centres.filter((rc) => Object.values(rc).join(" ").toLowerCase().includes(search.toLowerCase()));

  return (
    <AdminShell
      title="Regional Centres Manager"
      subtitle="Add, update, or remove NIOS Regional Centres across India."
    >
      <form onSubmit={handleSave} className="mb-6 space-y-4 rounded-2xl border border-[#DCE5F0] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div><h2 className="flex items-center gap-2 text-base font-extrabold text-[#102B46]"><Building2 className="h-4 w-4 text-[#E89B32]" />{editingCode ? `Edit RC-${editingCode}` : "Add a regional centre"}</h2><p className="mt-1 text-xs text-slate-500">Maintain contact, jurisdiction and portal details shown in the public directory.</p></div>
          {editingCode && <button type="button" onClick={resetForm} className="inline-flex items-center gap-1 text-xs font-bold text-slate-600"><X className="h-4 w-4"/>Cancel edit</button>}
        </div>
        {message && <p role="status" className="rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-800">{message}</p>}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {([ ["code","Centre code"], ["city","City"], ["state","State / UT"], ["director_name","Regional director"], ["designation","Designation"], ["address","Postal address"], ["phone","Phone"], ["fax","Fax"], ["email","Email"], ["portal_url","Portal URL"], ["jurisdiction","Jurisdiction"] ] as const).map(([key,label]) => <input key={key} required={key === "code" || key === "city" || key === "state"} disabled={key === "code" && !!editingCode} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} placeholder={label} aria-label={label} className="h-10 rounded-lg border border-[#DCE5F0] px-3 text-sm disabled:bg-slate-100" />)}
          <select value={form.zone} onChange={(e) => setForm({ ...form, zone: e.target.value })} aria-label="Zone" className="h-10 rounded-lg border border-[#DCE5F0] bg-white px-3 text-sm">{["North","South","East","West","Central","North-East"].map((zone) => <option key={zone}>{zone}</option>)}</select>
        </div>
        <button disabled={saving} type="submit" className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#174F7A] px-5 text-xs font-bold text-white disabled:opacity-60"><Plus className="h-4 w-4"/>{saving ? "Saving…" : editingCode ? "Update centre" : "Add centre"}</button>
      </form>

      <section className="overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-[#E2E7ED] p-4 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-extrabold text-[#102B46]">Regional directory <span className="ml-1 rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-800">{filteredCentres.length} / {centres.length}</span></h2><p className="mt-1 text-xs text-slate-500">Search across every centre detail.</p></div><div className="relative w-full sm:w-72"><Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400"/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search centres…" aria-label="Search regional centres" className="h-9 w-full rounded-lg border border-[#DCE5F0] pl-9 pr-3 text-sm"/></div></div>
        <div className="divide-y divide-slate-100">{filteredCentres.map((rc) => <article key={rc.code} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className="rounded-md bg-[#102B46] px-2 py-1 font-mono text-xs font-bold text-white">RC-{rc.code}</span><h3 className="font-bold text-[#102B46]">{rc.city}, {rc.state}</h3><span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-[#174F7A]">{rc.zone}</span></div><div className="mt-2 grid gap-x-6 gap-y-1 text-xs text-slate-600 sm:grid-cols-2"><p>{rc.director_name || "Director not listed"}{rc.designation ? ` · ${rc.designation}` : ""}</p><p>{rc.phone || "Phone not listed"}{rc.fax ? ` · Fax ${rc.fax}` : ""}</p><p>{rc.email || "Email not listed"}</p><p>{rc.jurisdiction || "Jurisdiction not listed"}</p><p className="sm:col-span-2">{rc.address || "Address not listed"}</p></div>{rc.portal_url && <a href={rc.portal_url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#174F7A]">Portal <ExternalLink className="h-3 w-3"/></a>}</div><div className="flex shrink-0 gap-1"><button type="button" onClick={() => handleEdit(rc)} aria-label={`Edit RC-${rc.code}`} className="rounded-lg p-2 text-[#174F7A] hover:bg-blue-50"><Pencil className="h-4 w-4"/></button><button type="button" onClick={() => handleDelete(rc.code)} aria-label={`Delete RC-${rc.code}`} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4"/></button></div></article>)}{!filteredCentres.length && <p className="p-8 text-center text-sm text-slate-500">No regional centres match this search.</p>}</div>
      </section>
    </AdminShell>
  );
}
