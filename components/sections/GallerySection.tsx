"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, ExternalLink } from "lucide-react";
import Image from "next/image";

const photos = [
  { id: 1, src: "/images/eventgalery1.jpeg", colSpan: "col-span-1", rowSpan: "row-span-1" },
  { id: 2, src: "/images/eventgalery2.jpeg", colSpan: "col-span-2", rowSpan: "row-span-2" },
  { id: 3, src: "/images/eventgalery3.jpeg", colSpan: "col-span-1", rowSpan: "row-span-1" },
  { id: 4, src: "/images/eventgalery4.jpeg", colSpan: "col-span-1", rowSpan: "row-span-2" },
  { id: 5, src: "/images/eventgalery5.jpeg", colSpan: "col-span-2", rowSpan: "row-span-1" },
  { id: 6, src: "/images/eventgalery6.jpeg", colSpan: "col-span-1", rowSpan: "row-span-1" },
];

export default function GallerySection() {
  const [selectedPhoto, setSelectedPhoto] = useState<null | number>(null);

  return (
    <section id="gallery" className="py-24 bg-zinc-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Event Gallery</h2>
            <div className="w-24 h-1 bg-brand"></div>
          </div>
          <a 
            href="https://www.instagram.com/delunchlanz.ent?igsi=cmt6cXUxMjM5MG51" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center text-gray-400 hover:text-white mt-6 md:mt-0 transition-colors"
          >
            More on Instagram <ExternalLink className="w-4 h-4 ml-2" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-37.5 md:auto-rows-50">
          {photos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              onClick={() => setSelectedPhoto(photo.id)}
              className={`relative bg-zinc-900 border border-white/5 hover:border-brand-light rounded-xl cursor-pointer overflow-hidden group ${photo.colSpan} ${photo.rowSpan}`}
            >
              <Image 
                src={photo.src} 
                alt={`Gallery image ${photo.id}`} 
                fill 
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" 
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedPhoto(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-5xl aspect-video bg-zinc-900 rounded-xl border border-white/20 flex items-center justify-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image 
                src={photos.find(p => p.id === selectedPhoto)?.src || ""} 
                alt="Full Size Image" 
                fill 
                className="object-contain" 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
