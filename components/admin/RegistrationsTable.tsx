"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, CheckCheck, ChevronUp, Mail, Pencil, Trash2, X } from "lucide-react";
import type { RegistrationJoined, RegistrationStatus } from "@/lib/types";
import { toWaNumber } from "@/lib/constants";
import {
  deleteRegistration,
  toggleCheckIn,
  updateRegistration,
} from "@/lib/actions/admin/registrations";

const STATUS_BADGE: Record<RegistrationStatus, string> = {
  PENDING: "bg-amber-500/20 text-amber-300",
  CONFIRMED: "bg-green-500/20 text-green-300",
  CANCELLED: "bg-red-500/20 text-red-400",
};

const STATUS_LABEL: Record<RegistrationStatus, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  CANCELLED: "Cancelled",
};

export const formatIDR = (value: number | null) =>
  value === null || value === undefined
    ? ""
    : new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(value);

const inputClass =
  "w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand transition-colors";

const cellClass = "px-4 py-3 text-sm";

function FormatDateTime({ iso }: { iso: string | null }) {
  if (!iso) return <span className="text-gray-600">—</span>;
  return (
    <span>
      {new Date(iso).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
    </span>
  );
}

export default function RegistrationsTable({
  registrations,
}: {
  registrations: RegistrationJoined[];
}) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; message: string } | null>(null);

  const editing = registrations.find((r) => r.id === editingId);

  async function run(action: () => Promise<{ ok: boolean; message: string }>) {
    const res = await action();
    setMessage(res);
    router.refresh();
    if (res.ok) setEditingId(null);
    setTimeout(() => setMessage(null), 2500);
  }

  if (registrations.length === 0) {
    return (
      <p className="text-gray-500 text-center py-8">
        Belum ada pendaftar yang cocok dengan filter ini.
      </p>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900 overflow-hidden">
      {message && (
        <div
          className={`px-4 py-2.5 text-sm ${
            message.ok ? "bg-green-500/15 text-green-300" : "bg-red-500/15 text-red-400"
          }`}
        >
          {message.message}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[900px]">
          <thead>
            <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-gray-500">
              <th className={`${cellClass} font-semibold`}>No</th>
              <th className={`${cellClass} font-semibold`}>Nama</th>
              <th className={`${cellClass} font-semibold`}>Tipe</th>
              <th className={`${cellClass} font-semibold`}>Meja</th>
              <th className={`${cellClass} font-semibold`}>Status</th>
              <th className={`${cellClass} font-semibold`}>DP</th>
              <th className={`${cellClass} font-semibold`}>Check-in</th>
              <th className={`${cellClass} font-semibold text-right`}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((reg, index) => (
              <FragmentRow
                key={reg.id}
                reg={reg}
                index={index + 1}
                isEditing={editing?.id === reg.id}
                onEditToggle={() =>
                  setEditingId((cur) => (cur === reg.id ? null : reg.id))
                }
                onDelete={() => {
                  if (!window.confirm(`Hapus pendaftaran ${reg.full_name}?`)) return;
                  run(() => deleteRegistration(reg.id));
                }}
                onCheckIn={() => run(() => toggleCheckIn(reg.id))}
                onCancelEdit={() => setEditingId(null)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FragmentRow({
  reg,
  index,
  isEditing,
  onEditToggle,
  onDelete,
  onCheckIn,
  onCancelEdit,
}: {
  reg: RegistrationJoined;
  index: number;
  isEditing: boolean;
  onEditToggle: () => void;
  onDelete: () => void;
  onCheckIn: () => void;
  onCancelEdit: () => void;
}) {
  const checkedIn = Boolean(reg.checked_in_at);

  return (
    <>
      <tr className="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
        <td className={`${cellClass} text-gray-500`}>{index}</td>
        <td className={`${cellClass}`}>
          <p className="font-semibold">{reg.full_name}</p>
          <p className="text-xs text-gray-500">@{reg.ig_username}</p>
        </td>
        <td className={`${cellClass}`}>
          <span
            className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full ${
              reg.registration_type === "HOSTING"
                ? "bg-cyan-500/20 text-cyan-300"
                : "bg-amber-500/20 text-amber-300"
            }`}
          >
            {reg.registration_type === "HOSTING" ? "Hosting" : "Guestlist"}
          </span>
        </td>
        <td className={`${cellClass} text-gray-400`}>
          {reg.table_name ?? "—"}
        </td>
        <td className={`${cellClass}`}>
          <span
            className={`inline-flex items-center text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_BADGE[reg.status]}`}
          >
            {reg.status === "CONFIRMED" && <CheckCircle2 className="w-3 h-3 mr-1" />}
            {reg.status === "CANCELLED" && <X className="w-3 h-3 mr-1" />}
            {STATUS_LABEL[reg.status]}
          </span>
        </td>
        <td className={`${cellClass} text-gray-300`}>
          {reg.status === "PENDING" || reg.status === "CANCELLED" ? (
            <span className="text-gray-600">—</span>
          ) : (
            formatIDR(reg.dp_amount)
          )}
        </td>
        <td className={`${cellClass}`}>
          <span
            className={`inline-flex items-center text-xs font-semibold pb-0.5 ${
              checkedIn ? "text-green-400" : "text-gray-600"
            }`}
          >
            {checkedIn && <CheckCheck className="w-3.5 h-3.5 mr-1" />}
            {checkedIn ? <FormatDateTime iso={reg.checked_in_at} /> : "Belum"},
          </span>
        </td>
        <td className={`${cellClass} text-right whitespace-nowrap`}>
          <div className="inline-flex items-center gap-1.5">
            <a
              href={`https://wa.me/${toWaNumber(reg.phone_number)}`}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-green-500/15 text-green-400 hover:bg-green-500/25 transition-colors"
              title="Chat WhatsApp"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={onCheckIn}
              disabled={reg.status === "CANCELLED"}
              className={`p-2 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${
                checkedIn
                  ? "bg-red-500/15 text-red-400 hover:bg-red-500/25"
                  : "bg-zinc-800 text-gray-300 hover:bg-white/10"
              }`}
              title={checkedIn ? "Batalkan check-in" : "Check-in"}
            >
              <CheckCheck className="w-4 h-4" />
            </button>
            <button
              onClick={onEditToggle}
              className="p-2 rounded-lg bg-zinc-800 text-gray-300 hover:bg-white/10 transition-colors"
              title="Edit"
            >
              {isEditing ? <ChevronUp className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
            </button>
            <button
              onClick={onDelete}
              className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25 transition-colors"
              title="Hapus"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </td>
      </tr>

      {isEditing && (
        <tr className="border-b border-white/10 bg-black/30">
          <td colSpan={8} className="px-4 py-4">
            <EditForm reg={reg} onDone={onCancelEdit} />
          </td>
        </tr>
      )}
    </>
  );
}

function EditForm({
  reg,
  onDone,
}: {
  reg: RegistrationJoined;
  onDone: () => void;
}) {
  const [pending, setPending] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setErr(null);
    const res = await updateRegistration(reg.id, new FormData(e.currentTarget));
    setPending(false);
    if (res.ok) {
      router.refresh();
      onDone();
    } else {
      setErr(res.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-6 gap-3 items-end">
      <div className="md:col-span-1">
        <label className="block text-[11px] text-gray-500 mb-1">Nama</label>
        <input name="full_name" required defaultValue={reg.full_name} className={inputClass} />
      </div>
      <div className="md:col-span-1">
        <label className="block text-[11px] text-gray-500 mb-1">Instagram</label>
        <input name="ig_username" required defaultValue={reg.ig_username} className={inputClass} />
      </div>
      <div className="md:col-span-1">
        <label className="block text-[11px] text-gray-500 mb-1">No. HP</label>
        <input name="phone_number" required defaultValue={reg.phone_number} className={inputClass} />
      </div>
      <div className="md:col-span-1">
        <label className="block text-[11px] text-gray-500 mb-1">Status</label>
        <select
          name="status"
          defaultValue={reg.status}
          className={`${inputClass} accent-brand`}
        >
          {(["PENDING", "CONFIRMED", "CANCELLED"] as const).map((s) => (
            <option key={s} value={s}>
              {STATUS_LABEL[s]}
            </option>
          ))}
        </select>
      </div>
      <div className="md:col-span-1">
        <label className="block text-[11px] text-gray-500 mb-1">DP / Min. Spend (Rp)</label>
        <input
          name="dp_amount"
          type="number"
          min="0"
          defaultValue={reg.dp_amount ?? ""}
          className={inputClass}
        />
      </div>
      <div className="md:col-span-1">
        <label className="block text-[11px] text-gray-500 mb-1">Catatan</label>
        <input name="notes" defaultValue={reg.notes ?? ""} className={inputClass} placeholder="Opsional" />
      </div>
      <div className="flex items-center gap-2 md:col-span-6">
        <button
          type="submit"
          disabled={pending}
          className="bg-brand text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-brand-light transition-colors disabled:opacity-50"
        >
          {pending ? "Menyimpan..." : "Simpan"}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="bg-zinc-800 text-gray-300 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
        >
          Batal
        </button>
        {err && <p className="text-red-400 text-sm ml-2">{err}</p>}
      </div>
    </form>
  );
}