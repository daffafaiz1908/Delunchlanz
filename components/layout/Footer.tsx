import Link from "next/link";
import Image from "next/image";
import { defaultFooter, type FooterData } from "@/lib/site-content/defaults";

export default function Footer({ content }: { content?: FooterData }) {
  const data = content ?? defaultFooter;

  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-1">
            <Link href="#home" className="block mb-6">
              <Image 
                src="/images/logo.jpeg" 
                alt="Delunchlanz Ent Logo" 
                width={250} 
                height={90} 
                className="h-16 md:h-20 w-auto object-contain mix-blend-screen contrast-150 brightness-75" 
              />
            </Link>
            <p className="text-gray-400 text-sm mb-6">
              {data.tagline}
            </p>
            <div className="flex space-x-4">
              <a href={data.instagramUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <span className="sr-only">Instagram</span>
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                </svg>
              </a>
              <a href={data.tiktokUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <span className="sr-only">TikTok</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="#home" className="text-base text-gray-400 hover:text-brand-light transition-colors">Home</Link></li>
              <li><Link href="#events" className="text-base text-gray-400 hover:text-brand-light transition-colors">Events</Link></li>
              <li><Link href="#about" className="text-base text-gray-400 hover:text-brand-light transition-colors">About Us</Link></li>
              <li><Link href="#gallery" className="text-base text-gray-400 hover:text-brand-light transition-colors">Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="text-base text-gray-400">
                <span className="block text-white font-medium">WhatsApp</span>
                <a href={`https://wa.me/${data.whatsappNumber}`} target="_blank" rel="noreferrer" className="hover:text-brand-light transition-colors">{data.whatsappDisplay}</a>
              </li>
              <li className="text-base text-gray-400">
                <span className="block text-white font-medium">Email</span>
                <a href={`mailto:${data.email}`} className="hover:text-brand-light transition-colors">{data.email}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Inquiries</h3>
            <ul className="space-y-3">
              <li>
                <a href={data.collabUrl} target="_blank" rel="noreferrer" className="text-base text-gray-400 hover:text-brand-light transition-colors">
                  {data.collabLabel}
                </a>
              </li>
              <li>
                <a href={data.privateUrl} target="_blank" rel="noreferrer" className="text-base text-gray-400 hover:text-brand-light transition-colors">
                  {data.privateLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-base text-gray-400">
            &copy; {new Date().getFullYear()} Delunchlanz Ent. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}