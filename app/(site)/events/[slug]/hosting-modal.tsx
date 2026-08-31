"use client";

import { useActionState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, X } from "lucide-react";
import { bookHosting, type HostingResult } from "@/lib/actions/registrations";

const inputClass =
  "w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand transition-colors";

const initialState: HostingResult = {
  ok: false,
  reason: "invalid",
  message: "",
};

export default function HostingModal({
  eventId,
  eventName,
  tables,
  onClose,
}: {
  eventId: string;
  eventName: string;
  tables: { id: string; name: string; availableQuota: number; minSpend: number | null }[];
  onClose: () => void;
}) {
  const [state, formAction, pending] = useActionState(
    async (_prev: HostingResult, fd: FormData) => bookHosting(fd),
    initialState
  );

  useEffect(() => {
    if (state.ok === true) {
      window.open(state.waUrl, "_blank", "noreferrer");
    }
  }, [state]);

  const formatMinSpend = (value: number | null) =>
    value === null
      ? ""
      : new Intl.NumberFormat("id-ID", {
          style: "currency",
          currency: "IDR",
          maximumFractionDigits: 0,
        }).format(value);

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative w-full max-w-md bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Hosting / Book Table</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white" aria-label="Tutup">
            <X className="w-5 h-5" />
          </button>
        </div>

        {state.ok ? (
          <div className="text-center py-6">
            <CheckCircle2 className="w-12 h-12 mx-auto text-green-400 mb-4" />
            <p className="font-semibold text-lg text-green-300">{state.message}</p>
            <p className="text-sm text-gray-400 mt-2">
              Lanjutkan ke WhatsApp untuk mengurus pembayaran DP / minimum spend.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <a
                href={state.waUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-brand text-white font-bold py-3 px-6 rounded-xl hover:bg-brand-light transition-colors flex items-center justify-center"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Chat Admin via WhatsApp
              </a>
              <button
                onClick={onClose}
                className="flex-1 bg-zinc-800 border border-white/10 text-white font-bold py-3 px-6 rounded-xl hover:bg-white/10 transition-colors"
              >
                Selesai
              </button>
            </div>
          </div>
        ) : (
          <form action={formAction} className="space-y-4">
            <input type="hidden" name="event_id" value={eventId} />
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <p className="text-sm text-gray-400">
              Booking meja untuk <span className="text-white font-semibold">{eventName}</span>.
            </p>

            <div>
              <label htmlFor="full_name" className="block text-sm font-medium text-gray-300 mb-1">
                Nama Lengkap
              </label>
              <input
                id="full_name"
                name="full_name"
                required
                minLength={2}
                maxLength={120}
                className={inputClass}
                placeholder="Nama kamu"
              />
            </div>

            <div>
              <label htmlFor="ig_username" className="block text-sm font-medium text-gray-300 mb-1">
                Username Instagram
              </label>
              <input
                id="ig_username"
                name="ig_username"
                required
                minLength={1}
                maxLength={60}
                pattern="[A-Za-z0-9_.@]+"
                title="Hanya huruf, angka, titik, dan underscore"
                className={inputClass}
                placeholder="@username"
              />
            </div>

            <div>
              <label htmlFor="phone_number" className="block text-sm font-medium text-gray-300 mb-1">
                Nomor Telepon / WhatsApp
              </label>
              <input
                id="phone_number"
                name="phone_number"
                type="tel"
                required
                minLength={9}
                maxLength={18}
                pattern="\+?[0-9]{9,18}"
                title="Contoh: 081234567890 atau +6281234567890"
                className={inputClass}
                placeholder="08xxxxxxxxxx"
              />
            </div>

            <div>
              <label htmlFor="table_id" className="block text-sm font-medium text-gray-300 mb-1">
                Pilih Meja
              </label>
              <select id="table_id" name="table_id" required className={inputClass} defaultValue="">
                <option value="" disabled>
                  Pilih kategori meja
                </option>
                {tables.map((table) => {
                  const soldOut = table.availableQuota <= 0;
                  const minSpend = table.minSpend
                    ? ` · Min. ${formatMinSpend(table.minSpend)}`
                    : "";
                  return (
                    <option key={table.id} value={table.id} disabled={soldOut}>
                      {table.name}{minSpend} — {soldOut ? "Sold Out" : `${table.availableQuota} tersisa`}
                    </option>
                  );
                })}
              </select>
            </div>

            {state.message && (
              <p className={`text-sm ${state.reason === "sold_out" ? "text-amber-400" : "text-red-400"}`}>
                {state.message}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full bg-brand text-white font-bold py-3 px-6 rounded-xl hover:bg-brand-light transition-colors disabled:opacity-50"
            >
              {pending ? "Memproses..." : "Book Meja"}
            </button>

            <p className="text-xs text-gray-500 text-center">
              Setelah booking, kamu akan diarahkan ke WhatsApp untuk pembayaran DP / minimum spend.
            </p>
          </form>
        )}
      </motion.div>
    </div>
  );
}