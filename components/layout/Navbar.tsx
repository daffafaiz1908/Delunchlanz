"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { waLink } from "@/lib/constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="shrink-0 flex items-center">
            <Link href="#home">
              <Image 
                src="/images/logo.jpeg" 
                alt="Delunchlanz Ent Logo" 
                width={200} 
                height={80} 
                className="h-14 w-auto object-contain mix-blend-screen contrast-150 brightness-75" 
              />
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="#home" className="text-gray-300 hover:text-brand-light px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Home
              </Link>
              <Link href="#events" className="text-gray-300 hover:text-brand-light px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Events
              </Link>
              <Link href="#about" className="text-gray-300 hover:text-brand-light px-3 py-2 rounded-md text-sm font-medium transition-colors">
                About
              </Link>
              <Link href="#gallery" className="text-gray-300 hover:text-brand-light px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Gallery
              </Link>
              <a href={waLink("Halo Delunchlanz Ent, saya ingin bertanya.")} target="_blank" rel="noreferrer" className="bg-brand text-white hover:bg-brand-light px-4 py-2 rounded-full text-sm font-bold transition-colors">
                Contact Us
              </a>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" aria-hidden="true" /> : <Menu className="block h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="#home" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-brand-light block px-3 py-2 rounded-md text-base font-medium">
              Home
            </Link>
            <Link href="#events" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-brand-light block px-3 py-2 rounded-md text-base font-medium">
              Events
            </Link>
            <Link href="#about" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-brand-light block px-3 py-2 rounded-md text-base font-medium">
              About
            </Link>
            <Link href="#gallery" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-brand-light block px-3 py-2 rounded-md text-base font-medium">
              Gallery
            </Link>
            <a href={waLink("Halo Delunchlanz Ent, saya ingin bertanya.")} target="_blank" rel="noreferrer" className="w-full text-center mt-4 bg-brand text-white hover:bg-brand-light px-4 py-2 rounded-full text-base font-bold transition-colors block">
              Contact Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
