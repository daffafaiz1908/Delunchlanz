"use server";

import { hostingMessage, waLink } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";

export type ActionResult = { ok: boolean; message: string };

type RegistrationPayload = {
  event_id: string;
  full_name: string;
  ig_username: string;
  phone_number: string;
};

type BookingError =
  | "invalid"
  | "sold_out"
  | "event_not_found"
  | "not_found";

function clean(value: FormDataEntryValue | null): string {
  return String(value ?? "").trim();
}

/**
 * Hidden honeypot field. Bots tend to auto-fill every input, so a non-empty
 * value means we can safely treat the request as spam without even hitting
 * the database.
 */
function isSpam(formData: FormData): boolean {
  return clean(formData.get("company")).length > 0;
}

function cleanIg(value: string): string {
  return value.replace(/^@/, "").replace(/[^a-zA-Z0-9_.]/g, "").slice(0, 60);
}

function isValidPhone(value: string): boolean {
  return /^\+?[0-9]{9,18}$/.test(value);
}

function parseRoomBooking(
  formData: FormData
): { ok: true; payload: RegistrationPayload } | { ok: false; message: string; reason: BookingError } {
  const payload: RegistrationPayload = {
    event_id: clean(formData.get("event_id")),
    full_name: clean(formData.get("full_name")),
    ig_username: clean(formData.get("ig_username")),
    phone_number: clean(formData.get("phone_number")),
  };
  payload.ig_username = cleanIg(payload.ig_username);

  if (
    payload.event_id.length < 1 ||
    payload.full_name.length < 2 ||
    payload.full_name.length > 120 ||
    payload.ig_username.length < 1 ||
    !isValidPhone(payload.phone_number)
  ) {
    return {
      ok: false,
      reason: "invalid",
      message: "Mohon lengkapi data dengan format yang benar.",
    };
  }

  return { ok: true, payload };
}

export async function submitGuestlist(
  formData: FormData
): Promise<ActionResult> {
  if (isSpam(formData)) {
    return { ok: true, message: "Pendaftaran Guestlist Berhasil" };
  }

  const parsed = parseRoomBooking(formData);
  if (!parsed.ok) {
    return { ok: false, message: parsed.message };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("book_guestlist", {
    p_event_id: parsed.payload.event_id,
    p_full_name: parsed.payload.full_name,
    p_ig_username: parsed.payload.ig_username,
    p_phone_number: parsed.payload.phone_number,
  });

  if (error) {
    return { ok: false, message: "Gagal menyimpan pendaftaran. Silakan coba lagi." };
  }

  const result = data as { ok: boolean } | null;
  if (!result?.ok) {
    return { ok: false, message: "Gagal menyimpan pendaftaran. Silakan coba lagi." };
  }

  return { ok: true, message: "Pendaftaran Guestlist Berhasil" };
}

export type HostingResult =
  | { ok: true; waUrl: string; message: string }
  | { ok: false; reason: BookingError; message: string };

export async function bookHosting(formData: FormData): Promise<HostingResult> {
  if (isSpam(formData)) {
    return { ok: false, reason: "invalid", message: "Gagal memproses booking." };
  }

  const parsed = parseRoomBooking(formData);
  if (!parsed.ok) {
    return { ok: false, reason: parsed.reason, message: parsed.message };
  }

  const tableId = clean(formData.get("table_id"));
  if (tableId.length < 1) {
    return { ok: false, reason: "invalid", message: "Pilih kategori meja yang tersedia." };
  }

  const supabase = await createClient();

  const { data: event } = await supabase
    .from("events")
    .select("id, name")
    .eq("id", parsed.payload.event_id)
    .maybeSingle();

  if (!event) {
    return { ok: false, reason: "invalid", message: "Event tidak ditemukan." };
  }

  const { data, error } = await supabase.rpc("book_hosting", {
    p_event_id: parsed.payload.event_id,
    p_table_id: tableId,
    p_full_name: parsed.payload.full_name,
    p_ig_username: parsed.payload.ig_username,
    p_phone_number: parsed.payload.phone_number,
  });

  if (error) {
    return {
      ok: false,
      reason: "invalid",
      message: "Booking gagal diproses. Silakan coba lagi.",
    };
  }

  const result = data as {
    ok: boolean;
    reason?: string;
    table_name?: string;
  } | null;

  if (!result?.ok) {
    const reason = (result?.reason ?? "invalid") as BookingError;
    if (reason === "sold_out" || reason === "not_found") {
      return {
        ok: false,
        reason,
        message:
          reason === "sold_out"
            ? "Maaf, meja tersebut sudah habis (Sold Out)."
            : "Maaf, meja tersebut sudah tidak tersedia.",
      };
    }
    return {
      ok: false,
      reason: "invalid",
      message: "Booking gagal diproses. Silakan coba lagi.",
    };
  }

  const waUrl = waLink(
    hostingMessage(
      event.name,
      result.table_name ?? "",
      parsed.payload.full_name
    )
  );

  return { ok: true, waUrl, message: "Booking meja berhasil!" };
}