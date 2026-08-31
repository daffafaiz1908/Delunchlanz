"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import type { RegistrationStatus } from "@/lib/types";

export type RegistrationResult = { ok: boolean; message: string };

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/admin/login");
  }
}

function toNum(value: unknown): number | null {
  if (value === null || value === undefined) return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

const STATUSES: RegistrationStatus[] = ["PENDING", "CONFIRMED", "CANCELLED"];

export async function updateRegistration(
  registrationId: string,
  formData: FormData
): Promise<RegistrationResult> {
  await requireAdmin();

  const fullName = String(formData.get("full_name") ?? "").trim();
  const igUsername = String(formData.get("ig_username") ?? "").trim().replace(/^@/, "");
  const phoneNumber = String(formData.get("phone_number") ?? "").trim();
  const statusRaw = String(formData.get("status") ?? "").toUpperCase();
  const dpAmount = toNum(formData.get("dp_amount"));
  const notes = String(formData.get("notes") ?? "").trim();

  if (fullName.length < 2 || igUsername.length < 1 || phoneNumber.length < 9) {
    return { ok: false, message: "Nama, Instagram, dan nomor HP harus diisi dengan benar." };
  }

  if (!(STATUSES as string[]).includes(statusRaw)) {
    return { ok: false, message: "Status tidak valid." };
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("registrations")
    .update({
      full_name: fullName,
      ig_username: igUsername,
      phone_number: phoneNumber,
      status: statusRaw as RegistrationStatus,
      dp_amount: dpAmount,
      notes: notes.length > 0 ? notes : null,
    })
    .eq("id", registrationId);

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/admin");
  return { ok: true, message: "Data pendaftar diperbarui." };
}

export async function toggleCheckIn(registrationId: string): Promise<RegistrationResult> {
  await requireAdmin();

  const supabase = createAdminClient();

  const { data: reg } = await supabase
    .from("registrations")
    .select("checked_in_at")
    .eq("id", registrationId)
    .maybeSingle();

  if (!reg) {
    return { ok: false, message: "Pendaftar tidak ditemukan." };
  }

  const { error } = await supabase
    .from("registrations")
    .update({ checked_in_at: reg.checked_in_at ? null : new Date().toISOString() })
    .eq("id", registrationId);

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/admin");
  return {
    ok: true,
    message: reg.checked_in_at ? "Check-in dibatalkan." : "Check-in berhasil.",
  };
}

/**
 * Hapus pendaftar. Jika ini booking HOSTING, kuota meja yang sempat berkurang
 * dikembalikan agar tidak "hilang" karena baris dihapus manual.
 */
export async function deleteRegistration(registrationId: string): Promise<RegistrationResult> {
  await requireAdmin();

  const supabase = createAdminClient();

  const { data: reg } = await supabase
    .from("registrations")
    .select("registration_type, table_id")
    .eq("id", registrationId)
    .maybeSingle();

  if (!reg) {
    return { ok: false, message: "Pendaftar tidak ditemukan." };
  }

  if (reg.registration_type === "HOSTING" && reg.table_id) {
    const { error: quotaError } = await supabase.rpc("increment_table_quota", {
      p_table_id: reg.table_id,
    });
    if (quotaError) {
      return { ok: false, message: quotaError.message };
    }
  }

  const { error } = await supabase.from("registrations").delete().eq("id", registrationId);
  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/admin");
  return { ok: true, message: "Pendaftar dihapus." };
}