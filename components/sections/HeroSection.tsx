"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/50 to-black z-10" />
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="w-full h-full relative"
        >
          <Image
            src="/images/hero-bg-2.jpg"
            alt="Nightlife Vibe"
            fill
            priority
            className="object-cover opacity-50"
          />
        </motion.div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center mt-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 text-white leading-tight"
        >
          Create An Unforgettable Event With delunchlanz.Ent <br className="hidden md:block" /> Different Beats, One High
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-300 mb-10 font-light max-w-2xl"
        >
          Jakarta's premier event collective — bringing you the best in Top 40, EDM, R&B, Hip-Hop & more.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link
            href="#events"
            className="group flex items-center justify-between bg-brand text-white font-semibold rounded-full pl-6 pr-2 py-2 hover:bg-brand-light transition-all duration-300 shadow-lg shadow-brand/20"
          >
            <span className="mr-4 text-lg">Explore Events</span>
            <div className="bg-white text-brand rounded-full p-2 group-hover:rotate-45 transition-transform duration-300">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </Link>
        </motion.div>
      </div>

      {/* Slider Indicators (Static for now) */}
      <div className="absolute bottom-24 z-10 flex space-x-2">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === 2 ? 'w-6 bg-brand' : 'w-1.5 bg-white/30'}`}
          />
        ))}
      </div>

      {/* Marquee Banner */}
      <div className="absolute bottom-0 w-full bg-black border-t border-white/5 py-4 z-20 overflow-hidden flex whitespace-nowrap">
        <motion.div
          animate={{ x: [0, "-50%"] }}
          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          className="flex space-x-12 items-center w-max pl-12"
        >
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex space-x-12 items-center text-xs font-bold tracking-widest text-gray-400 uppercase">
              <span>UNO DANCE</span>
              <div className="w-1.5 h-1.5 rounded-full bg-brand"></div>
              <span>REDROOM</span>
              <div className="w-1.5 h-1.5 rounded-full bg-brand"></div>
              <span>AFTER HOURS</span>
              <div className="w-1.5 h-1.5 rounded-full bg-brand"></div>
              <span>NIGHT SHIFT</span>
              <div className="w-1.5 h-1.5 rounded-full bg-brand"></div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
