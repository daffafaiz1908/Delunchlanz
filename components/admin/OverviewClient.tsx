"use client";

import Link from "next/link";
import { Armchair, CalendarDays, CheckCircle2, Clock, Table2, Ticket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { EventRow, EventTable, RegistrationJoined } from "@/lib/types";

const STATUS_BADGE: Record<RegistrationJoined["status"], string> = {
  PENDING: "bg-amber-500/20 text-amber-300",
  CONFIRMED: "bg-green-500/20 text-green-300",
  CANCELLED: "bg-red-500/20 text-red-400",
};

const STATUS_LABEL: Record<RegistrationJoined["status"], string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  CANCELLED: "Cancelled",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StatCard({
  icon: Icon,
  label,
  value,
  accent = "text-white",
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  accent?: string;
}) {
  return (
    <div className="bg-zinc-900 border border-white/10 rounded-2xl p-5 flex items-center gap-4">
      <div className="w-11 h-11 bg-black/40 rounded-xl flex items-center justify-center shrink-0">
        <Icon className={`w-5 h-5 ${accent}`} />
      </div>
      <div>
        <p className="text-2xl font-extrabold leading-none">{value}</p>
        <p className="text-gray-400 text-sm mt-1">{label}</p>
      </div>
    </div>
  );
}

export default function OverviewClient({
  events,
  tables,
  registrations,
}: {
  events: EventRow[];
  tables: EventTable[];
  registrations: RegistrationJoined[];
}) {
  const stats = {
    activeEvents: events.filter((e) => e.is_active).length,
    guestlist: registrations.filter((r) => r.registration_type === "GUESTLIST").length,
    hosting: registrations.filter((r) => r.registration_type === "HOSTING").length,
    pending: registrations.filter((r) => r.status === "PENDING").length,
    soldOutTables: tables.filter((t) => t.available_quota <= 0).length,
  };

  const recent = registrations.slice(0, 6);
  const upcoming = [...events]
    .filter((e) => e.is_active)
    .sort((a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime())
    .slice(0, 4);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Dashboard</h1>
        <p className="text-gray-400 mt-1">Ringkasan operasional Delunchlanz Ent.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard icon={CalendarDays} label="Event Aktif" value={stats.activeEvents} accent="text-brand" />
        <StatCard icon={Ticket} label="Guestlist" value={stats.guestlist} accent="text-amber-400" />
        <StatCard icon={Armchair} label="Hosting" value={stats.hosting} accent="text-cyan-400" />
        <StatCard icon={Clock} label="Menunggu Konfirmasi" value={stats.pending} accent="text-orange-400" />
        <StatCard icon={Table2} label="Meja Sold Out" value={stats.soldOutTables} accent="text-red-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming events */}
        <section className="bg-zinc-900 border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg">Event Mendatang</h2>
            <Link href="/admin/events" className="text-sm text-brand hover:text-brand-light">
              Kelola →
            </Link>
          </div>
          {upcoming.length === 0 ? (
            <p className="text-gray-500 text-sm">Belum ada event yang akan datang.</p>
          ) : (
            <ul className="space-y-3">
              {upcoming.map((event) => (
                <li key={event.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{event.name}</p>
                    <p className="text-xs text-gray-500">
                      {formatDate(event.event_date)} · {event.venue}
                    </p>
                  </div>
                  <Link
                    href={`/admin/events/${event.id}`}
                    className="text-xs text-brand hover:text-brand-light font-semibold"
                  >
                    Detail
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent registrations */}
        <section className="bg-zinc-900 border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg">Pendaftar Terbaru</h2>
            <Link href="/admin/registrations" className="text-sm text-brand hover:text-brand-light">
              Lihat semua →
            </Link>
          </div>
          {recent.length === 0 ? (
            <p className="text-gray-500 text-sm">Belum ada pendaftar.</p>
          ) : (
            <ul className="space-y-3">
              {recent.map((r) => (
                <li key={r.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{r.full_name}</p>
                    <p className="text-xs text-gray-500">
                      {r.event_name ?? "Event"} ·{" "}
                      {r.registration_type === "HOSTING" ? "Hosting" : "Guestlist"}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                      STATUS_BADGE[r.status]
                    }`}
                  >
                    {r.status === "CONFIRMED" && <CheckCircle2 className="w-3 h-3" />}
                    {STATUS_LABEL[r.status]}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <p className="text-xs text-gray-600">
        {registrations.length} total pendaftar (200 terbaru dimuat)
      </p>
    </div>
  );
}