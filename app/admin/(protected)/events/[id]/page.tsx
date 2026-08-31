import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/server";
import { normalizeRegistrations } from "@/lib/registrations";
import EventDetailClient from "@/components/admin/EventDetailClient";
import type { EventRow, EventTable } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminEventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const admin = createAdminClient();
  const [{ data: event }, { data: tables }, { data: regs }] = await Promise.all([
    admin
      .from("events")
      .select("id, name, slug, venue, event_date, poster_url, is_active")
      .eq("id", id)
      .maybeSingle(),
    admin
      .from("event_tables")
      .select("id, event_id, table_name, total_quota, available_quota, min_spend")
      .eq("event_id", id)
      .order("table_name", { ascending: true }),
    admin
      .from("registrations")
      .select(
        "id, event_id, registration_type, status, full_name, ig_username, phone_number, table_id, dp_amount, notes, checked_in_at, created_at, events(name), event_tables(table_name)"
      )
      .eq("event_id", id)
      .order("created_at", { ascending: false })
      .limit(500),
  ]);

  if (!event) {
    notFound();
  }

  return (
    <EventDetailClient
      event={event as EventRow}
      tables={(tables ?? []) as EventTable[]}
      registrations={normalizeRegistrations(regs)}
    />
  );
}