"use client";

import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import type { EventRow, RegistrationJoined } from "@/lib/types";
import RegistrationsTable from "./RegistrationsTable";

export default function RegistrationsClient({
  events,
  registrations,
}: {
  events: EventRow[];
  registrations: RegistrationJoined[];
}) {
  const [query, setQuery] = useState("");
  const [eventId, setEventId] = useState<string>("all");
  const [type, setType] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return registrations.filter((r) => {
      if (eventId !== "all" && r.event_id !== eventId) return false;
      if (type !== "all" && r.registration_type !== type) return false;
      if (status !== "all" && r.status !== status) return false;
      if (q && !`${r.full_name} ${r.ig_username} ${r.phone_number}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [registrations, query, eventId, type, status]);

  const hosting = registrations.filter((r) => r.registration_type === "HOSTING").length;
  const confirmed = registrations.filter((r) => r.status === "CONFIRMED").length;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Data Pelanggan</h1>
          <p className="text-gray-400 text-sm mt-1">
            {registrations.length} total pendaftar · {hosting} hosting · {confirmed} confirmed. Filter, kelola status, dan export per event.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 border border-white/10 rounded-2xl p-4 space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama, Instagram, atau nomor HP..."
            className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <select
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand transition-colors"
          >
            <option value="all">Semua Event</option>
            {events.map((e) => (
              <option key={e.id} value={e.id}>
                {e.name}
              </option>
            ))}
          </select>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand transition-colors"
          >
            <option value="all">Semua Tipe</option>
            <option value="GUESTLIST">Guestlist</option>
            <option value="HOSTING">Hosting</option>
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand transition-colors"
          >
            <option value="all">Semua Status</option>
            <option value="PENDING">Pending</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-400">
            Menampilkan <span className="text-white font-semibold">{filtered.length}</span> dari{" "}
            {registrations.length}
          </p>
          <a
            href="/api/admin/export"
            className="flex items-center gap-1.5 text-sm bg-brand text-white px-3 py-2 rounded-lg hover:bg-brand-light transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Semua (CSV)
          </a>
        </div>
      </div>

      <RegistrationsTable registrations={filtered} />
    </section>
  );
}