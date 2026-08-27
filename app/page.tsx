import HeroSection from "@/components/sections/HeroSection";
import UpcomingEvents from "@/components/sections/UpcomingEvents";
import AboutSection from "@/components/sections/AboutSection";
import SoundsSlider from "@/components/sections/SoundsSlider";
import GallerySection from "@/components/sections/GallerySection";
import HowToBuy from "@/components/sections/HowToBuy";
import FaqSection from "@/components/sections/FaqSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <UpcomingEvents />
      <AboutSection />
      <SoundsSlider />
      <GallerySection />
      <HowToBuy />
      <FaqSection />
    </>
  );
}
