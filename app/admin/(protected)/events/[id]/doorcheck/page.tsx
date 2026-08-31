import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/server";
import { normalizeRegistrations } from "@/lib/registrations";
import PrintButton from "./print-button";

export const dynamic = "force-dynamic";

export default async function DoorCheckPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const admin = createAdminClient();
  const [{ data: event }, { data: regs }] = await Promise.all([
    admin
      .from("events")
      .select("id, name, slug, venue, event_date, is_active")
      .eq("id", id)
      .maybeSingle(),
    admin
      .from("registrations")
      .select(
        "id, event_id, registration_type, status, full_name, ig_username, phone_number, table_id, dp_amount, notes, checked_in_at, created_at, events(name), event_tables(table_name)"
      )
      .eq("event_id", id)
      .in("status", ["PENDING", "CONFIRMED"])
      .order("created_at", { ascending: true })
      .limit(1000),
  ]);

  if (!event) {
    notFound();
  }

  const registrations = normalizeRegistrations(regs)
    .filter((r) => r.status !== "CANCELLED")
    .sort((a, b) => {
      if (a.registration_type !== b.registration_type) {
        return a.registration_type === "HOSTING" ? -1 : 1;
      }
      return (a.table_name ?? "").localeCompare(b.table_name ?? "") || a.full_name.localeCompare(b.full_name);
    });

  const checkedIn = registrations.filter((r) => r.checked_in_at).length;

  return (
    <section className="bg-zinc-950 min-h-screen text-zinc-900 print:text-black">
      <div className="max-w-4xl mx-auto p-6 print:p-0">
        <div className="flex items-center justify-between mb-6 print:hidden">
          <p className="text-gray-400 text-sm">Door-Check view — cukup buka, lalu print.</p>
          <PrintButton />
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm print:shadow-none">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b-4 border-zinc-900 pb-5 mb-6">
            <div>
              <h1 className="text-3xl font-extrabold">Door-Check List</h1>
              <p className="mt-2">
                <span className="font-bold">{event.name}</span>
                <br />
                <span className="text-zinc-500">
                  {event.venue} ·{" "}
                  {new Date(event.event_date).toLocaleString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-extrabold">{registrations.length}</p>
              <p className="text-sm text-zinc-500">Total Guest</p>
              <p className="text-sm text-zinc-600 mt-1">
                <span className="font-bold text-green-700">{checkedIn}</span> sudah check-in
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            <span className="text-xs font-bold text-zinc-700 border-2 border-zinc-900 rounded-full px-3 py-1">
              {registrations.filter((r) => r.registration_type === "HOSTING").length} Hosting
            </span>
            <span className="text-xs font-bold text-zinc-700 border-2 border-zinc-900 rounded-full px-3 py-1">
              {registrations.filter((r) => r.registration_type === "GUESTLIST").length} Guestlist
            </span>
          </div>

          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-zinc-800 text-left">
                <th className="py-2 pr-3 font-extrabold w-10">#</th>
                <th className="py-2 pr-3 font-extrabold">Nama (IG)</th>
                <th className="py-2 pr-3 font-extrabold">Tipe</th>
                <th className="py-2 pr-3 font-extrabold">Meja</th>
                <th className="py-2 font-extrabold text-right w-24">Status</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((reg, index) => (
                <tr key={reg.id} className="border-b border-zinc-200">
                  <td className="py-2.5 pr-3 text-zinc-500">{index + 1}</td>
                  <td className="py-2.5 pr-3">
                    <span
                      className={`font-semibold ${reg.checked_in_at ? "line-through text-zinc-400" : ""}`}
                    >
                      {reg.full_name}
                    </span>
                    <span className="text-zinc-500"> @{reg.ig_username}</span>
                  </td>
                  <td className="py-2.5 pr-3 text-zinc-600">
                    {reg.registration_type === "HOSTING" ? "Hosting" : "Guestlist"}
                  </td>
                  <td className="py-2.5 pr-3 font-semibold">{reg.table_name ?? "—"}</td>
                  <td className="py-2.5 text-right">
                    {reg.checked_in_at ? (
                      <span className="font-bold text-green-700">✓ Check-in</span>
                    ) : (
                      <span className="text-zinc-400">☐</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="text-xs text-zinc-500 mt-6">
            Printed from Delunchlanz Admin · {new Date().toLocaleString("id-ID")}
          </p>
        </div>
      </div>
    </section>
  );
}