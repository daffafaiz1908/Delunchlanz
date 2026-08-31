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

function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

async function handlePoster(
  formData: FormData,
  previousUrl: string | null
): Promise<string | null> {
  const file = formData.get("poster");
  if (!(file instanceof File) || file.size === 0) {
    return previousUrl;
  }

  const supabase = createAdminClient();
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${crypto.randomUUID()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("posters")
    .upload(path, file, {
      contentType: file.type || "image/jpeg",
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const { data } = supabase.storage.from("posters").getPublicUrl(path);

  if (previousUrl) {
    const oldPath = previousUrl.split("/posters/")[1];
    if (oldPath) {
      await supabase.storage.from("posters").remove([oldPath]).catch(() => {});
    }
  }

  return data.publicUrl;
}

type NewTableDef = {
  table_name: string;
  total_quota: number;
  min_spend: number | null;
};

function parseTablePlanner(formData: FormData): NewTableDef[] {
  const raw = formData.get("tables_json");
  if (typeof raw !== "string" || raw.trim().length === 0) return [];

  try {
    const arr: unknown = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];

    return arr
      .filter(
        (t): t is Record<string, unknown> =>
          !!t &&
          typeof t === "object" &&
          typeof t.table_name === "string" &&
          Number(t.total_quota) >= 1
      )
      .map((t) => ({
        table_name: String(t.table_name).trim().slice(0, 80),
        total_quota: Math.floor(Number(t.total_quota)),
        min_spend:
          t.min_spend !== undefined &&
          t.min_spend !== null &&
          Number.isFinite(Number(t.min_spend)) &&
          Number(t.min_spend) >= 0
            ? Math.round(Number(t.min_spend) * 100) / 100
            : null,
      }));
  } catch {
    return [];
  }
}

export async function createEvent(formData: FormData): Promise<AdminResult> {
  await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const venue = String(formData.get("venue") ?? "").trim();
  const eventDate = String(formData.get("event_date") ?? "").trim();
  const isActive = formData.get("is_active") === "on";

  if (!name || !venue || !eventDate) {
    return { ok: false, message: "Nama, venue, dan tanggal event diperlukan." };
  }

  const supabase = createAdminClient();

  let slug = slugify(name) || "event";
  const { data: existing } = await supabase
    .from("events")
    .select("id")
    .eq("slug", slug)
    .maybeSingle();
  if (existing) {
    slug = `${slug}-${Date.now().toString(36)}`;
  }

  let posterUrl: string | null = null;
  try {
    posterUrl = await handlePoster(formData, null);
  } catch (err) {
    return {
      ok: false,
      message: `Upload poster gagal: ${err instanceof Error ? err.message : "unknown"}`,
    };
  }

  const { data: event, error } = await supabase
    .from("events")
    .insert({
      name,
      slug,
      venue,
      event_date: eventDate,
      is_active: isActive,
      poster_url: posterUrl,
    })
    .select("id")
    .single();

  if (error) {
    return { ok: false, message: error.message };
  }

  const eventId = event?.id;
  if (!eventId) {
    return { ok: false, message: "Gagal menyimpan event." };
  }

  const tables = parseTablePlanner(formData);
  if (tables.length > 0) {
    const { error: tablesError } = await supabase.from("event_tables").insert(
      tables.map((t) => ({
        event_id: eventId,
        table_name: t.table_name,
        total_quota: t.total_quota,
        available_quota: t.total_quota,
        min_spend: t.min_spend,
      }))
    );

    if (tablesError) {
      await supabase.from("events").delete().eq("id", eventId);
      return { ok: false, message: `Gagal menyimpan kategori meja: ${tablesError.message}` };
    }
  }

  revalidatePath("/admin");
  return { ok: true, message: "Event berhasil dibuat." };
}

export async function updateEvent(
  eventId: string,
  formData: FormData
): Promise<AdminResult> {
  await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const venue = String(formData.get("venue") ?? "").trim();
  const eventDate = String(formData.get("event_date") ?? "").trim();
  const isActive = formData.get("is_active") === "on";

  if (!name || !venue || !eventDate) {
    return { ok: false, message: "Nama, venue, dan tanggal event diperlukan." };
  }

  const supabase = createAdminClient();

  const { data: current } = await supabase
    .from("events")
    .select("poster_url")
    .eq("id", eventId)
    .maybeSingle();

  let posterUrl: string | null = current?.poster_url ?? null;
  try {
    posterUrl = await handlePoster(formData, posterUrl);
  } catch (err) {
    return {
      ok: false,
      message: `Upload poster gagal: ${err instanceof Error ? err.message : "unknown"}`,
    };
  }

  const { error } = await supabase
    .from("events")
    .update({ name, venue, event_date: eventDate, is_active: isActive, poster_url: posterUrl })
    .eq("id", eventId);

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/admin");
  return { ok: true, message: "Event berhasil diperbarui." };
}

export async function deleteEvent(eventId: string): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminClient();

  const { data: current } = await supabase
    .from("events")
    .select("poster_url")
    .eq("id", eventId)
    .maybeSingle();
  if (current?.poster_url) {
    const oldPath = current.poster_url.split("/posters/")[1];
    if (oldPath) {
      await supabase.storage.from("posters").remove([oldPath]).catch(() => {});
    }
  }

  const { error } = await supabase.from("events").delete().eq("id", eventId);

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/admin");
  return { ok: true, message: "Event berhasil dihapus." };
}

export async function toggleEventActive(
  eventId: string,
  isActive: boolean
): Promise<AdminResult> {
  await requireAdmin();

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("events")
    .update({ is_active: isActive })
    .eq("id", eventId);

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/admin");
  return { ok: true, message: isActive ? "Event diaktifkan." : "Event dinonaktifkan." };
}
