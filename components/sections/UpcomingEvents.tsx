import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function UpcomingEvents() {
  const supabase = await createClient();
  const { data: events, error } = await supabase
    .from("events")
    .select("id, name, slug, venue, event_date, poster_url")
    .eq("is_active", true)
    .gte("event_date", new Date().toISOString())
    .order("event_date", { ascending: true })
    .limit(8);

  return (
    <section id="events" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Upcoming Events</h2>
          <div className="w-24 h-1 bg-brand mx-auto"></div>
          <p className="mt-6 text-gray-400">Get ready for our next big experience. Stay tuned.</p>
        </div>

        {events && events.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {events.map((event) => (
              <Link
                key={event.id}
                href={`/events/${event.slug}`}
                className="group bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden hover:border-brand/60 transition-colors"
              >
                <div className="relative aspect-3/4 w-full bg-zinc-800">
                  {event.poster_url ? (
                    <Image
                      src={event.poster_url}
                      alt={event.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-zinc-600 font-bold text-lg">
                        {event.name}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 bg-brand text-white text-xs font-bold px-3 py-1 rounded-full">
                    {formatDate(event.event_date).split(",")[0]}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold mb-2 line-clamp-2 leading-snug">
                    {event.name}
                  </h3>
                  <div className="flex items-center text-gray-400 text-sm mb-1">
                    <Calendar className="w-4 h-4 mr-2 text-brand" />
                    {formatDate(event.event_date)}
                  </div>
                  <div className="flex items-center text-gray-400 text-sm mb-4">
                    <MapPin className="w-4 h-4 mr-2 text-brand" />
                    {event.venue || "Jakarta"}
                  </div>
                  <div className="flex items-center text-brand font-semibold text-sm">
                    <span>View Event</span>
                    <ArrowUpRight className="w-4 h-4 ml-1 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : error ? (
          <p className="text-center text-gray-500">
            Events sedang dimuat ulang. Coba lagi sebentar lagi.
          </p>
        ) : (
          <p className="text-center text-gray-500">
            No upcoming events yet. Stay tuned.
          </p>
        )}
      </div>
    </section>
  );
}