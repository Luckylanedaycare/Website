import { Shield, Heart, BookOpen, Users, Award, Clock, Star, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const WhatMakesSpecialSection = () => {
  const specialFeatures = [
    {
      icon: Shield,
      title: 'Safety Policies',
      description: 'CCTV monitoring and trained staff ensure a secure environment',
      color: 'bg-soft-blue',
      iconColor: 'text-rainbow-blue',
    },
    {
      icon: Heart,
      title: 'Safe & Caring Environment',
      description: 'Your child\'s safety and happiness are our top priority',
      color: 'bg-soft-pink',
      iconColor: 'text-rainbow-red',
    },
    {
      icon: BookOpen,
      title: 'Learning Through Play',
      description: 'Fun, hands-on activities to boost creativity and curiosity',
      color: 'bg-soft-green',
      iconColor: 'text-rainbow-green',
    },
    {
      icon: Users,
      title: 'Qualified & Loving Staff',
      description: 'Experienced teachers offering warmth and patience',
      color: 'bg-soft-yellow',
      iconColor: 'text-rainbow-yellow',
    },
    {
      icon: Star,
      title: 'Personal Attention',
      description: 'Small group sizes for individual care',
      color: 'bg-soft-purple',
      iconColor: 'text-rainbow-purple',
    },
    {
      icon: Clock,
      title: 'Balanced Daily Routine',
      description: 'Playtime, learning, rest, and social interaction',
      color: 'bg-soft-orange',
      iconColor: 'text-rainbow-orange',
    },
    {
      icon: Heart,
      title: 'Strong Parent Partnership',
      description: 'Regular updates on your child\'s progress',
      color: 'bg-soft-pink',
      iconColor: 'text-rainbow-red',
    },
    {
      icon: Shield,
      title: 'Health Guidelines',
      description: 'Inform us of medications or illnesses in advance',
      color: 'bg-soft-blue',
      iconColor: 'text-rainbow-blue',
    },
  ];

  const highlights = [
    'CCTV monitoring and trained staff ensure a secure environment',
    'Your child\'s safety and happiness are our top priority',
    'Fun, hands-on activities to boost creativity and curiosity',
    'Experienced teachers offering warmth and patience',
    'Small group sizes for individual care',
    'Playtime, learning, rest, and social interaction',
    'Regular updates on your child\'s progress',
    'Inform us of medications or illnesses in advance',
  ];

  return (
    <section className="w-full">
      <div className="container mx-auto px-4 py-16">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Makes <span className="text-rainbow">Us Special</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the unique features and benefits that set Lucky Lane apart from other daycare centers
          </p>
        </div>

        {/* Special Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {specialFeatures.map((feature, index) => (
            <Card key={index} className="hover-lift border-0 shadow-soft group">
              <CardContent className="p-4 text-center">
                <div className={`${feature.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>
                <h3 className="text-base font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Highlights Section */}
        <Card className="hover-lift border-0 shadow-soft">
          <CardContent className="p-6">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-foreground mb-3">
                Why Parents Choose <span className="text-rainbow">Lucky Lane</span>
              </h3>
              <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
                Our commitment to excellence and child development makes us the preferred choice for families
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                {highlights.slice(0, 4).map((highlight, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-rainbow-green mt-1 flex-shrink-0" />
                    <span className="text-sm text-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                {highlights.slice(4, 8).map((highlight, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-rainbow-green mt-1 flex-shrink-0" />
                    <span className="text-sm text-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Trust Badges */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-6 bg-card rounded-2xl px-8 py-6 shadow-soft">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-rainbow-green rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">✓</span>
              </div>
              <span className="font-medium text-foreground">Trusted</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-rainbow-blue rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">🛡️</span>
              </div>
              <span className="font-medium text-foreground">Child Safety Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-rainbow-red rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">❤️</span>
              </div>
              <span className="font-medium text-foreground">Parent Approved</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-rainbow-yellow rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">⭐</span>
              </div>
              <span className="font-medium text-foreground">4.9★ Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatMakesSpecialSection;
