import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

// Import images
import artCraftImg from '@/assets/Art & Craft Creative Expression.jpg';
import buildingImg from '@/assets/Building & Construction Play Problem-Solving and Creativity.jpg';
import musicImg from '@/assets/Music & Movement Expressive Arts and Coordination.jpg';
import outdoorImg from '@/assets/Outdoor Learning Nature-Based Activities.jpg';
import physicalImg from '@/assets/Physical Activities Healthy Physical Development.jpg';
import sensoryImg from '@/assets/Sensory Play Cognitive and Motor Development.jpg';
import socialImg from '@/assets/Social Skills Communication and Teamwork.jpg';
import storyImg from '@/assets/Story Time Interactive Storytelling.jpg';
import logoImage from '@/assets/logo.jpg';

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  // Gallery images - showcasing different aspects of our daycare
  const galleryImages = [
    {
      src: artCraftImg,
      alt: 'Children engaged in various art and craft activities',
      title: 'Art & Craft Creative Expression',
      description: 'Children expressing their creativity through painting, drawing, and hands-on craft projects that foster artistic development'
    },
    {
      src: buildingImg,
      alt: 'Children building with blocks and construction toys',
      title: 'Building & Construction Play',
      description: 'Kids developing problem-solving skills and creativity through building blocks, construction toys, and collaborative building activities'
    },
    {
      src: musicImg,
      alt: 'Children participating in music and movement activities',
      title: 'Music & Movement',
      description: 'Children exploring expressive arts and improving coordination through music, dance, and movement activities'
    },
    {
      src: outdoorImg,
      alt: 'Children learning and playing outdoors in nature',
      title: 'Outdoor Learning',
      description: 'Children engaging in nature-based activities and outdoor exploration in our safe and stimulating environment'
    },
    {
      src: physicalImg,
      alt: 'Children participating in physical activities and active play',
      title: 'Physical Activities',
      description: 'Promoting healthy physical development through age-appropriate exercises, active play, and motor skill development'
    },
    {
      src: sensoryImg,
      alt: 'Children engaged in sensory play activities',
      title: 'Sensory Play',
      description: 'Multi-sensory activities designed to enhance cognitive and motor development through hands-on exploration'
    },
    {
      src: socialImg,
      alt: 'Children working together and developing social skills',
      title: 'Social Skills',
      description: 'Group activities that build essential communication, teamwork, and social interaction skills among children'
    },
    {
      src: storyImg,
      alt: 'Children participating in interactive story time',
      title: 'Story Time',
      description: 'Interactive storytelling sessions that spark imagination, language development, and a love for reading'
    }
  ];

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % galleryImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [galleryImages.length]);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? galleryImages.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % galleryImages.length);
  };

  const openModal = (image: string) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage('');
  };

  return (
    <div className="min-h-screen baby-pink-gradient">
      {/* Header */}
      <div className="fixed top-0 w-full bg-card/95 backdrop-blur-sm shadow-soft z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img src={logoImage} alt="Lucky Lane Early Childhood Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-rainbow">Lucky Lane Early Childhood</h1>
              </div>
            </Link>
            <Link to="/">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="pt-24">
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our <span className="text-rainbow">Gallery</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Take a peek into our vibrant learning environment where children grow, learn, and play
              </p>
            </div>

            {/* Main Carousel */}
            <div className="relative max-w-4xl mx-auto mb-8">
              <Card className="overflow-hidden shadow-soft border-0">
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={galleryImages[currentIndex].src}
                      alt={galleryImages[currentIndex].alt}
                      className="w-full h-80 md:h-96 object-cover cursor-pointer hover-scale transition-transform duration-300"
                      onClick={() => openModal(galleryImages[currentIndex].src)}
                    />
                    
                    {/* Overlay with image info */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                      <h3 className="text-white text-xl font-bold mb-2">
                        {galleryImages[currentIndex].title}
                      </h3>
                      <p className="text-white/90 text-sm">
                        {galleryImages[currentIndex].description}
                      </p>
                    </div>

                    {/* Navigation Arrows */}
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg"
                      onClick={goToPrevious}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg"
                      onClick={goToNext}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Dots Indicator */}
              <div className="flex justify-center space-x-2 mt-6">
                {galleryImages.map((_, index) => (
                  <button
                    key={index}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? 'bg-primary scale-125' 
                        : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                    }`}
                    onClick={() => setCurrentIndex(index)}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
              {galleryImages.map((image, index) => (
                <Card 
                  key={index} 
                  className={`cursor-pointer overflow-hidden shadow-soft border-0 transition-all duration-300 ${
                    index === currentIndex 
                      ? 'ring-2 ring-primary scale-105' 
                      : 'hover:scale-105 hover:shadow-lg'
                  }`}
                  onClick={() => setCurrentIndex(index)}
                >
                  <CardContent className="p-0">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-20 object-cover"
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Modal for Full-Size Image */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-full">
            <img
              src={selectedImage}
              alt="Gallery image"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <Button
              variant="outline"
              size="icon"
              className="absolute top-4 right-4 bg-white/90 hover:bg-white"
              onClick={closeModal}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
