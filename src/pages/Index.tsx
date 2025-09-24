import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ImageCarousel from '@/components/ImageCarousel';
import AboutSection from '@/components/AboutSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <div id="gallery" className="fade-in-delay-1 min-h-screen flex items-center">
          <ImageCarousel />
        </div>
        <div className="fade-in-delay-2 min-h-screen flex items-center">
          <AboutSection />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
