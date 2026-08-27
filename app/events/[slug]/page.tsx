import { Calendar, Clock, MapPin, Ticket, Share2 } from "lucide-react";
import Link from "next/link";

// In a real app, this would fetch from an API or CMS based on the slug
export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  
  // Dummy data based on slug
  const event = {
    title: slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    genre: "Afrobeat / Baile Funk",
    date: "Friday, Sept 5, 2026",
    time: "9 PM - Late",
    location: "Jakarta",
    venue: "Placeholder Venue JKT",
    description: "Get ready for a night of unrelenting energy and infectious rhythms. We're bringing the best selectors in the city to deliver an unforgettable sonic journey.",
    lineup: ["DJ Alpha", "DJ Bravo", "MC Charlie"]
  };

  const waNumber = "6285887147063";
  const preRegisterText = `Hi Delunchlanz Ent, I want to Pre-Register for ${event.title}`;

  return (
    <div className="pt-24 pb-16 min-h-screen bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-6">
          <Link href="/#events" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
            &larr; Back to Events
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column - Poster */}
          <div className="bg-zinc-900 aspect-3/4 rounded-2xl border border-white/10 flex items-center justify-center sticky top-24 h-fit">
            <span className="text-zinc-600 font-bold text-2xl">[Large Event Poster]</span>
          </div>

          {/* Right Column - Details */}
          <div className="space-y-8">
            <div>
              <div className="inline-block px-3 py-1 bg-white text-black text-xs font-bold rounded-full mb-4 uppercase tracking-wider">
                {event.genre}
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">{event.title}</h1>
              <p className="text-lg text-gray-300 font-light leading-relaxed">
                {event.description}
              </p>
            </div>

            <div className="space-y-4 bg-zinc-900/50 p-6 rounded-2xl border border-white/5">
              <div className="flex items-center text-gray-300">
                <Calendar className="w-6 h-6 mr-4 text-white" />
                <span className="text-lg">{event.date}</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Clock className="w-6 h-6 mr-4 text-white" />
                <span className="text-lg">{event.time}</span>
              </div>
              <div className="flex items-center text-gray-300">
                <MapPin className="w-6 h-6 mr-4 text-white" />
                <span className="text-lg">{event.venue}, {event.location}</span>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Lineup</h3>
              <ul className="grid grid-cols-2 gap-4">
                {event.lineup.map((artist, idx) => (
                  <li key={idx} className="bg-zinc-900 border border-white/10 px-4 py-3 rounded-xl font-medium text-center">
                    {artist}
                  </li>
                ))}
              </ul>
            </div>

            {/* Countdown Timer Placeholder */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Event starts in</h3>
              <div className="flex justify-center gap-4 text-2xl font-mono font-bold">
                <div className="flex flex-col"><span className="text-4xl">10</span><span className="text-xs text-gray-500">DAYS</span></div>
                <div className="text-4xl">:</div>
                <div className="flex flex-col"><span className="text-4xl">05</span><span className="text-xs text-gray-500">HRS</span></div>
                <div className="text-4xl">:</div>
                <div className="flex flex-col"><span className="text-4xl">30</span><span className="text-xs text-gray-500">MINS</span></div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent(preRegisterText)}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-white text-black font-bold py-4 px-6 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center text-lg shadow-lg shadow-white/10"
              >
                <Ticket className="w-5 h-5 mr-3" />
                Pre-Register / Buy Tickets
              </a>
              <button className="sm:w-auto w-full bg-zinc-900 border border-white/20 text-white font-bold py-4 px-6 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
