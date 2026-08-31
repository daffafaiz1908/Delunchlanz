"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Armchair, Pencil, Plus, Trash2 } from "lucide-react";
import type { EventTable } from "@/lib/types";
import { createTable, deleteTable, updateTable } from "@/lib/actions/admin/tables";
import { formatIDR } from "./RegistrationsTable";

const inputClass =
  "w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand transition-colors";

type Result = { ok: boolean; message: string };

function TableForm({
  initial,
  submitLabel,
  action,
  onDone,
  onMessage,
}: {
  initial?: { name: string; quota: number; minSpend: number | null };
  submitLabel: string;
  action: (fd: FormData) => Promise<Result>;
  onDone: () => void;
  onMessage: (msg: Result) => void;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const res = await action(new FormData(e.currentTarget));
    setPending(false);
    onMessage(res);
    if (res.ok) {
      router.refresh();
      onDone();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        name="table_name"
        required
        placeholder="Nama meja (mis. VIP Table)"
        defaultValue={initial?.name}
        className={inputClass}
      />
      <div className="grid grid-cols-2 gap-2">
        <input
          name="total_quota"
          type="number"
          min="1"
          required
          placeholder="Kapasitas"
          defaultValue={initial?.quota}
          className={inputClass}
        />
        <input
          name="min_spend"
          type="number"
          min="0"
          placeholder="Min. spend (Rp)"
          defaultValue={initial?.minSpend ?? ""}
          className={inputClass}
        />
      </div>
      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={pending}
          className="bg-brand text-white text-sm font-bold px-3 py-2 rounded-lg hover:bg-brand-light transition-colors disabled:opacity-50"
        >
          {pending ? "Menyimpan..." : submitLabel}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="bg-zinc-800 text-gray-300 text-sm font-semibold px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
        >
          Batal
        </button>
      </div>
    </form>
  );
}

export default function TablesManager({ eventId, tables }: { eventId: string; tables: EventTable[] }) {
  const router = useRouter();
  const [message, setMessage] = useState<Result | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  async function deleteTableAction(table: EventTable) {
    if (!window.confirm(`Hapus meja "${table.table_name}"?`)) return;
    const res = await deleteTable(table.id);
    setMessage(res);
    router.refresh();
    setTimeout(() => setMessage(null), 3000);
  }

  return (
    <div className="space-y-5">
      {message && (
        <p className={`text-sm ${message.ok ? "text-green-400" : "text-red-400"}`}>
          {message.message}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setAdding((v) => !v)}
          className={`flex items-center gap-1.5 text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors ${
            adding
              ? "bg-zinc-800 border border-white/10 text-gray-300"
              : "bg-brand text-white hover:bg-brand-light"
          }`}
        >
          <Plus className="w-4 h-4" />
          {adding ? "Tutup" : "Tambah Meja"}
        </button>
      </div>

      {adding && (
        <div className="max-w-xs bg-zinc-900 border border-white/10 rounded-2xl p-4">
          <TableForm
            submitLabel="Tambah Meja"
            onDone={() => setAdding(false)}
            onMessage={setMessage}
            action={(fd) => {
              fd.set("event_id", eventId);
              return createTable(fd);
            }}
          />
        </div>
      )}

      {tables.length === 0 && !adding ? (
        <p className="text-gray-500 text-sm">
          Belum ada kategori meja untuk event ini. Tambahkan untuk membuka form Hosting di halaman publik.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tables.map((table) => {
            const fillPct =
              table.total_quota > 0
                ? Math.min(
                    100,
                    Math.round(((table.total_quota - table.available_quota) / table.total_quota) * 100)
                  )
                : 0;
            const soldOut = table.available_quota <= 0;
            return (
              <div
                key={table.id}
                className={`border rounded-2xl p-4 ${
                  soldOut ? "border-red-500/40 bg-red-500/5" : "border-white/10 bg-zinc-900"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="font-bold">{table.table_name}</p>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setEditingId((cur) => (cur === table.id ? null : table.id))}
                      className="p-1.5 rounded-lg bg-zinc-800 text-gray-300 hover:bg-white/10 transition-colors"
                      aria-label="Edit meja"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteTableAction(table)}
                      className="p-1.5 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25 transition-colors"
                      aria-label="Hapus meja"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
                  <Armchair className="w-4 h-4 text-brand" />
                  {table.available_quota} / {table.total_quota} tersisa
                </div>
                {table.min_spend !== null && table.min_spend !== undefined && (
                  <p className="text-xs text-gray-500 mb-1">Min. {formatIDR(table.min_spend)}</p>
                )}
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mt-2">
                  <div
                    className={`h-full rounded-full ${fillPct >= 100 ? "bg-red-500" : "bg-brand"}`}
                    style={{ width: `${fillPct}%` }}
                  />
                </div>
                <p className="text-[11px] text-gray-600 mt-1">{fillPct}% terisi</p>

                {editingId === table.id && (
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <TableForm
                      submitLabel="Simpan"
                      initial={{
                        name: table.table_name,
                        quota: table.total_quota,
                        minSpend: table.min_spend,
                      }}
                      onDone={() => setEditingId(null)}
                      onMessage={setMessage}
                      action={(fd) => updateTable(table.id, fd)}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}