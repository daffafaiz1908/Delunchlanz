import { createAdminClient } from "@/lib/supabase/server";
import EventListClient from "@/components/admin/EventListClient";
import type { EventRow } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminEventsPage() {
  const admin = createAdminClient();
  const { data } = await admin
    .from("events")
    .select("id, name, slug, venue, event_date, poster_url, is_active")
    .order("event_date", { ascending: false });

  return <EventListClient events={(data ?? []) as EventRow[]} />;
}