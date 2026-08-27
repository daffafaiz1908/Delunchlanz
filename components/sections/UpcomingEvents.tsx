"use client";

import { motion } from "framer-motion";

export default function UpcomingEvents() {
  return (
    <section id="events" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Upcoming Events</h2>
          <div className="w-24 h-1 bg-brand mx-auto"></div>
          <p className="mt-6 text-gray-400">Get ready for our next big experience. Stay tuned.</p>
        </div>
        
        {/* Cards hidden as per request since there are no upcoming events yet */}
      </div>
    </section>
  );
}
