import fs from "node:fs";
import path from "node:path";
import { NextRequest } from "next/server";
import { jsonOk, jsonError, parsePagination } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

const UPLOADS_ROOT = path.resolve(process.cwd(), "data", "uploads");

interface RepoFileItem {
  name: string;
  ext: string;
  size: number;
  relative_path: string;
  category: string;
  download_url: string;
}

function walkSection(sectionDir: string, section: string, q: string, extFilter: string): RepoFileItem[] {
  const results: RepoFileItem[] = [];
  if (!fs.existsSync(sectionDir)) return results;

  const stack = [sectionDir];
  while (stack.length > 0) {
    const dir = stack.pop()!;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name === ".DS_Store") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (q && !entry.name.toLowerCase().includes(q)) continue;
        if (extFilter && ext !== extFilter) continue;
        const rel = path.relative(sectionDir, full);
        const parts = rel.split(path.sep);
        const st = fs.statSync(full);
        const urlRel = [section, ...parts].map(encodeURIComponent).join("/");
        results.push({
          name: entry.name,
          ext,
          size: st.size,
          relative_path: `uploads/${section}/${rel.replace(/\\/g, "/")}`,
          category: section,
          download_url: `/uploads/${urlRel}`,
        });
      }
    }
  }
  results.sort((a, b) => a.name.localeCompare(b.name));
  return results;
}

export async function GET(req: NextRequest) {
  try {
    const { page, limit, offset, searchParams } = parsePagination(req, 30, 100);
    const group = path.basename((searchParams.get("group") || "tenders").trim());
    const q = (searchParams.get("q") || "").trim().toLowerCase();
    const ext = (searchParams.get("ext") || "").trim().toLowerCase();

    const sectionDir = path.resolve(UPLOADS_ROOT, group);
    if (!sectionDir.startsWith(UPLOADS_ROOT + path.sep) || !fs.existsSync(sectionDir)) {
      return jsonError("Invalid repository section", 400);
    }

    const all = walkSection(sectionDir, group, q, ext);
    const total = all.length;
    const items = all.slice(offset, offset + limit);

    return jsonOk({
      group,
      page,
      limit,
      total,
      total_pages: Math.ceil(total / limit),
      items,
    });
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Failed to list repository files", 500);
  }
}
