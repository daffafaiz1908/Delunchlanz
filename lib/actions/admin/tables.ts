"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient, createClient } from "@/lib/supabase/server";

export type AdminResult = { ok: boolean; message: string };

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/admin/login");
  }
}

function toQuota(value: FormDataEntryValue | null): number | null {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : null;
}

function toMinSpend(value: FormDataEntryValue | null): number | null {
  if (value === null || value === undefined) return null;
  const s = String(value).trim();
  if (s.length === 0) return null;
  const n = Number(s);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null;
}

export async function createTable(formData: FormData): Promise<AdminResult> {
  await requireAdmin();

  const eventId = String(formData.get("event_id") ?? "").trim();
  const tableName = String(formData.get("table_name") ?? "").trim();
  const totalQuota = toQuota(formData.get("total_quota"));
  const minSpend = toMinSpend(formData.get("min_spend"));

  if (!eventId || !tableName || totalQuota === null || totalQuota < 1) {
    return { ok: false, message: "Nama meja dan kuota valid diperlukan." };
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from("event_tables").insert({
    event_id: eventId,
    table_name: tableName,
    total_quota: totalQuota,
    available_quota: totalQuota,
    min_spend: minSpend,
  });

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/admin");
  return { ok: true, message: "Kategori meja ditambahkan." };
}

export async function updateTable(
  tableId: string,
  formData: FormData
): Promise<AdminResult> {
  await requireAdmin();

  const tableName = String(formData.get("table_name") ?? "").trim();
  const totalQuota = toQuota(formData.get("total_quota"));
  const minSpend = toMinSpend(formData.get("min_spend"));

  if (!tableName || totalQuota === null) {
    return { ok: false, message: "Nama meja dan kuota valid diperlukan." };
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase.rpc("update_table_quota", {
    p_table_id: tableId,
    p_total_quota: totalQuota,
  });

  if (error || !data) {
    return { ok: false, message: error?.message ?? "Gagal memperbarui meja." };
  }

  const { error: renameError } = await supabase
    .from("event_tables")
    .update({ table_name: tableName, min_spend: minSpend })
    .eq("id", tableId);

  if (renameError) {
    return { ok: false, message: renameError.message };
  }

  revalidatePath("/admin");
  return { ok: true, message: "Meja diperbarui." };
}

export async function deleteTable(tableId: string): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminClient();

  const { count, error: countError } = await supabase
    .from("registrations")
    .select("id", { count: "exact", head: true })
    .eq("table_id", tableId);

  if (countError) {
    return { ok: false, message: countError.message };
  }

  if (count && count > 0) {
    return {
      ok: false,
      message: `Meja ini masih direferensikan oleh ${count} pendaftar hosting. Hapus/dirubah pendaftar tersebut dulu.`,
    };
  }

  const { error } = await supabase.from("event_tables").delete().eq("id", tableId);

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/admin");
  return { ok: true, message: "Kategori meja dihapus." };
}