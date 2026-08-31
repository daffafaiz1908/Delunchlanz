"use client";

import { useRef, useState, useActionState, useEffect } from "react";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/dark.css";
import Image from "next/image";
import { Plus, Trash2 } from "lucide-react";
import { createEvent, updateEvent } from "@/lib/actions/admin/events";
import type { AdminResult } from "@/lib/actions/admin/events";
import type { EventRow } from "@/lib/types";

const inputClass =
  "w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand transition-colors";

const initialState: AdminResult = { ok: false, message: "" };

type PlannerRow = { name: string; quota: string; minSpend: string };

function toDatetimeLocal(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export default function EventForm({
  event,
  onDone,
  onCancel,
}: {
  event?: EventRow;
  onDone: (updated?: EventRow) => void;
  onCancel: () => void;
}) {
  const eventId = event?.id;
  const creating = !event;
  const [state, formAction, pending] = useActionState(
    async (_prev: AdminResult, fd: FormData) =>
      eventId ? updateEvent(eventId, fd) : createEvent(fd),
    initialState
  );
  const prevOk = useRef(false);
  const [planner, setPlanner] = useState<PlannerRow[]>([]);
  const [eventDate, setEventDate] = useState<Date | null>(
    event ? new Date(event.event_date) : null
  );

  useEffect(() => {
    if (state.ok && !prevOk.current) {
      prevOk.current = true;
      if (event) {
        const data = new FormData(
          document.getElementById("event-form") as HTMLFormElement
        );
        onDone({
          ...event,
          name: data.get("name") as string,
          venue: data.get("venue") as string,
          event_date: data.get("event_date") as string,
          is_active: data.get("is_active") === "on",
        });
      } else {
        onDone();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.ok]);

  function addPlannerRow() {
    if (planner.length >= 12) return;
    setPlanner((rows) => [...rows, { name: "", quota: "", minSpend: "" }]);
  }

  function updatePlannerRow(index: number, patch: Partial<PlannerRow>) {
    setPlanner((rows) => rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  }

  function removePlannerRow(index: number) {
    setPlanner((rows) => rows.filter((_, i) => i !== index));
  }

  const plannerValid = planner.every(
    (row) => row.name.trim().length > 0 && Number(row.quota) > 0
  );

  return (
    <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6">
      <h3 className="text-xl font-bold mb-5">
        {event ? "Edit Event" : "Buat Event Baru"}
      </h3>

      <form id="event-form" action={formAction} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
              Nama Event
            </label>
            <input
              id="name"
              name="name"
              required
              defaultValue={event?.name}
              className={inputClass}
              placeholder="Contoh: Midnight Marquee"
            />
          </div>
          <div>
            <label htmlFor="venue" className="block text-sm font-medium text-gray-300 mb-1">
              Venue
            </label>
            <input
              id="venue"
              name="venue"
              required
              defaultValue={event?.venue}
              className={inputClass}
              placeholder="Nama venue / lokasi"
            />
          </div>
        </div>

        <div>
          <label htmlFor="event_date" className="block text-sm font-medium text-gray-300 mb-1">
            Tanggal & Jam Event (24 Jam)
          </label>
          <Flatpickr
            data-enable-time
            value={eventDate || ""}
            onChange={([date]) => setEventDate(date)}
            options={{
              enableTime: true,
              time_24hr: true,
              dateFormat: "Y-m-d H:i",
            }}
            className={inputClass}
            placeholder="Pilih tanggal & jam"
          />
          <input
            type="hidden"
            name="event_date"
            value={eventDate ? eventDate.toISOString() : ""}
          />
        </div>

        <div>
          <label htmlFor="poster" className="block text-sm font-medium text-gray-300 mb-1">
            Poster
          </label>
          {event?.poster_url && (
            <div className="relative w-32 h-40 rounded-lg overflow-hidden mb-3">
              <Image
                src={event.poster_url}
                alt="Poster saat ini"
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>
          )}
          <input
            id="poster"
            name="poster"
            type="file"
            accept="image/*"
            className="w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-brand file:text-white hover:file:bg-brand-light"
          />
          <p className="text-xs text-gray-500 mt-1">
            {event ? "Kosongkan jika tidak ingin mengganti poster." : "Unggah poster event (opsional)."}
          </p>
        </div>

        <label className="flex items-center gap-3 text-sm text-gray-300">
          <input
            type="checkbox"
            name="is_active"
            defaultChecked={event ? event.is_active : true}
            className="w-4 h-4 accent-brand"
          />
          Event aktif (ditampilkan di website)
        </label>

        {creating && (
          <div className="border border-white/10 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold">Rencana Meja</p>
                <p className="text-xs text-gray-500">
                  Opsional. Daftar kategori meja & kuota yang akan di-book oleh tamu.
                </p>
              </div>
              <button
                type="button"
                onClick={addPlannerRow}
                disabled={planner.length >= 12}
                className="flex items-center gap-1.5 text-sm bg-brand text-white px-3 py-2 rounded-lg hover:bg-brand-light transition-colors disabled:opacity-40"
              >
                <Plus className="w-4 h-4" />
                Tambah
              </button>
            </div>

            {planner.length === 0 ? (
              <p className="text-gray-600 text-sm text-center py-4">
                Belum ada rencana meja. Klik Tambah untuk menambahkan kategori (contoh: VIP Table).
              </p>
            ) : (
              <div className="space-y-2">
                {planner.map((row, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-[1fr_auto_auto_auto] gap-2 items-end"
                  >
                    <input
                      name={`planner_name_${index}`}
                      value={row.name}
                      onChange={(e) => updatePlannerRow(index, { name: e.target.value })}
                      placeholder={`Kategori (mis. Table ${index + 1})`}
                      className={inputClass}
                    />
                    <div>
                      <input
                        name={`planner_quota_${index}`}
                        type="number"
                        min="1"
                        value={row.quota}
                        onChange={(e) => updatePlannerRow(index, { quota: e.target.value })}
                        placeholder="Kapasitas"
                        className={`${inputClass} w-32`}
                      />
                    </div>
                    <div>
                      <input
                        name={`planner_minspend_${index}`}
                        type="number"
                        min="0"
                        value={row.minSpend}
                        onChange={(e) => updatePlannerRow(index, { minSpend: e.target.value })}
                        placeholder="Min. spend (Rp)"
                        className={`${inputClass} w-36`}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removePlannerRow(index)}
                      className="bg-red-500/10 border border-red-500/30 text-red-400 p-2.5 rounded-lg hover:bg-red-500/20 transition-colors"
                      aria-label="Hapus baris"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <input
              type="hidden"
              name="tables_json"
              value={JSON.stringify(
                planner.filter(
                  (row) => row.name.trim().length > 0 && Number(row.quota) > 0
                )
              )}
            />
            {planner.length > 0 && !plannerValid && (
              <p className="text-amber-400 text-xs">
                Lengkapi nama & kapasitas meja yang ditambahkan (kosongkan baris yang tidak dipakai).
              </p>
            )}
          </div>
        )}

        {state.message && (
          <p className={`text-sm ${state.ok ? "text-green-400" : "text-red-400"}`}>
            {state.message}
          </p>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={pending}
            className="flex-1 bg-brand text-white font-bold py-3 px-6 rounded-xl hover:bg-brand-light transition-colors disabled:opacity-50"
          >
            {pending ? "Menyimpan..." : event ? "Simpan Perubahan" : "Buat Event"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-zinc-800 border border-white/10 text-white font-bold py-3 px-6 rounded-xl hover:bg-white/10 transition-colors"
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
}