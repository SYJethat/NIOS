import { NextRequest } from "next/server";
import { getSqliteDb } from "@/lib/sqlite-db";
import { jsonOk, jsonError, parsePagination } from "@/lib/api-utils";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { page, limit, offset, searchParams } = parsePagination(req);
    const linkType = searchParams.get("link_type");
    const domain = searchParams.get("domain");

    const where: string[] = [];
    const params: unknown[] = [];

    if (linkType) {
      where.push("link_type = ?");
      params.push(linkType);
    }
    if (domain) {
      where.push("domain LIKE ?");
      params.push(`%${domain}%`);
    }

    const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const db = getSqliteDb();
    const total = (db.prepare(`SELECT COUNT(*) as c FROM external_links ${whereSql}`).get(...params)?.c as number) ?? 0;
    const items = db
      .prepare(`SELECT id, url, source_page_url, domain, link_type, anchor_text FROM external_links ${whereSql} LIMIT ? OFFSET ?`)
      .all(...params, limit, offset);

    return jsonOk({ page, limit, total, total_pages: Math.ceil(total / limit), items });
  } catch (err) {
    return jsonError(err instanceof Error ? err.message : "Failed to query external links", 500);
  }
}
