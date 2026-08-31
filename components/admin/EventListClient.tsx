"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Download, Edit3, MapPin, Plus, Settings2, Trash2 } from "lucide-react";
import type { EventRow } from "@/lib/types";
import { deleteEvent, toggleEventActive } from "@/lib/actions/admin/events";
import EventForm from "./EventForm";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function EventListClient({ events }: { events: EventRow[] }) {
  const router = useRouter();
  const [creating, setCreating] = useState(false);

  async function handleToggle(event: EventRow) {
    await toggleEventActive(event.id, !event.is_active);
    router.refresh();
  }

  async function handleDelete(event: EventRow) {
    if (!window.confirm(`Hapus event "${event.name}"? Data meja & registrasi ikut terhapus.`)) return;
    await deleteEvent(event.id);
    router.refresh();
  }

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Manajemen Event & Venue</h1>
          <p className="text-gray-400 text-sm mt-1">
            Buat event, atur poster, dan definisikan inventaris meja dari form pembuatan.
          </p>
        </div>
        <button
          onClick={() => setCreating((v) => !v)}
          className="flex items-center gap-2 bg-brand text-white font-semibold px-4 py-2.5 rounded-xl hover:bg-brand-light transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          {creating ? "Tutup Form" : "Tambah Event"}
        </button>
      </div>

      {creating && (
        <div className="mb-6">
          <EventForm onDone={() => { setCreating(false); router.refresh(); }} onCancel={() => setCreating(false)} />
        </div>
      )}

      {events.length === 0 ? (
        <p className="text-gray-500 border border-white/10 rounded-2xl p-12 text-center">
          Belum ada event. Klik <span className="text-brand font-semibold">Tambah Event</span> untuk membuat event pertama kamu.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {events.map((event) => (
            <div key={event.id} className="bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden flex flex-col">
              <Link href={`/events/${event.slug}`} target="_blank" className="relative block aspect-video w-full bg-zinc-800">
                {event.poster_url ? (
                  <Image
                    src={event.poster_url}
                    alt={event.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-600 font-semibold">
                    No Poster
                  </div>
                )}
                <span
                  className={`absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full ${
                    event.is_active ? "bg-green-500/90 text-white" : "bg-zinc-600 text-white"
                  }`}
                >
                  {event.is_active ? "Active" : "Hidden"}
                </span>
              </Link>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-bold text-lg mb-2 line-clamp-1">{event.name}</h3>
                <div className="flex items-center text-gray-400 text-sm mb-1">
                  <Calendar className="w-4 h-4 mr-2 text-brand" />
                  {formatDate(event.event_date)}
                </div>
                <div className="flex items-center text-gray-400 text-sm mb-4">
                  <MapPin className="w-4 h-4 mr-2 text-brand" />
                  {event.venue}
                </div>

                <div className="mt-auto space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`/api/admin/export?event_id=${event.id}&type=GUESTLIST`}
                      className="flex items-center gap-1.5 text-xs bg-zinc-800 border border-white/10 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export Guestlist
                    </a>
                    <a
                      href={`/api/admin/export?event_id=${event.id}&type=HOSTING`}
                      className="flex items-center gap-1.5 text-xs bg-zinc-800 border border-white/10 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export Hosting
                    </a>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/admin/events/${event.id}`}
                      className="flex items-center gap-1.5 text-sm bg-brand text-white px-3 py-2 rounded-lg hover:bg-brand-light transition-colors"
                    >
                      <Settings2 className="w-4 h-4" />
                      Kelola
                    </Link>
                    <button
                      onClick={() => handleToggle(event)}
                      className="flex items-center gap-1.5 text-sm bg-zinc-800 border border-white/10 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <Edit3 className="w-4 h-4" />
                      {event.is_active ? "Sembunyikan" : "Tampilkan"}
                    </button>
                    <button
                      onClick={() => handleDelete(event)}
                      className="flex items-center gap-1.5 text-sm bg-red-500/10 border border-red-500/30 text-red-400 px-3 py-2 rounded-lg hover:bg-red-500/20 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}