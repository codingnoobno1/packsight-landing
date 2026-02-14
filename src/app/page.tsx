import { Hero } from '@/components/portfolio/Hero';
import { Navbar } from '@/components/portfolio/Navbar';
import { Features } from '@/components/portfolio/Features';
import { Lifecycle } from '@/components/portfolio/Lifecycle';
import { StatsSection } from '@/components/portfolio/Stats';
import { MapSection } from '@/components/portfolio/Map';
import { Recovery } from '@/components/portfolio/Recovery';
import { Sustainability } from '@/components/portfolio/Sustainability';
import { Testimonials } from '@/components/portfolio/Testimonials';
import { PricingSection } from '@/components/portfolio/Pricing';
import { Footer } from '@/components/portfolio/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-black selection:bg-cyan-500/30">
      <Navbar />
      <Hero />
      <Features />
      <Lifecycle />
      <StatsSection />
      <MapSection />
      <Recovery />
      <Sustainability />
      <Testimonials />
      <PricingSection />
      <Footer />
    </main>
  );
}
