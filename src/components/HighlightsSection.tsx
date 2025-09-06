import { Shield, Heart, BookOpen, Users, Clock, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const HighlightsSection = () => {
  const highlights = [
    {
      icon: Shield,
      title: 'Safety First',
      description: 'CCTV monitoring, secure premises, and trained staff ensure your child\'s safety at all times.',
      color: 'bg-soft-blue',
      iconColor: 'text-rainbow-blue',
    },
    {
      icon: Heart,
      title: 'Loving Care',
      description: 'Our experienced caregivers provide individual attention and emotional support to every child.',
      color: 'bg-soft-pink',
      iconColor: 'text-rainbow-red',
    },
    {
      icon: BookOpen,
      title: 'Fun Learning',
      description: 'Play-based curriculum that makes learning enjoyable through stories, games, and creative activities.',
      color: 'bg-soft-green',
      iconColor: 'text-rainbow-green',
    },
  ];

  const features = [
    { icon: Users, text: 'Small Class Sizes (8-10 kids)', color: 'text-rainbow-purple' },
    { icon: Clock, text: 'Flexible Timings (7 AM - 7 PM)', color: 'text-rainbow-orange' },
    { icon: Award, text: 'Qualified Teachers', color: 'text-rainbow-yellow' },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Parents <span className="text-rainbow">Choose Us</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide the perfect environment for your child's growth with our core values of safety, care, and joyful learning.
          </p>
        </div>

        {/* Main Highlights */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {highlights.map((highlight, index) => (
            <Card 
              key={index} 
              className="hover-lift border-0 shadow-soft overflow-hidden group"
            >
              <CardContent className="p-0">
                <div className={`${highlight.color} p-6 text-center`}>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-card rounded-full mb-4 group-hover:scale-110 transition-transform">
                    <highlight.icon className={`w-8 h-8 ${highlight.iconColor}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{highlight.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{highlight.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Features */}
        <div className="bg-soft-yellow rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">What Makes Us Special</h3>
            <p className="text-muted-foreground">Additional benefits that set Lucky Lane apart</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3 bg-card rounded-lg p-4 hover-lift">
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
                <span className="font-medium text-foreground">{feature.text}</span>
              </div>
            ))}
          </div>

          {/* Emergency Contact */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-2 bg-card rounded-full px-6 py-3">
              <div className="w-3 h-3 bg-rainbow-red rounded-full animate-pulse"></div>
              <span className="font-medium text-foreground">24/7 Emergency Contact Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HighlightsSection;