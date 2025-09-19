import { Star, Quote, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const ReviewsSection = () => {
  const reviews = [
    {
      name: 'Gowthami',
      rating: 4.9,
      review: 'The safety measures and loving environment at Lucky Lane gave me peace of mind.',
      location: 'Medchal-Malkajgiri',
    },
    {
      name: 'Karthik',
      rating: 4.8,
      review: 'The nurturing environment and dedicated staff at Lucky Lane have transformed my child\'s confidence. I feel completely at ease knowing they\'re in such loving care!',
      location: 'Pragathi Nagar',
    },
    {
      name: 'Ravi Kumar',
      rating: 4.9,
      review: 'Lucky Lane\'s focus on child safety and play-based learning is outstanding. My little one thrives here, and the regular updates give me so much peace of mind!',
      location: 'Mithila Nagar',
    },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < Math.floor(rating)
            ? 'fill-rainbow-yellow text-rainbow-yellow'
            : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <section className="w-full bg-soft-pink">
      <div className="container mx-auto px-4 py-16">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What <span className="text-rainbow">Parents Say</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our parent community has to say about Lucky Lane.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {reviews.map((review, index) => (
            <Card key={index} className="hover-lift border-0 shadow-soft group">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Quote className="w-8 h-8 text-rainbow-blue mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="flex-1">
                    <p className="text-foreground leading-relaxed mb-4 italic">
                      "{review.review}"
                    </p>
                    
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="flex">
                        {renderStars(review.rating)}
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {review.rating}★
                      </Badge>
                    </div>
                    
                    <div>
                      <p className="font-semibold text-foreground">{review.name}</p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3 mr-1" />
                        {review.location}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Overall Rating */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto hover-lift border-0 shadow-soft">
            <CardContent className="p-8">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="flex">
                  {renderStars(4.9)}
                </div>
                <span className="text-2xl font-bold text-foreground">4.9</span>
                <span className="text-muted-foreground">/ 5.0</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Average Rating</h3>
              <p className="text-muted-foreground">
                Based on feedback from 500+ happy families in our community
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 bg-card rounded-full px-8 py-4 shadow-soft">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-rainbow-green rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <span className="text-sm font-medium">Trusted</span>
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

export default ReviewsSection;
