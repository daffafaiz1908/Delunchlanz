"use client";

import { useState } from "react";
import { Armchair, Ticket, UserPlus } from "lucide-react";
import { rsvpMessage, waLink } from "@/lib/constants";
import GuestlistModal from "./guestlist-modal";
import HostingModal from "./hosting-modal";

type TableOption = { id: string; name: string; availableQuota: number; minSpend: number | null };

export default function EventActions({
  event,
  tables,
}: {
  event: { id: string; name: string; isActive: boolean };
  tables: TableOption[];
}) {
  const [open, setOpen] = useState<null | "guestlist" | "hosting">(null);
  const allSoldOut = tables.length === 0 || tables.every((t) => t.availableQuota <= 0);

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <a
          href={waLink(rsvpMessage(event.name))}
          target="_blank"
          rel="noreferrer"
          className="flex-1 bg-white text-black font-bold py-4 px-6 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center text-lg shadow-lg shadow-white/10"
        >
          <Ticket className="w-5 h-5 mr-3" />
          RSVP / Buy Tickets
        </a>

        {event.isActive && (
          <>
            <button
              onClick={() => setOpen("guestlist")}
              className="flex-1 bg-zinc-900 border border-white/20 text-white font-bold py-4 px-6 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center text-lg"
            >
              <UserPlus className="w-5 h-5 mr-3" />
              Guestlist
            </button>

            {!allSoldOut ? (
              <button
                onClick={() => setOpen("hosting")}
                className="flex-1 bg-brand text-white font-bold py-4 px-6 rounded-xl hover:bg-brand-light transition-colors flex items-center justify-center text-lg shadow-lg shadow-brand/20"
              >
                <Armchair className="w-5 h-5 mr-3" />
                Hosting / Book Table
              </button>
            ) : (
              <div className="flex-1 bg-zinc-900 border border-white/10 text-gray-500 font-bold py-4 px-6 rounded-xl flex items-center justify-center text-lg cursor-not-allowed">
                <Armchair className="w-5 h-5 mr-3" />
                Fully Booked
              </div>
            )}
          </>
        )}
      </div>

      {open === "guestlist" && (
        <GuestlistModal eventId={event.id} onClose={() => setOpen(null)} />
      )}
      {open === "hosting" && (
        <HostingModal
          eventId={event.id}
          eventName={event.name}
          tables={tables}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}