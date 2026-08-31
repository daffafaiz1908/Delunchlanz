import HeroSection from "@/components/sections/HeroSection";
import UpcomingEvents from "@/components/sections/UpcomingEvents";
import AboutSection from "@/components/sections/AboutSection";
import SoundsSlider from "@/components/sections/SoundsSlider";
import GallerySection from "@/components/sections/GallerySection";
import HowToBuy from "@/components/sections/HowToBuy";
import FaqSection from "@/components/sections/FaqSection";
import { getAllSiteContent } from "@/lib/site-content";
import type {
  AboutData,
  FaqData,
  GalleryData,
  HeroData,
  HowToBuyData,
  SoundsData,
} from "@/lib/site-content/defaults";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getAllSiteContent();

  return (
    <>
      <HeroSection content={content.hero as HeroData} />
      <UpcomingEvents />
      <AboutSection content={content.about as AboutData} />
      <SoundsSlider content={content.sounds as SoundsData} />
      <GallerySection content={content.gallery as GalleryData} />
      <HowToBuy content={content.how_to_buy as HowToBuyData} />
      <FaqSection content={content.faqs as FaqData} />
    </>
  );
}