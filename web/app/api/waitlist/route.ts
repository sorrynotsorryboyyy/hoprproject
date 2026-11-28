import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { fr } from "@/dictionaries/fr";
import { hasLocale } from "@/lib/i18n";

const MEMBER_RANGES = fr.waitlist.membersOptions.map((o) => o.value);
const THEMES = fr.waitlist.themeOptions.map((o) => o.value);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INVITE_RE = /^(https?:\/\/)?(www\.)?(discord\.gg|discord\.com\/invite)\/[\w-]+\/?$/i;

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const email = str(body.email, 254).toLowerCase();
  const discordUser = str(body.discordUser, 64) || null;
  const serverName = str(body.serverName, 100);
  const serverInvite = str(body.serverInvite, 200) || null;
  const memberRange = str(body.memberRange, 20);
  const theme = str(body.theme, 20);
  const lang = str(body.lang, 5);

  const valid =
    EMAIL_RE.test(email) &&
    serverName.length > 0 &&
    (!serverInvite || INVITE_RE.test(serverInvite)) &&
    MEMBER_RANGES.includes(memberRange) &&
    THEMES.includes(theme) &&
    hasLocale(lang) &&
    body.consent === true;

  if (!valid) return NextResponse.json({ error: "invalid" }, { status: 400 });

  try {
    const pool = await db();
    await pool.query(
      `INSERT INTO waitlist (email, discord_user, server_name, server_invite, member_range, theme, lang)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (email, server_name) DO NOTHING`,
      [email, discordUser, serverName, serverInvite, memberRange, theme, lang]
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("waitlist insert failed", err);
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
