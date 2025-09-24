import { ArrowRight, Star, Shield, Heart, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-children.jpg';

const HeroSection = () => {
  return (
    <section id="home" className="pt-24 pb-16 hero-gradient min-h-screen flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-bounce-in">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight fade-in-delay-1 text-center lg:text-left">
                <span className="text-rainbow">Safe, Happy & Cared for</span>
                <br />
                <span className="text-foreground">Every Single Day</span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 text-center lg:text-left fade-in-delay-2 leading-relaxed">
                At Lucky Lane Early Childhood, we provide a nurturing environment where your child grows, 
                learns, and develops essential life skills through play-based learning and loving care.
                With the trust of families in our community, we are fully committed to fostering child growth 
                and development through our dedicated service.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-8 fade-in-delay-3">
              <div className="flex items-center space-x-3 hover-scale">
                <div className="w-12 h-12 bg-soft-blue rounded-full flex items-center justify-center pulse-gentle">
                  <Shield className="w-6 h-6 text-rainbow-blue" />
                </div>
                <div>
                  <p className="font-bold text-foreground">100% Safe</p>
                  <p className="text-sm text-muted-foreground">Environment</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 hover-scale">
                <div className="w-12 h-12 bg-soft-green rounded-full flex items-center justify-center pulse-gentle">
                  <Heart className="w-6 h-6 text-rainbow-green" />
                </div>
                <div>
                  <p className="font-bold text-foreground">Loving Care</p>
                  <p className="text-sm text-muted-foreground">24/7 Support</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 fade-in-delay-4">
              <Button 
                onClick={() => {
                  const message = "Hi! I'm interested in learning more about Lucky Lane Early Childhood. Could you please provide me with more information about your programs and admission process?";
                  const whatsappUrl = `https://wa.me/919052943076?text=${encodeURIComponent(message)}`;
                  window.open(whatsappUrl, '_blank');
                }}
                size="lg" 
                className="warm-gradient text-white hover-lift hover-glow group"
              >
                <MessageCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                WhatsApp Us
              </Button>
              <Button 
                onClick={() => {
                  // For mobile devices, this will open the phone dialer with the number pre-filled
                  window.location.href = 'tel:+919052943076';
                }}
                size="lg" 
                variant="outline"
                className="hover-lift hover-glow group"
              >
                <span className="text-lg mr-2 group-hover:scale-110 transition-transform">📞</span>
                Call Now
              </Button>
            </div>

            {/* Contact Info */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="text-sm">
                <p className="font-semibold text-foreground">⏰ Monday - Friday</p>
                <p className="text-muted-foreground">9:00 AM - 5:00 PM</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-colorful">
              <img
                src={heroImage}
                alt="Happy children playing at Lucky Lane Daycare"
                className="w-full h-[500px] object-cover"
              />
              
              {/* Floating elements */}
              <div className="absolute top-6 right-6 bg-card rounded-full p-3 shadow-soft float-gentle">
                <Star className="w-6 h-6 text-rainbow-yellow" />
              </div>
              
              <div className="absolute bottom-6 left-6 bg-card rounded-lg p-4 shadow-soft">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-rainbow-green rounded-full animate-pulse"></div>
                  <p className="text-sm font-medium">Live Activities</p>
                </div>
              </div>
            </div>

            {/* Background decorative elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-rainbow-red/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-rainbow-blue/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;