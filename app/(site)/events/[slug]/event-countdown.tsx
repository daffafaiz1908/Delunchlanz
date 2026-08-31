"use client";

import { useEffect, useMemo, useState } from "react";

function getParts(target: number, from: number) {
  const diff = target - from;
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, past: true };
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1_000);
  return { days, hours, minutes, seconds, past: false };
}

function Cell({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-4xl tabular-nums">{value}</span>
      <span className="text-xs text-gray-500 tracking-wider">{label}</span>
    </div>
  );
}

export default function EventCountdown({ eventDate }: { eventDate: string }) {
  const target = useMemo(() => new Date(eventDate).getTime(), [eventDate]);
  const [from, setFrom] = useState(0);

  useEffect(() => {
    const tick = () => setFrom(Date.now());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  const { days, hours, minutes, seconds, past } = getParts(target, from || target);

  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center">
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">
        {past ? "The night is on" : "Event starts in"}
      </h3>
      <div className="flex items-baseline justify-center gap-4 md:gap-6">
        {!past && <span className="text-3xl font-extrabold text-brand">:</span>}
        <Cell value={String(days).padStart(2, "0")} label="DAYS" />
        {!past && <span className="text-3xl font-extrabold text-brand">:</span>}
        <Cell value={String(hours).padStart(2, "0")} label="HRS" />
        {!past && <span className="text-3xl font-extrabold text-brand">:</span>}
        <Cell value={String(minutes).padStart(2, "0")} label="MINS" />
        {!past && <span className="text-3xl font-extrabold text-brand">:</span>}
        <Cell value={String(seconds).padStart(2, "0")} label="SECS" />
      </div>
    </div>
  );
}