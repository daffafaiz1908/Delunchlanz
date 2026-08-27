"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
  const pastEvents = [
    { title: "UNO DANCE", image: "/images/pastevent1.jpeg" },
    { title: "REDROOM", image: "/images/pastevent2.jpeg" },
    { title: "AFTER HOURS", image: "/images/pastevent3.jpeg" },
    { title: "NIGHT SHIFT", image: "/images/pastevent4.jpeg" }
  ];

  return (
    <section id="about" className="py-24 bg-zinc-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Our Vision</h2>
            <div className="w-16 h-1 bg-brand mb-8"></div>
            
            <div className="space-y-6 text-gray-300 text-lg font-light leading-relaxed">
              <p>
                Founded in 2025 in the heart of Jakarta, <strong className="text-white">Delunchlanz Ent</strong> is more than just an event organizer. We are a collective of visionaries dedicated to shaping the nightlife culture across Indonesia.
              </p>
              <p>
                We believe in the power of music to connect people, elevate energy, and create lasting memories. Our mission is to expand our unique experiences beyond Jakarta, bringing premium nightlife to every major city.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="col-span-1 sm:col-span-2 mb-2">
              <h3 className="text-xl font-semibold mb-2">Past Events</h3>
              <p className="text-sm text-gray-400">Our previous unforgettable experiences that define the Delunchlanz culture.</p>
            </div>
            
            {pastEvents.map((event, idx) => (
              <div 
                key={idx} 
                className="relative bg-zinc-900 aspect-video sm:aspect-3/4 rounded-xl border border-white/10 hover:border-brand-light transition-all cursor-pointer group overflow-hidden"
              >
                <Image 
                  src={event.image} 
                  alt={event.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" 
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent flex items-end justify-center p-4">
                  <span className="text-white font-medium text-center z-10">{event.title}</span>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
