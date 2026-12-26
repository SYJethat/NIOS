"use client";

import React, { useState } from "react";
import { Loader2, Upload } from "lucide-react";

interface MediaUrlInputProps {
  value: string;
  onChange: (nextUrl: string) => void;
  section?: string;
  accept?: string;
  placeholder?: string;
  ariaLabel?: string;
  buttonLabel?: string;
  className?: string;
  onUploaded?: (fileName: string, url: string) => void;
  onError?: (message: string) => void;
}

const DEFAULT_ACCEPT =
  ".jpg,.jpeg,.png,.webp,.gif,.svg,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip,.mp4,.webm,.mov,.m4v,.mp3,.wav";

export function MediaUrlInput({
  value,
  onChange,
  section = "general",
  accept = DEFAULT_ACCEPT,
  placeholder = "Paste URL or upload file...",
  ariaLabel,
  buttonLabel = "Upload",
  className = "h-10 w-full rounded-lg border border-[#DCE5F0] bg-white px-3 text-sm focus:border-[#174F7A] focus:outline-none",
  onUploaded,
  onError,
}: MediaUrlInputProps) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("section", section);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      onChange(data.url);
      onUploaded?.(data.fileName || file.name, data.url);
    } catch (err) {
      onError?.(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="flex gap-1.5 w-full">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel || placeholder}
        className={className}
      />
      <label className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#DCE5F0] bg-[#F8FAFC] px-3 text-xs font-bold text-[#102B46] hover:border-[#174F7A] transition-colors">
        {uploading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#174F7A]" />
        ) : (
          <Upload className="h-3.5 w-3.5" />
        )}
        <span>{uploading ? "..." : buttonLabel}</span>
        <input
          type="file"
          accept={accept}
          onChange={handleFile}
          disabled={uploading}
          className="hidden"
        />
      </label>
    </div>
  );
}
