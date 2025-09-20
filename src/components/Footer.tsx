import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import AdmissionModal from '@/components/AdmissionModal';

const Footer = () => {
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);
  
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Guidelines', href: '#guidelines' },
  ];

  const policies = [
    { name: 'Food Policy', href: '#guidelines' },
    { name: 'Pickup Policy', href: '#guidelines' },
    { name: 'Safety Policy', href: '#guidelines' },
    { name: 'Communication Policy', href: '#guidelines' },
  ];

  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand & Contact */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-rainbow-red via-rainbow-yellow to-rainbow-blue rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">🧸</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Lucky Lane</h3>
                  <p className="text-sm opacity-80">Early Childhood</p>
                </div>
              </div>
              <p className="text-sm opacity-80 leading-relaxed">
                Safe, Happy & Cared for - Every Single Day. Providing quality daycare and early childhood education in a nurturing environment.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-0.5 text-rainbow-blue" />
                <div className="text-sm">
                  <p className="font-medium">H No. 1166, Ground Floor</p>
                  <p className="opacity-80">Near Mithila Nagar, Pragathi Nagar</p>
                  <p className="opacity-80">Medchal-Malkajgiri, T.S. 500090</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-rainbow-green" />
                <div className="text-sm">
                  <p className="font-medium">9052943076 / 9392243076</p>
                  <p className="opacity-80">WhatsApp: +91 96520 43076</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-rainbow-orange" />
                <p className="text-sm font-medium">sindhura@luckylanedaycare.org</p>
              </div>

              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-rainbow-purple" />
                <div className="text-sm">
                  <p className="font-medium">Monday - Friday</p>
                  <p className="opacity-80">9:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-sm opacity-80 hover:opacity-100 hover:text-rainbow-yellow transition-all"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

          </div>

          {/* Policies */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Policies & Guidelines</h4>
            <ul className="space-y-2">
              {policies.map((policy, index) => (
                <li key={index}>
                  <a 
                    href={policy.href} 
                    className="text-sm opacity-80 hover:opacity-100 hover:text-rainbow-blue transition-all"
                  >
                    {policy.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 p-4 bg-background/10 rounded-lg">
              <h5 className="font-medium text-sm mb-2">Emergency Contact</h5>
              <p className="text-sm opacity-80">24/7 emergency support available for all enrolled children and parents.</p>
            </div>
          </div>

          {/* Social & Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            
            {/* Social Links */}
            <div className="flex space-x-3 mb-6">
              <a 
                href="https://www.facebook.com/profile.php?id=61581258355595" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-rainbow-blue hover:text-white transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/luckylanedaycare/" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-rainbow-red hover:text-white transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://youtube.com/@luckylaneearlychildhood?feature=shared" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-rainbow-green hover:text-white transition-all"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>

            {/* Operating Hours */}
            <div className="bg-background/10 rounded-lg p-4">
              <h5 className="font-medium text-sm mb-3">Operating Hours</h5>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="opacity-80">Monday - Friday</span>
                  <span>9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-80">Saturday</span>
                  <span className="text-rainbow-red">Closed</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-80">Sunday</span>
                  <span className="text-rainbow-red">Closed</span>
                </div>
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="mt-4 space-y-3">
              <Button 
                onClick={() => {
                  const message = "Hi! I'm interested in learning more about Lucky Lane Early Childhood. Could you please provide me with more information about your programs and admission process?";
                  const whatsappUrl = `https://wa.me/919052943076?text=${encodeURIComponent(message)}`;
                  window.open(whatsappUrl, '_blank');
                }}
                className="w-full bg-rainbow-green text-white hover:bg-rainbow-green/90 hover-lift"
              >
                📱 WhatsApp Us
              </Button>
              <Button 
                onClick={() => setIsAdmissionModalOpen(true)}
                className="w-full bg-rainbow-blue text-white hover:bg-rainbow-blue/90 hover-lift"
              >
                <FileText className="w-4 h-4 mr-2" />
                Apply Now
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm opacity-80">
              © 2025 Lucky Lane Early Childhood. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 -ml-2">
              <div className="w-2 h-2 bg-rainbow-green rounded-full animate-pulse"></div>
              <span className="text-xs opacity-80">Trusted & Registered</span>
              <div className="flex items-center space-x-2">
              </div>
            </div>
          </div>
        </div>
      </div>
      <AdmissionModal 
        isOpen={isAdmissionModalOpen} 
        onClose={() => setIsAdmissionModalOpen(false)} 
      />
    </footer>
  );
};

export default Footer;