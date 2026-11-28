import { NextResponse } from "next/server";
import { db } from "@/lib/db";

/** GET /api/waitlist/count → { count } of distinct servers on the waitlist. */
export async function GET() {
  try {
    const pool = await db();
    const { rows } = await pool.query<{ count: string }>(
      "SELECT COUNT(DISTINCT lower(server_name)) AS count FROM waitlist"
    );
    return NextResponse.json(
      { count: Number(rows[0]?.count ?? 0) },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
    );
  } catch (err) {
    console.error("waitlist count failed", err);
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
