"use client";

import { motion } from "framer-motion";
import { MousePointerClick, Ticket, MessageCircle, PartyPopper } from "lucide-react";
import { defaultHowToBuy, type HowToBuyData } from "@/lib/site-content/defaults";

const STEP_ICONS = [MousePointerClick, Ticket, MessageCircle, PartyPopper];

export default function HowToBuy({ content }: { content?: HowToBuyData }) {
  const data = content ?? defaultHowToBuy;
  const steps = data.steps.length > 0 ? data.steps : defaultHowToBuy.steps;

  return (
    <section id="guide" className="py-24 bg-black relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{data.heading}</h2>
          <div className="w-24 h-1 bg-brand mx-auto"></div>
          <p className="mt-6 text-gray-400">{data.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            const num = String(idx + 1).padStart(2, "0");
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative p-6 rounded-2xl bg-zinc-900 border border-white/10 hover:border-white/30 transition-colors text-center group"
              >
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand text-white font-bold text-lg w-10 h-10 rounded-full flex items-center justify-center border-4 border-black">
                  {num}
                </div>
                
                <div className="w-16 h-16 rounded-full bg-brand/20 border border-brand flex items-center justify-center mb-6 mx-auto group-hover:scale-110 group-hover:bg-brand transition-all duration-300">
                  <div className="text-white">
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}