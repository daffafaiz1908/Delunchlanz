"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { SITE_CONTENT_KEYS } from "@/lib/site-content/defaults";

export type SiteResult = { ok: boolean; message: string };

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/admin/login");
  }
}

export async function updateSiteSetting(
  key: string,
  value: unknown
): Promise<SiteResult> {
  await requireAdmin();

  if (!(SITE_CONTENT_KEYS as readonly string[]).includes(key)) {
    return { ok: false, message: "Key konten tidak valid." };
  }
  if (value === null || typeof value !== "object") {
    return { ok: false, message: "Konten tidak valid." };
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("site_settings")
    .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: "key" });

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/");
  return { ok: true, message: "Konten website berhasil disimpan." };
}