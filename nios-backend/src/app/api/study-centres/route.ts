import { NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2";
import { query } from "@/lib/db";

export async function GET() {
  try {
    const rows = await query<RowDataPacket[]>(
      `SELECT * FROM study_centres ORDER BY id ASC`
    );
    return NextResponse.json({ items: rows });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch study centres" },
      { status: 500 }
    );
  }
}
