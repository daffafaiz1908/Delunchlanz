"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Armchair,
  Calendar,
  Download,
  ExternalLink,
  Info,
  MapPin,
  Printer,
  Users,
} from "lucide-react";
import type { EventRow, EventTable, RegistrationJoined } from "@/lib/types";
import EventForm from "./EventForm";
import TablesManager from "./TablesManager";
import RegistrationsTable from "./RegistrationsTable";

type Tab = "info" | "tables" | "registrations";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function EventDetailClient({
  event,
  tables,
  registrations,
}: {
  event: EventRow;
  tables: EventTable[];
  registrations: RegistrationJoined[];
}) {
  const [tab, setTab] = useState<Tab>("info");
  const [editing, setEditing] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<EventRow>(event);

  const hosting = registrations.filter((r) => r.registration_type === "HOSTING").length;
  const guestlist = registrations.filter((r) => r.registration_type === "GUESTLIST").length;
  const checkedIn = registrations.filter((r) => r.checked_in_at).length;

  const tabs: { id: Tab; label: string; count: number | null }[] = [
    { id: "info", label: "Info", count: null },
    { id: "tables", label: "Meja & Kuota", count: tables.length || null },
    { id: "registrations", label: "Pendaftar", count: registrations.length },
  ];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-gray-500 text-sm">
            <Link href="/admin/events" className="hover:text-brand">
              Events & Venue
            </Link>{" "}
            / {currentEvent.name}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight mt-1">{currentEvent.name}</h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-gray-400 text-sm mt-2">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-brand" />
              {formatDate(currentEvent.event_date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand" />
              {currentEvent.venue}
            </span>
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                currentEvent.is_active ? "bg-green-500/20 text-green-300" : "bg-zinc-700 text-gray-300"
              }`}
            >
              {currentEvent.is_active ? "Active" : "Hidden"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={`/events/${event.slug}`}
            target="_blank"
            className="flex items-center gap-1.5 text-sm bg-zinc-800 border border-white/10 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            View Event
          </Link>
          <a
            href={`/api/admin/export?event_id=${event.id}&type=GUESTLIST`}
            className="flex items-center gap-1.5 text-sm bg-zinc-800 border border-white/10 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <Download className="w-4 h-4" />
            Guestlist CSV
          </a>
          <a
            href={`/api/admin/export?event_id=${event.id}&type=HOSTING`}
            className="flex items-center gap-1.5 text-sm bg-zinc-800 border border-white/10 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <Download className="w-4 h-4" />
            Hosting CSV
          </a>
          <Link
            href={`/admin/events/${event.id}/doorcheck`}
            target="_blank"
            className="flex items-center gap-1.5 text-sm bg-brand text-white px-3 py-2 rounded-lg hover:bg-brand-light transition-colors"
          >
            <Printer className="w-4 h-4" />
            Cetak Door-Check
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-zinc-900 border border-white/10 rounded-2xl p-4">
          <p className="text-2xl font-extrabold">{guestlist}</p>
          <p className="text-sm text-gray-400">Guestlist</p>
        </div>
        <div className="bg-zinc-900 border border-white/10 rounded-2xl p-4">
          <p className="text-2xl font-extrabold">{hosting}</p>
          <p className="text-sm text-gray-400">Hosting</p>
        </div>
        <div className="bg-zinc-900 border border-white/10 rounded-2xl p-4">
          <p className="text-2xl font-extrabold">{tables.length}</p>
          <p className="text-sm text-gray-400">Kategori Meja</p>
        </div>
        <div className="bg-zinc-900 border border-white/10 rounded-2xl p-4">
          <p className="text-2xl font-extrabold text-green-400">{checkedIn}</p>
          <p className="text-sm text-gray-400">Sudah Check-in</p>
        </div>
      </div>

      <div className="flex items-center gap-2 border-b border-white/10 overflow-x-auto pb-0">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
              tab === t.id
                ? "border-brand text-white"
                : "border-transparent text-gray-500 hover:text-white"
            }`}
          >
            {t.id === "info" && <Info className="w-4 h-4" />}
            {t.id === "tables" && <Armchair className="w-4 h-4" />}
            {t.id === "registrations" && <Users className="w-4 h-4" />}
            {t.label}
            {t.count !== null && (
              <span className="text-xs bg-white/10 rounded-full px-2 py-0.5">{t.count}</span>
            )}
          </button>
        ))}
      </div>

      {tab === "info" && (
        <div>
          {!editing ? (
            <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 max-w-xl space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xl font-bold">Info Event</p>
                <button
                  onClick={() => setEditing(true)}
                  className="text-sm bg-zinc-800 text-gray-300 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  Edit Info
                </button>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-gray-500">Nama</dt>
                  <dd className="font-semibold mt-0.5">{currentEvent.name}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Slug</dt>
                  <dd className="font-semibold mt-0.5">/{currentEvent.slug}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Venue</dt>
                  <dd className="font-semibold mt-0.5">{currentEvent.venue}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Tanggal Event</dt>
                  <dd className="font-semibold mt-0.5">{formatDate(currentEvent.event_date)}</dd>
                </div>
              </dl>
            </div>
          ) : (
            <EventForm
              event={currentEvent}
              onDone={(updated) => {
                if (updated) setCurrentEvent(updated);
                setEditing(false);
              }}
              onCancel={() => setEditing(false)}
            />
          )}
        </div>
      )}

      {tab === "tables" && <TablesManager eventId={event.id} tables={tables} />}

      {tab === "registrations" && <RegistrationsTable registrations={registrations} />}
    </section>
  );
}