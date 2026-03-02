import { redirect } from "next/navigation";
import { SITE } from "@/config/site";
import { ContentEditor } from "@/app/admin/content/content-editor";
import { getSiteContent } from "@/lib/content";
import { getSupabaseServer, hasSupabaseConfig } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  if (!hasSupabaseConfig) {
    redirect(SITE.adminPath);
  }

  const supabase = await getSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(SITE.adminPath);
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

  if (adminEmail && user.email?.toLowerCase() !== adminEmail) {
    redirect(SITE.adminPath);
  }

  const content = await getSiteContent();

  return <ContentEditor initialContent={content} userEmail={user.email ?? "admin"} />;
}
