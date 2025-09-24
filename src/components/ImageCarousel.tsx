import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Import images
import artCraftImg from '@/assets/Art & Craft Creative Expression.jpg';
import buildingImg from '@/assets/Building & Construction Play Problem-Solving and Creativity.jpg';
import musicImg from '@/assets/Music & Movement Expressive Arts and Coordination.jpg';
import outdoorImg from '@/assets/Outdoor Learning Nature-Based Activities.jpg';
import physicalImg from '@/assets/Physical Activities Healthy Physical Development.jpg';
import sensoryImg from '@/assets/Sensory Play Cognitive and Motor Development.jpg';
import socialImg from '@/assets/Social Skills Communication and Teamwork.jpg';
import storyImg from '@/assets/Story Time Interactive Storytelling.jpg';

const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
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

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-rainbow">Gallery</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Take a peek into our vibrant learning environment where children grow, learn, and play
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Carousel Container */}
          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {images.map((image, index) => (
                <div key={index} className="w-full flex-shrink-0 relative">
                  <div className="relative h-[500px] md:h-[600px]">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Content */}
                    <div className="absolute bottom-8 left-8 right-8 text-white">
                      <h3 className="text-3xl md:text-4xl font-bold mb-2">{image.title}</h3>
                      <p className="text-lg opacity-90">{image.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <Button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white border-0 rounded-full w-12 h-12"
              size="sm"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            <Button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white border-0 rounded-full w-12 h-12"
              size="sm"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-rainbow-blue w-8' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageCarousel;
