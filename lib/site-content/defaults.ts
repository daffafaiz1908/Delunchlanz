import { WHATSAPP_NUMBER } from "@/lib/constants";

export type HeroData = {
  bgImage: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  marquee: string[];
};

export type AboutData = {
  heading: string;
  paragraphs: string[];
  pastEventsHeading: string;
  pastEventsIntro: string;
  pastEvents: { title: string; image: string }[];
};

export type SoundsData = {
  sectionTitle: string;
  bgImage: string;
  slides: { title: string; description: string }[];
};

export type GalleryData = {
  heading: string;
  instagramLabel: string;
  instagramUrl: string;
  photos: { url: string }[];
};

export type HowToBuyData = {
  heading: string;
  subtitle: string;
  steps: { title: string; description: string }[];
};

export type FaqData = {
  heading: string;
  subtitle: string;
  faqs: { question: string; answer: string }[];
};

export type FooterData = {
  tagline: string;
  instagramUrl: string;
  tiktokUrl: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  collabLabel: string;
  collabUrl: string;
  privateLabel: string;
  privateUrl: string;
};

export type ChatData = {
  whatsappNumber: string;
  options: { title: string; text: string; icon: string }[];
};

export const defaultHero: HeroData = {
  bgImage: "/images/hero-bg-2.jpg",
  headline: "Create An Unforgettable Event With delunchlanz.Ent\nDifferent Beats, One High",
  subheadline:
    "Jakarta's premier event collective — bringing you the best in Top 40, EDM, R&B, Hip-Hop & more.",
  ctaLabel: "Explore Events",
  marquee: ["UNO DANCE", "REDROOM", "AFTER HOURS", "NIGHT SHIFT"],
};

export const defaultAbout: AboutData = {
  heading: "Our Vision",
  paragraphs: [
    "Founded in 2025 in the heart of Jakarta, Delunchlanz Ent is more than just an event organizer. We are a collective of visionaries dedicated to shaping the nightlife culture across Indonesia.",
    "We believe in the power of music to connect people, elevate energy, and create lasting memories. Our mission is to expand our unique experiences beyond Jakarta, bringing premium nightlife to every major city.",
  ],
  pastEventsHeading: "Past Events",
  pastEventsIntro: "Our previous unforgettable experiences that define the Delunchlanz culture.",
  pastEvents: [
    { title: "UNO DANCE", image: "/images/pastevent1.jpeg" },
    { title: "REDROOM", image: "/images/pastevent2.jpeg" },
    { title: "AFTER HOURS", image: "/images/pastevent3.jpeg" },
    { title: "NIGHT SHIFT", image: "/images/pastevent4.jpeg" },
  ],
};

export const defaultSounds: SoundsData = {
  sectionTitle: "Delunchlanz's Sound",
  bgImage: "/images/slider-bg.jpg",
  slides: [
    {
      title: "Urban Grooves",
      description:
        "Our passion lies in the smooth rhythms of R&B, the heavy beats of Hip-Hop, and the contagious energy of Top 40 hits.",
    },
    {
      title: "Global Rhythms",
      description:
        "Bringing the irresistible waves of Afrobeat and Amapiano directly to the dancefloor.",
    },
    {
      title: "High Energy",
      description: "Maximum intensity experiences driven by Miami Bass, Baile Funk, and Breakbeat.",
    },
    {
      title: "Unforgettable Experience",
      description:
        "High crowd energy, human connection, and a safe, premium nightlife culture.",
    },
  ],
};

export const defaultGallery: GalleryData = {
  heading: "Event Gallery",
  instagramLabel: "More on Instagram",
  instagramUrl: "https://www.instagram.com/delunchlanz.ent?igsi=cmt6cXUxMjM5MG51",
  photos: [
    { url: "/images/eventgalery1.jpeg" },
    { url: "/images/eventgalery2.jpeg" },
    { url: "/images/eventgalery3.jpeg" },
    { url: "/images/eventgalery4.jpeg" },
    { url: "/images/eventgalery5.jpeg" },
    { url: "/images/eventgalery6.jpeg" },
  ],
};

export const defaultHowToBuy: HowToBuyData = {
  heading: "How to Buy Tickets",
  subtitle: "Secure your spot in 3 easy steps.",
  steps: [
    {
      title: "Choose Event",
      description: "Browse and select the event you wish to attend from our upcoming events list.",
    },
    {
      title: "Click Tickets",
      description: "Click the tickets or RSVP button on the event card.",
    },
    {
      title: "Chat via WhatsApp",
      description:
        "Contact our admin through the pre-filled WhatsApp message for confirmation & payment.",
    },
    {
      title: "Show Your Ticket",
      description: "Show your digital ticket proof at the entrance and enjoy the night.",
    },
  ],
};

export const defaultFaqs: FaqData = {
  heading: "Frequently Asked Questions",
  subtitle: "Everything you need to know about Delunchlanz events.",
  faqs: [
    {
      question: "Where are Delunchlanz events located?",
      answer:
        "Currently, our main operations and events are based in Jakarta. However, we are actively expanding and planning to bring our signature nightlife experiences to other major cities across Indonesia very soon.",
    },
    {
      question: "How do I RSVP a table or buy a ticket?",
      answer:
        "It's simple! Click on the 'Get Tickets' or 'RSVP Table' button on the event you want to attend. You will be redirected to our official WhatsApp admin with a pre-filled message. Our team will guide you through the payment and confirmation process.",
    },
    {
      question: "What is the dress code for the events?",
      answer:
        "Dress to impress. We encourage stylish, fashionable, and urban attire. Strictly no sandals, no singlets, and no sportswear unless stated otherwise for a specific themed event. Venue security reserves the right to refuse entry.",
    },
    {
      question: "How can I collaborate with Delunchlanz Ent?",
      answer:
        "We are always open to partnerships with brands, venues, artists, and DJs. You can reach out to us by clicking the 'Event Collaboration' link in the footer, or email us directly at delunchlanzent@gmail.com.",
    },
  ],
};

export const defaultFooter: FooterData = {
  tagline: "Music, Energy, and Culture. Create an unforgettable event with delunchlanz.ent.",
  instagramUrl: "https://www.instagram.com/delunchlanz.ent?igsi=cmt6cXUxMjM5MG51",
  tiktokUrl: "https://www.tiktok.com/@delunchlanzz?_r=1&_t=ZS-99BeQYorGo1",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: "0858 8714 7063",
  email: "delunchlanzent@gmail.com",
  collabLabel: "Event Collaboration",
  collabUrl:
    "https://wa.me/6285887147063?text=Hi%20Delunchlanz%20Ent%2C%20I%27m%20interested%20in%20Event%20Collaboration",
  privateLabel: "Private / Brand Event",
  privateUrl:
    "https://wa.me/6285887147063?text=Hi%20Delunchlanz%20Ent%2C%20I%27m%20interested%20in%20a%20Private%20%2F%20Brand%20Event",
};

export const defaultChat: ChatData = {
  whatsappNumber: WHATSAPP_NUMBER,
  options: [
    { title: "RSVP Table", text: "Hi Delunchlanz Ent, I want to RSVP a table", icon: "🥂" },
    { title: "Buy Tickets", text: "Hi Delunchlanz Ent, I'd like to ask about tickets", icon: "🎟️" },
    { title: "General Inquiry", text: "Hi Delunchlanz Ent, I have a question", icon: "💬" },
  ],
};

export const SITE_CONTENT_KEYS = [
  "hero",
  "about",
  "sounds",
  "gallery",
  "how_to_buy",
  "faqs",
  "footer",
  "chat",
] as const;

export type SiteContentKey = (typeof SITE_CONTENT_KEYS)[number];

export const SITE_CONTENT_DEFAULTS: Record<SiteContentKey, unknown> = {
  hero: defaultHero,
  about: defaultAbout,
  sounds: defaultSounds,
  gallery: defaultGallery,
  how_to_buy: defaultHowToBuy,
  faqs: defaultFaqs,
  footer: defaultFooter,
  chat: defaultChat,
};