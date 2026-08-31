import { createAdminClient } from "@/lib/supabase/server";
import { normalizeRegistrations } from "@/lib/registrations";
import OverviewClient from "@/components/admin/OverviewClient";
import type { EventRow, EventTable } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const admin = createAdminClient();
  const [eventsRes, tablesRes, regsRes] = await Promise.all([
    admin
      .from("events")
      .select("id, name, slug, venue, event_date, poster_url, is_active")
      .order("event_date", { ascending: false })
      .limit(50),
    admin
      .from("event_tables")
      .select("id, event_id, table_name, total_quota, available_quota, min_spend"),
    admin
      .from("registrations")
      .select(
        "id, event_id, registration_type, status, full_name, ig_username, phone_number, table_id, dp_amount, notes, checked_in_at, created_at, events(name), event_tables(table_name)"
      )
      .order("created_at", { ascending: false })
      .limit(200),
  ]);

  return (
    <OverviewClient
      events={(eventsRes.data ?? []) as EventRow[]}
      tables={(tablesRes.data ?? []) as EventTable[]}
      registrations={normalizeRegistrations(regsRes.data)}
    />
  );
}