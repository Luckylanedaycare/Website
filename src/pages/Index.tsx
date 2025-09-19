import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ImageCarousel from '@/components/ImageCarousel';
import AboutSection from '@/components/AboutSection';
import FacilitiesActivitiesSection from '@/components/FacilitiesActivitiesSection';
import ProgramsSection from '@/components/ProgramsSection';
import AdmissionsForm from '@/components/AdmissionsForm';
import GuidelinesSection from '@/components/GuidelinesSection';
import ReviewsSection from '@/components/ReviewsSection';
import MapSection from '@/components/MapSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const Index = () => {
  return (
    <div className="min-h-screen baby-pink-gradient">
      <Header />
      <main>
        <HeroSection />
        <div id="gallery" className="fade-in-delay-1 min-h-screen flex items-center">
          <ImageCarousel />
        </div>
        <div className="fade-in-delay-2 min-h-screen flex items-center">
          <AboutSection />
        </div>
        <div className="slide-in-up">
          <FacilitiesActivitiesSection />
        </div>
        <div className="slide-in-up min-h-screen flex items-center">
          <ProgramsSection />
        </div>
        <div className="slide-in-up min-h-screen flex items-center">
          <AdmissionsForm />
        </div>
        <div className="slide-in-up min-h-screen flex items-center">
          <GuidelinesSection />
        </div>
        <div className="slide-in-up min-h-screen flex items-center">
          <ReviewsSection />
        </div>
        <div className="slide-in-up min-h-screen flex items-center">
          <MapSection />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
