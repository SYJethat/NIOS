import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const rcSchema = z.object({
  code: z.string().min(1).max(32),
  city: z.string().min(1).max(120),
  state: z.string().min(1).max(160),
  zone: z.string().min(1).max(64),
  director_name: z.string().max(255).default(""),
  designation: z.string().max(255).default(""),
  address: z.string().default(""),
  phone: z.string().max(160).default(""),
  fax: z.string().max(80).default(""),
  email: z.string().max(255).default(""),
  portal_url: z.string().max(512).default(""),
  jurisdiction: z.string().default(""),
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const zone = searchParams.get("zone");
    const state = searchParams.get("state");
    const q = searchParams.get("q");

    const where: string[] = [];
    const params: unknown[] = [];

    if (zone && zone !== "All") {
      where.push("zone = ?");
      params.push(zone);
    }
    if (state && state !== "All") {
      where.push("state LIKE ?");
      params.push(`%${state}%`);
    }
    if (q && q.trim()) {
      where.push("(city LIKE ? OR state LIKE ? OR code LIKE ? OR director_name LIKE ?)");
      const like = `%${q.trim()}%`;
      params.push(like, like, like, like);
    }

    const whereClause = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const items = await query<RowDataPacket[]>(
      `SELECT * FROM regional_centres ${whereClause} ORDER BY code ASC`,
      params
    );
    return NextResponse.json({ items });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch centres" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = rcSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }

    const d = parsed.data;
    await query<ResultSetHeader>(
      `INSERT INTO regional_centres (code, city, state, zone, director_name, designation, address, phone, fax, email, portal_url, jurisdiction)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
        city=VALUES(city), state=VALUES(state), zone=VALUES(zone), director_name=VALUES(director_name),
        designation=VALUES(designation), address=VALUES(address), phone=VALUES(phone), fax=VALUES(fax),
        email=VALUES(email), portal_url=VALUES(portal_url), jurisdiction=VALUES(jurisdiction)`,
      [
        d.code,
        d.city,
        d.state,
        d.zone,
        d.director_name,
        d.designation,
        d.address,
        d.phone,
        d.fax,
        d.email,
        d.portal_url,
        d.jurisdiction,
      ]
    );

    await logAudit(auth.session.userId, "CREATE", "regional_centres", d.code);
    revalidatePath("/regional-centres");
    revalidatePath("/contact/regional-centres");
    return NextResponse.json({ code: d.code }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save centre" },
      { status: 500 }
    );
  }
}
