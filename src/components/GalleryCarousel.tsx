import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const GalleryCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  // Gallery images - showcasing different aspects of our daycare
  const galleryImages = [
    {
      src: '/src/assets/hero-children.jpg',
      alt: 'Children playing and learning together',
      title: 'Learning Together',
      description: 'Children engaged in collaborative learning activities'
    },
    {
      src: '/src/assets/children-learning.jpg',
      alt: 'Children in learning environment',
      title: 'Active Learning',
      description: 'Students participating in hands-on educational activities'
    },
    {
      src: '/src/assets/family-testimonial.jpg',
      alt: 'Happy family with children',
      title: 'Family Moments',
      description: 'Celebrating special moments with our Lucky Lane families'
    },
    {
      src: '/src/assets/gallery-1.jpg',
      alt: 'Creative activities and art projects',
      title: 'Creative Expression',
      description: 'Children exploring their artistic and creative potential'
    },
    {
      src: '/src/assets/gallery-2.jpg',
      alt: 'Outdoor play and physical activities',
      title: 'Outdoor Adventures',
      description: 'Fun outdoor activities and fresh air play'
    },
    {
      src: '/src/assets/gallery-3.jpg',
      alt: 'Group activities and social learning',
      title: 'Team Building',
      description: 'Building social skills through group activities'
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
    <section id="gallery" className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Our <span className="text-rainbow">Gallery</span>
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            Take a peek into our vibrant learning environment and see the joy of discovery in action
          </p>
        </div>

        {/* Main Carousel */}
        <div className="relative max-w-3xl mx-auto mb-6">
          <Card className="overflow-hidden shadow-soft border-0">
            <CardContent className="p-0">
              <div className="relative">
                <img
                  src={galleryImages[currentIndex].src}
                  alt={galleryImages[currentIndex].alt}
                  className="w-full h-64 md:h-80 object-cover cursor-pointer hover-scale transition-transform duration-300"
                  onClick={() => openModal(galleryImages[currentIndex].src)}
                />
                
                {/* Overlay with image info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white text-lg font-bold mb-1">
                    {galleryImages[currentIndex].title}
                  </h3>
                  <p className="text-white/90 text-xs">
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
          <div className="flex justify-center space-x-2 mt-4">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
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
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 max-w-3xl mx-auto">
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
                  className="w-full h-16 object-cover"
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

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
    </section>
  );
};

export default GalleryCarousel;
