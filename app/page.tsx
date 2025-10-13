import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import BreathSection from '@/components/BreathSection';
import KaleoSections from '@/components/KaleoSections';
import BrandIcon from '@/components/BrandIcon';
import KaleoBook from '@/components/KaleoBook';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <BreathSection />
      <KaleoSections />
      <BrandIcon />
      <KaleoBook />
      <Footer />
    </main>
  );
}
