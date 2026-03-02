import { NextResponse } from "next/server";
import { normalizeContent } from "@/lib/content";
import { getSupabaseServer, hasSupabaseConfig } from "@/lib/supabase-server";

export async function POST(req: Request) {
  if (!hasSupabaseConfig) {
    return NextResponse.json({ ok: false, error: "Supabase non configuré" }, { status: 500 });
  }

  const supabase = await getSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ ok: false, error: "Non authentifié" }, { status: 401 });
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (adminEmail && user.email?.toLowerCase() !== adminEmail) {
    return NextResponse.json({ ok: false, error: "Accès refusé" }, { status: 403 });
  }

  const body = (await req.json()) as { content?: unknown };
  const content = normalizeContent(body.content);

  const { error } = await supabase.from("site_content").upsert({
    id: 1,
    content,
    updated_at: new Date().toISOString(),
  });

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
