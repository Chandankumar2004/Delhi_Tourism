import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero-section';
import AttractionsSection from '@/components/sections/attractions-section';
import CulinarySection from '@/components/sections/culinary-section';
import HeritageSection from '@/components/sections/heritage-section';
import ShoppingSection from '@/components/sections/shopping-section';
import TravelGuideSection from '@/components/sections/travel-guide-section';
import ChaatsSection from '@/components/sections/chaats-section';
import AiItinerarySection from '@/components/sections/ai-itinerary-section';
import ContactSection from '@/components/sections/contact-section';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AttractionsSection />
        <CulinarySection />
        <HeritageSection />
        <ShoppingSection />
        <ChaatsSection />
        <TravelGuideSection />
        <AiItinerarySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
