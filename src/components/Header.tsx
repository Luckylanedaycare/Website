import { useState } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logoImage from '@/assets/logo.jpg';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigation = (href: string) => {
    // Close mobile menu if open
    setIsMenuOpen(false);
    
    // Navigate to the page
    navigate(href);
    
    // Scroll to top after a short delay to ensure the page has loaded
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Programs', href: '/programs' },
    { name: 'Admissions', href: '/admissions' },
    { name: 'Guidelines', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 w-full bg-card/95 backdrop-blur-sm shadow-soft z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 rounded-full overflow-hidden">
              <img src={logoImage} alt="Lucky Lane Early Childhood Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-rainbow">Lucky Lane Early Childhood</h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.href)}
                className={`text-foreground hover:text-primary transition-colors font-medium ${
                  location.pathname === item.href ? 'text-primary font-semibold' : ''
                }`}
              >
                {item.name}
              </button>
            ))}
            <button onClick={() => handleNavigation('/admissions')}>
              <Button className="bg-rainbow-green hover:bg-rainbow-green/90 text-white font-medium hover:scale-105 transition-all duration-300">
                <FileText className="w-4 h-4 mr-2" />
                Apply Now
              </Button>
            </button>
          </nav>


          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t animate-fade-in">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.href)}
                  className={`text-foreground hover:text-primary transition-colors font-medium py-2 text-left ${
                    location.pathname === item.href ? 'text-primary font-semibold' : ''
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <button onClick={() => handleNavigation('/admissions')}>
                <Button className="bg-rainbow-green hover:bg-rainbow-green/90 text-white font-medium mt-4 w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  Apply Now
                </Button>
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;