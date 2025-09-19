import { Palette, Music, BookOpen, Sparkles, Globe, Recycle, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const CreativeActivitiesSection = () => {
  const activities = [
    {
      icon: Palette,
      title: 'Art and Craft Sessions',
      description: 'Finger painting and collages inspire creativity and develop fine motor skills',
      color: 'bg-soft-pink',
      iconColor: 'text-rainbow-red',
    },
    {
      icon: Music,
      title: 'Music and Dance Exploration',
      description: 'Songs and movement bring coordination, rhythm, and happiness',
      color: 'bg-soft-blue',
      iconColor: 'text-rainbow-blue',
    },
    {
      icon: BookOpen,
      title: 'Storytelling and Drama Play',
      description: 'Puppets and role-playing grow language skills and empathy',
      color: 'bg-soft-green',
      iconColor: 'text-rainbow-green',
    },
    {
      icon: Sparkles,
      title: 'Sensory Play Adventures',
      description: 'Sand, water, and playdough nurture sensory development and problem-solving',
      color: 'bg-soft-yellow',
      iconColor: 'text-rainbow-yellow',
    },
  ];

  const uniqueFeatures = [
    {
      icon: Palette,
      title: 'Pottery Workshops',
      description: 'Children shape clay figures, boosting motor skills and self-confidence',
      color: 'text-rainbow-orange',
    },
    {
      icon: Globe,
      title: 'Cultural Fusion Story Circles',
      description: 'Global tales paired with crafts like rangoli promote diversity and cultural awareness',
      color: 'text-rainbow-purple',
    },
    {
      icon: Recycle,
      title: 'Eco-Splatter Painting',
      description: 'Art with natural dyes and recycled materials nurtures an eco-friendly mindset',
      color: 'text-rainbow-green',
    },
    {
      icon: Sparkles,
      title: 'Personalized Sensory Boxes',
      description: 'Custom story kits foster emotional intelligence and individual growth',
      color: 'text-rainbow-blue',
    },
    {
      icon: BookOpen,
      title: 'STEAM Discovery Lab',
      description: 'Children explore simple science, technology, engineering, art, and math concepts through playful experiments and building projects, boosting critical thinking and curiosity',
      color: 'text-rainbow-red',
    },
    {
      icon: Heart,
      title: 'Mindful Moments Time',
      description: 'Short, interactive sessions introduce mindfulness, breathing exercises, or simple yoga, helping young children develop self-awareness and emotional regulation',
      color: 'text-rainbow-pink',
    },
  ];

  return (
    <section className="w-full">
      <div className="container mx-auto px-4 py-16">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Creative Activities at <span className="text-rainbow">Lucky Lane</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            At Lucky Lane, we spark imagination and joyful learning for children ages 1.5–5 by weaving 
            creative expression into every day. Our nurturing routine blends art, music, movement, and 
            sensory play in a caring environment where every child's creativity shines.
          </p>
        </div>

        {/* Main Activities */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {activities.map((activity, index) => (
            <Card key={index} className="hover-lift border-0 shadow-soft group">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div className={`${activity.color} p-2 rounded-lg group-hover:scale-110 transition-transform`}>
                    <activity.icon className={`w-5 h-5 ${activity.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold mb-2 text-foreground">{activity.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{activity.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* What Makes Lucky Lane Unique */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              What Makes <span className="text-rainbow">Lucky Lane Unique</span>
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Lucky Lane offers innovative, child-led experiences that go beyond the ordinary
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {uniqueFeatures.map((feature, index) => (
              <Card key={index} className="hover-lift border-0 shadow-soft">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <feature.icon className={`w-5 h-5 ${feature.color} mt-1 flex-shrink-0`} />
                    <div>
                      <h4 className="text-base font-bold mb-2 text-foreground">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default CreativeActivitiesSection;
