import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Calendar, Clock, MapPin } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import type { EventRow } from "@/lib/types";
import EventActions from "./event-actions";
import EventCountdown from "./event-countdown";

export const dynamic = "force-dynamic";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: event } = await supabase
    .from("events")
    .select("name, venue, event_date, poster_url")
    .eq("slug", slug)
    .maybeSingle();

  if (!event) {
    return { title: "Event Not Found · Delunchlanz Ent" };
  }

  const title = `${event.name} · Delunchlanz Ent`;
  const description = `${event.name} at ${event.venue || "Jakarta"} — ${formatDate(
    event.event_date
  )}. RSVP, guestlist, or book a table.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: event.poster_url ? [event.poster_url] : undefined,
    },
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const supabase = await createClient();
  const { data: event } = await supabase
    .from("events")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (!event) {
    notFound();
  }

  const { data: tables } = await supabase
    .from("event_tables")
    .select("id, table_name, total_quota, available_quota, min_spend")
    .eq("event_id", event.id)
    .order("table_name", { ascending: true });

  const typedEvent = event as EventRow;
  const typedTables = tables ?? [];

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* ── MOBILE LAYOUT (< lg) ── */}
      <div className="lg:hidden">
        {/* Sticky poster — stays in place while details scroll over it */}
        <div className="sticky top-20 z-10 w-full overflow-hidden bg-zinc-900" style={{ height: "55vh" }}>
          {typedEvent.poster_url ? (
            <Image
              src={typedEvent.poster_url}
              alt={typedEvent.name}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-zinc-600 font-bold text-2xl">[Event Poster]</span>
            </div>
          )}
        </div>

        {/* Details panel — slides over the sticky poster */}
        <div className="relative z-20 bg-zinc-950 rounded-t-3xl -mt-6 px-4 pt-5 pb-16 space-y-8">
          {/* Pull indicator */}
          <div className="w-10 h-1 bg-white/20 rounded-full mx-auto" />

          <div>
            <Link
              href="/#events"
              className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
            >
              &larr; Back to Events
            </Link>
          </div>

          <div>
            <div className="inline-block px-3 py-1 bg-white text-black text-xs font-bold rounded-full mb-4 uppercase tracking-wider">
              {typedEvent.is_active ? "On Sale" : "Offline"}
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-4">
              {typedEvent.name}
            </h1>
            <p className="text-lg text-gray-300 font-light leading-relaxed">
              A Delunchlanz Ent nightlife experience — music, energy, and culture in one place.
            </p>
          </div>

          <div className="space-y-4 bg-zinc-900/50 p-6 rounded-2xl border border-white/5">
            <div className="flex items-center text-gray-300">
              <Calendar className="w-6 h-6 mr-4 text-white" />
              <span className="text-lg">{formatDate(typedEvent.event_date)}</span>
            </div>
            <div className="flex items-center text-gray-300">
              <Clock className="w-6 h-6 mr-4 text-white" />
              <span className="text-lg">
                {new Date(typedEvent.event_date).toLocaleTimeString("en-GB", {
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: "Asia/Jakarta",
                })}{" "}
                - Late
              </span>
            </div>
            <div className="flex items-center text-gray-300">
              <MapPin className="w-6 h-6 mr-4 text-white" />
              <span className="text-lg">{typedEvent.venue}</span>
            </div>
          </div>

          <EventCountdown eventDate={typedEvent.event_date} />

          <EventActions
            event={{ id: typedEvent.id, name: typedEvent.name, isActive: typedEvent.is_active }}
            tables={typedTables.map((t) => ({
              id: t.id,
              name: t.table_name,
              availableQuota: t.available_quota,
              minSpend: t.min_spend,
            }))}
          />
        </div>
      </div>

      {/* ── DESKTOP LAYOUT (≥ lg) ── */}
      <div className="hidden lg:block pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              href="/#events"
              className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
            >
              &larr; Back to Events
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-12">
            {/* Left Column - Sticky Poster */}
            <div className="aspect-3/4 rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 sticky top-24 h-fit">
              {typedEvent.poster_url ? (
                <Image
                  src={typedEvent.poster_url}
                  alt={typedEvent.name}
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-zinc-600 font-bold text-2xl">[Event Poster]</span>
                </div>
              )}
            </div>

            {/* Right Column - Details */}
            <div className="space-y-8">
              <div>
                <div className="inline-block px-3 py-1 bg-white text-black text-xs font-bold rounded-full mb-4 uppercase tracking-wider">
                  {typedEvent.is_active ? "On Sale" : "Offline"}
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                  {typedEvent.name}
                </h1>
                <p className="text-lg text-gray-300 font-light leading-relaxed">
                  A Delunchlanz Ent nightlife experience — music, energy, and culture in one place.
                </p>
              </div>

              <div className="space-y-4 bg-zinc-900/50 p-6 rounded-2xl border border-white/5">
                <div className="flex items-center text-gray-300">
                  <Calendar className="w-6 h-6 mr-4 text-white" />
                  <span className="text-lg">{formatDate(typedEvent.event_date)}</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Clock className="w-6 h-6 mr-4 text-white" />
                  <span className="text-lg">
                    {new Date(typedEvent.event_date).toLocaleTimeString("en-GB", {
                      hour: "2-digit",
                      minute: "2-digit",
                      timeZone: "Asia/Jakarta",
                    })}{" "}
                    - Late
                  </span>
                </div>
                <div className="flex items-center text-gray-300">
                  <MapPin className="w-6 h-6 mr-4 text-white" />
                  <span className="text-lg">{typedEvent.venue}</span>
                </div>
              </div>

              <EventCountdown eventDate={typedEvent.event_date} />

              <EventActions
                event={{ id: typedEvent.id, name: typedEvent.name, isActive: typedEvent.is_active }}
                tables={typedTables.map((t) => ({
                  id: t.id,
                  name: t.table_name,
                  availableQuota: t.available_quota,
                  minSpend: t.min_spend,
                }))}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}