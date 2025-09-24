import Header from '@/components/Header';
import FacilitiesActivitiesSection from '@/components/FacilitiesActivitiesSection';
import ReviewsSection from '@/components/ReviewsSection';
import MapSection from '@/components/MapSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div className="pt-24">
          <FacilitiesActivitiesSection />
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

export default About;
