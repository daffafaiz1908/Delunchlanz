import type { RegistrationJoined } from "./types";

type RawRegistration = {
  id: string;
  event_id: string;
  registration_type: string;
  status: string;
  full_name: string;
  ig_username: string;
  phone_number: string;
  table_id: string | null;
  dp_amount: number | null;
  notes: string | null;
  checked_in_at: string | null;
  created_at: string;
  events?: { name?: string } | { name?: string }[] | null;
  event_tables?: { table_name?: string } | { table_name?: string }[] | null;
};

export function normalizeRegistrations(raw: unknown): RegistrationJoined[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  return (raw as RawRegistration[]).map((r) => ({
    id: r.id,
    event_id: r.event_id,
    registration_type: r.registration_type as RegistrationJoined["registration_type"],
    status: (r.status ?? "PENDING") as RegistrationJoined["status"],
    full_name: r.full_name,
    ig_username: r.ig_username,
    phone_number: r.phone_number,
    table_id: r.table_id,
    dp_amount: r.dp_amount ?? null,
    notes: r.notes ?? null,
    checked_in_at: r.checked_in_at ?? null,
    created_at: r.created_at,
    events: (
      Array.isArray(r.events) ? (r.events[0] ?? null) : (r.events ?? null)
    ) as { name: string } | null,
    event_tables: (
      Array.isArray(r.event_tables) ? (r.event_tables[0] ?? null) : (r.event_tables ?? null)
    ) as { table_name: string } | null,
    event_name: (
      Array.isArray(r.events) ? (r.events[0]?.name ?? null) : (r.events?.name ?? null)
    ) ?? null,
    table_name: (
      Array.isArray(r.event_tables)
        ? (r.event_tables[0]?.table_name ?? null)
        : (r.event_tables?.table_name ?? null)
    ) ?? null,
  }));
}