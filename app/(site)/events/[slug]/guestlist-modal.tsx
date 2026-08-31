"use client";

import { useActionState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { submitGuestlist, type ActionResult } from "@/lib/actions/registrations";

const inputClass =
  "w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand transition-colors";

const initialState: ActionResult = { ok: false, message: "" };

export default function GuestlistModal({
  eventId,
  onClose,
}: {
  eventId: string;
  onClose: () => void;
}) {
  const [state, formAction, pending] = useActionState(
    async (_prev: ActionResult, fd: FormData) => submitGuestlist(fd),
    initialState
  );

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative w-full max-w-md bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Guestlist</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white" aria-label="Tutup">
            <X className="w-5 h-5" />
          </button>
        </div>

        {state.ok ? (
          <div className="text-center py-6">
            <CheckCircle2 className="w-12 h-12 mx-auto text-green-400 mb-4" />
            <p className="font-semibold text-lg text-green-300">{state.message}</p>
            <button
              onClick={onClose}
              className="mt-6 bg-brand text-white font-bold py-3 px-6 rounded-xl hover:bg-brand-light transition-colors"
            >
              Tutup
            </button>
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

            {state.message && (
              <p className="text-red-400 text-sm">{state.message}</p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full bg-brand text-white font-bold py-3 px-6 rounded-xl hover:bg-brand-light transition-colors disabled:opacity-50"
            >
              {pending ? "Mengirim..." : "Daftar Guestlist"}
            </button>

            <p className="text-xs text-gray-500 text-center">
              Pendaftaran guestlist gratis dengan syarat khusus, tanpa jaminan tempat duduk.
            </p>
          </form>
        )}
      </motion.div>
    </div>
  );
}