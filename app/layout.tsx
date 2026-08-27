import type { Metadata } from "next";
import { Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingChatWidget from "@/components/ui/FloatingChatWidget";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Delunchlanz Ent | Event Organizer & Nightlife Experience",
  description: "Create an unforgettable event with delunchlanz.ent. Music, Energy, and Culture.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-white/30">
        <Navbar />
        <main className="grow">
          {children}
        </main>
        <Footer />
        <FloatingChatWidget />
      </body>
    </html>
  );
}
