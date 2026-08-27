"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";
import Image from "next/image";

const slides = [
  {
    id: 1,
    title: "Urban Grooves",
    description: "Our passion lies in the smooth rhythms of R&B, the heavy beats of Hip-Hop, and the contagious energy of Top 40 hits.",
  },
  {
    id: 2,
    title: "Global Rhythms",
    description: "Bringing the irresistible waves of Afrobeat and Amapiano directly to the dancefloor.",
  },
  {
    id: 3,
    title: "High Energy",
    description: "Maximum intensity experiences driven by Miami Bass, Baile Funk, and Breakbeat.",
  },
  {
    id: 4,
    title: "Unforgettable Experience",
    description: "High crowd energy, human connection, and a safe, premium nightlife culture.",
  }
];

export default function SoundsSlider() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <section id="sounds" className="py-24 bg-black relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Delunchlanz's Sound</h2>
          <div className="w-24 h-1 bg-brand"></div>
        </div>

        <div className="relative h-100 bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 flex flex-col justify-center">
          <div className="absolute inset-0 bg-linear-to-r from-black/80 to-transparent z-10" />
          <Image 
            src="/images/slider-bg.jpg" 
            alt="Club Lighting Background" 
            fill 
            className="object-cover opacity-30 z-0" 
          />

          <div className="relative z-20 px-8 md:px-16 max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-white/50 font-mono mb-4">0{current + 1} / 0{slides.length}</div>
                <h3 className="text-4xl md:text-6xl font-extrabold mb-6">{slides[current].title}</h3>
                <p className="text-lg text-gray-300 font-light leading-relaxed">
                  {slides[current].description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="absolute bottom-8 right-8 z-20 flex space-x-4">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-brand flex items-center justify-center hover:bg-brand hover:text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-brand flex items-center justify-center bg-brand text-white hover:bg-brand-light transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          
          {/* Progress Bars */}
          <div className="absolute bottom-0 left-0 right-0 h-1 flex z-20">
            {slides.map((_, idx) => (
              <div 
                key={idx} 
                className={`flex-1 h-full transition-colors duration-300 ${idx === current ? 'bg-brand' : 'bg-brand/30'}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
