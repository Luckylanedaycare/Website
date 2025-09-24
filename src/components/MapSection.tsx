import { MapPin, Navigation, Clock, Phone, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const MapSection = () => {
  const handleMapClick = () => {
    window.open('https://maps.app.goo.gl/jeWxcCyTY6kBiYJW9', '_blank');
  };

  const handleDirectionsClick = () => {
    window.open('https://www.google.com/maps/dir/?api=1&destination=H+No.+1166,+Ground+Floor,+Near+Mithila+Nagar,+Pragathi+Nagar,+Medchal-Malkajgiri,+T.S.+500090', '_blank');
  };

  return (
    <section className="w-full">
      <div className="container mx-auto px-4 py-16">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Find <span className="text-rainbow">Lucky Lane</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Visit us at our convenient location in Medchal-Malkajgiri. We're easily accessible and always happy to welcome you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map Card */}
          <Card className="hover-lift border-0 shadow-soft overflow-hidden">
            <CardHeader className="bg-soft-blue">
              <CardTitle className="text-xl font-bold text-foreground flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-rainbow-blue" />
                Our Location
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {/* Map Placeholder - In a real implementation, you would use Google Maps or similar */}
              <div className="relative h-80 bg-muted/50 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-rainbow-blue mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-foreground mb-2">Interactive Map</h3>
                  <p className="text-muted-foreground mb-4">Click to view our location on Google Maps</p>
                  <Button onClick={handleMapClick} className="warm-gradient text-white">
                    <Navigation className="w-4 h-4 mr-2" />
                    View on Google Maps
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Details */}
          <div className="space-y-6">
            {/* Address Card */}
            <Card className="hover-lift border-0 shadow-soft">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-soft-green rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-rainbow-green" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">Address</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      H No. 1166, Ground Floor<br />
                      Near Mithila Nagar, Pragathi Nagar<br />
                      Medchal-Malkajgiri, T.S. 500090
                    </p>
                    <Button 
                      onClick={handleDirectionsClick}
                      variant="outline" 
                      size="sm" 
                      className="mt-3"
                    >
                      <Navigation className="w-4 h-4 mr-2" />
                      Get Directions
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info Card */}
            <Card className="hover-lift border-0 shadow-soft">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Contact Information</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-rainbow-blue" />
                    <div>
                      <p className="font-medium text-foreground">Phone Numbers</p>
                      <p className="text-sm text-muted-foreground">9052943076 / 9392243076</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-rainbow-orange" />
                    <div>
                      <p className="font-medium text-foreground">Operating Hours</p>
                      <p className="text-sm text-muted-foreground">Monday - Friday: 9:00 AM - 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button 
                onClick={() => {
                  const message = "Hi! I'm interested in learning more about Lucky Lane Early Childhood. Could you please provide me with more information about your programs and admission process?";
                  const whatsappUrl = `https://wa.me/919052943076?text=${encodeURIComponent(message)}`;
                  window.open(whatsappUrl, '_blank');
                }}
                className="warm-gradient text-white hover-lift"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
              <Button 
                onClick={() => {
                  // For mobile devices, this will open the phone dialer with the number pre-filled
                  window.location.href = 'tel:+919052943076';
                }}
                variant="outline"
                className="hover-lift"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
