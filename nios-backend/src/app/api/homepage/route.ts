import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import type { RowDataPacket } from "mysql2";

export async function GET() {
  try {
    const [heroSlides, quickAccess, whatsNew, holidays, officialPortals, leadership] =
      await Promise.all([
        query<RowDataPacket[]>(
          `SELECT * FROM hero_slides WHERE is_active = 1 ORDER BY sort_order ASC, created_at DESC`
        ),
        query<RowDataPacket[]>(
          `SELECT * FROM quick_access_items WHERE is_active = 1 ORDER BY sort_order ASC`
        ),
        query<RowDataPacket[]>(
          `SELECT * FROM whats_new_items WHERE is_active = 1 ORDER BY sort_order ASC`
        ),
        query<RowDataPacket[]>(
          `SELECT * FROM calendar_holidays ORDER BY holiday_date ASC`
        ),
        query<RowDataPacket[]>(
          `SELECT * FROM official_portals ORDER BY sort_order ASC`
        ),
        query<RowDataPacket[]>(
          `SELECT * FROM leadership_dignitaries WHERE is_active = 1 ORDER BY sort_order ASC, created_at DESC`
        ),
      ]);

    return NextResponse.json({
      hero_slides: heroSlides,
      quick_access_items: quickAccess,
      whats_new_items: whatsNew,
      calendar_holidays: holidays,
      official_portals: officialPortals,
      leadership_dignitaries: leadership,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load homepage" },
      { status: 500 }
    );
  }
}
