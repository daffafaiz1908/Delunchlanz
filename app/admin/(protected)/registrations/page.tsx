import { createAdminClient } from "@/lib/supabase/server";
import { normalizeRegistrations } from "@/lib/registrations";
import RegistrationsClient from "@/components/admin/RegistrationsClient";
import type { EventRow } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminRegistrationsPage() {
  const admin = createAdminClient();
  const [{ data: events }, { data: regs }] = await Promise.all([
    admin
      .from("events")
      .select("id, name")
      .order("event_date", { ascending: false })
      .limit(200),
    admin
      .from("registrations")
      .select(
        "id, event_id, registration_type, status, full_name, ig_username, phone_number, table_id, dp_amount, notes, checked_in_at, created_at, events(name), event_tables(table_name)"
      )
      .order("created_at", { ascending: false })
      .limit(2000),
  ]);

  return (
    <RegistrationsClient
      events={(events ?? []) as EventRow[]}
      registrations={normalizeRegistrations(regs)}
    />
  );
}