"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { defaultFaqs, type FaqData } from "@/lib/site-content/defaults";

export default function FaqSection({ content }: { content?: FaqData }) {
  const data = content ?? defaultFaqs;
  const faqs = data.faqs.length > 0 ? data.faqs : defaultFaqs.faqs;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-zinc-950 relative border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{data.heading}</h2>
          <div className="w-24 h-1 bg-brand mx-auto"></div>
          <p className="mt-6 text-gray-400">{data.subtitle}</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="border border-white/10 rounded-2xl overflow-hidden bg-black"
            >
              <button
                className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-white/5 transition-colors"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span className="text-lg font-semibold pr-8">{faq.question}</span>
                {openIndex === idx ? (
                  <Minus className="w-5 h-5 shrink-0 text-white" />
                ) : (
                  <Plus className="w-5 h-5 shrink-0 text-gray-400" />
                )}
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-400 font-light leading-relaxed border-t border-white/10 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}