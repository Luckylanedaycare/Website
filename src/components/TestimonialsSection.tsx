import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import familyImage from '@/assets/family-testimonial.jpg';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Priya & Rajesh Sharma',
      child: 'Aarav (3 years)',
      rating: 5,
      review: 'Lucky Lane has been a blessing for our family. Aarav loves going there every day and has learned so much. The teachers are caring and professional.',
      location: 'Medchal-Malkajgiri',
    },
    {
      name: 'Meera Patel',
      child: 'Diya (2.5 years)',
      rating: 5,
      review: 'The safety measures and loving environment at Lucky Lane gave me complete peace of mind. Diya has become more confident and social.',
      location: 'Pragathi Nagar',
    },
    {
      name: 'Amit & Kavitha Reddy',
      child: 'Arjun (4 years)',
      rating: 5,
      review: 'Excellent daycare with qualified staff. The curriculum is well-structured and our son is well-prepared for school. Highly recommended!',
      location: 'Mithila Nagar',
    },
  ];

  return (
    <section className="py-16 bg-soft-pink">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What <span className="text-rainbow">Parents Say</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our parent community has to say about Lucky Lane.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Testimonials */}
          <div className="space-y-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-soft hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Quote className="w-8 h-8 text-rainbow-blue mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-foreground leading-relaxed mb-4">
                        "{testimonial.review}"
                      </p>
                      
                      <div className="flex items-center space-x-2 mb-2">
                        {[...Array(testimonial.rating)].map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-rainbow-yellow text-rainbow-yellow" />
                        ))}
                      </div>
                      
                      <div>
                        <p className="font-semibold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">Parent of {testimonial.child}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Image & Stats */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-colorful">
              <img
                src={familyImage}
                alt="Happy families at Lucky Lane Daycare"
                className="w-full h-[500px] object-cover"
              />
              
              {/* Overlay with stats */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-1">500+</div>
                    <div className="text-sm opacity-90">Happy Families</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-1">4.9★</div>
                    <div className="text-sm opacity-90">Average Rating</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating review cards */}
            <div className="absolute -top-4 -right-4 bg-card rounded-lg p-4 shadow-soft max-w-48">
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-3 h-3 fill-rainbow-yellow text-rainbow-yellow" />
                  ))}
                </div>
                <span className="text-xs font-medium">5.0</span>
              </div>
              <p className="text-xs text-muted-foreground">
                "Best daycare in the area! Highly recommended."
              </p>
              <p className="text-xs font-medium mt-1">- Sunita M.</p>
            </div>

            <div className="absolute top-1/2 -left-6 bg-card rounded-lg p-3 shadow-soft float-gentle">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-rainbow-green rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">👶</span>
                </div>
                <div>
                  <p className="text-xs font-medium">New Admission</p>
                  <p className="text-xs text-muted-foreground">Today</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 bg-card rounded-full px-8 py-4 shadow-soft">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-rainbow-green rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <span className="text-sm font-medium">Licensed & Certified</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-rainbow-blue rounded-full flex items-center justify-center">
                <span className="text-white text-xs">🛡️</span>
              </div>
              <span className="text-sm font-medium">Child Safety Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-rainbow-red rounded-full flex items-center justify-center">
                <span className="text-white text-xs">❤️</span>
              </div>
              <span className="text-sm font-medium">Parent Approved</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;