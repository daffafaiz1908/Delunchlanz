"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const waNumber = "6285887147063";
  
  const options = [
    {
      title: "RSVP Table",
      text: "Hi Delunchlanz Ent, I want to RSVP a table",
      icon: "🥂"
    },
    {
      title: "Buy Tickets",
      text: "Hi Delunchlanz Ent, I'd like to ask about tickets",
      icon: "🎟️"
    },
    {
      title: "General Inquiry",
      text: "Hi Delunchlanz Ent, I have a question",
      icon: "💬"
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 mb-2 w-64 bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="bg-black p-4 border-b border-white/10 flex justify-between items-center">
              <div>
                <h3 className="text-white font-bold text-sm">Need Help?</h3>
                <p className="text-gray-400 text-xs">Chat with us on WhatsApp</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-2 space-y-1">
              {options.map((opt, idx) => (
                <a
                  key={idx}
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent(opt.text)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center p-3 hover:bg-white/5 rounded-xl transition-colors group"
                >
                  <span className="text-xl mr-3">{opt.icon}</span>
                  <span className="text-sm font-medium text-gray-200 group-hover:text-white">{opt.title}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-brand text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(138,28,28,0.5)] hover:scale-105 transition-transform"
        aria-label="Chat options"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  );
}
