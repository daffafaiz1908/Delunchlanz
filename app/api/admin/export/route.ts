import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient, createClient } from "@/lib/supabase/server";

type ExportRow = {
  full_name: string;
  ig_username: string;
  phone_number: string;
  registration_type: string;
  status: string;
  dp_amount: string | number | null;
  notes: string | null;
  checked_in_at: string | null;
  created_at: string;
  events: { name: string } | null;
  event_tables: { table_name: string } | null;
};

function escapeCsv(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export async function GET(request: NextRequest) {
  const auth = await createClient();
  const {
    data: { user },
  } = await auth.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const searchParams = request.nextUrl.searchParams;
  const eventId = searchParams.get("event_id") ?? "";
  const type = (searchParams.get("type") ?? "ALL").toUpperCase();

  const supabase = createAdminClient();

  let eventLabel = "semua-event";
  if (eventId) {
    const { data: event } = await supabase
      .from("events")
      .select("name")
      .eq("id", eventId)
      .maybeSingle();
    if (event?.name) {
      eventLabel = event.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    }
  }

  let query = supabase
    .from("registrations")
    .select(
      "full_name, ig_username, phone_number, registration_type, status, dp_amount, notes, checked_in_at, created_at, events(name), event_tables(table_name)"
    )
    .order("created_at", { ascending: false });

  if (eventId) query = query.eq("event_id", eventId);
  if (type === "GUESTLIST" || type === "HOSTING") {
    query = query.eq("registration_type", type);
  }

  const { data: result, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const typeLabel: Record<string, string> = {
    GUESTLIST: "Guestlist",
    HOSTING: "Hosting",
  };
  const statusLabel: Record<string, string> = {
    PENDING: "Pending",
    CONFIRMED: "Confirmed",
    CANCELLED: "Cancelled",
  };

  const header = [
    "Nama Lengkap",
    "Instagram",
    "No HP/WA",
    "Tipe",
    "Status",
    "Event",
    "Meja",
    "DP / Min Spend (Rp)",
    "Catatan",
    "Check-in",
    "Waktu Daftar",
  ];
  const rows = (result as unknown as ExportRow[]).map((r) => [
    r.full_name ?? "",
    r.ig_username ?? "",
    r.phone_number ?? "",
    typeLabel[r.registration_type] ?? r.registration_type ?? "",
    statusLabel[r.status] ?? r.status ?? "",
    r.events?.name ?? "",
    r.event_tables?.table_name ?? "",
    r.dp_amount === null || r.dp_amount === undefined ? "" : String(r.dp_amount),
    r.notes ?? "",
    r.checked_in_at ? new Date(r.checked_in_at).toLocaleString("id-ID") : "",
    new Date(r.created_at).toLocaleString("id-ID"),
  ]);

  const csv = [header, ...rows]
    .map((row) => row.map(escapeCsv).join(","))
    .join("\r\n");

  return new NextResponse(`\uFEFF${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="registrations-${eventLabel}-${Date.now()}.csv"`,
    },
  });
}