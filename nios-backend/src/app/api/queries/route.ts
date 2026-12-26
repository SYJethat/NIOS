import { NextResponse } from "next/server";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import type { ResultSetHeader, RowDataPacket } from "mysql2";

const createQuerySchema = z.object({
  name: z.string().min(2).max(160),
  email: z.string().email().max(160),
  phone: z.string().max(40).default(""),
  enrolment_no: z.string().max(80).default(""),
  subject: z.string().min(2).max(255),
  category: z.string().max(80).default("General"),
  message: z.string().min(5).max(4000),
});

export async function GET(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const where = status && status !== "All" ? "WHERE status = ?" : "";
    const params = status && status !== "All" ? [status] : [];

    const items = await query<RowDataPacket[]>(
      `SELECT * FROM learner_queries ${where} ORDER BY created_at DESC`,
      params
    );
    return NextResponse.json({ items });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch queries" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = createQuerySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please fill in all required fields accurately.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const res = await query<ResultSetHeader>(
      `INSERT INTO learner_queries (name, email, phone, enrolment_no, subject, category, message, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'Pending')`,
      [d.name, d.email, d.phone, d.enrolment_no, d.subject, d.category, d.message]
    );

    return NextResponse.json(
      {
        id: res.insertId,
        message: "Your query has been submitted successfully. Our team will respond shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to submit query" },
      { status: 500 }
    );
  }
}
