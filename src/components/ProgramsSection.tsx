import { Clock, Users, Palette, Music, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import childrenLearning from '@/assets/children-learning.jpg';

const ProgramsSection = () => {
  const programs = [
    {
      title: 'Day Care Program',
      ageGroup: '6 months - 2 years',
      timing: '7:00 AM - 7:00 PM',
      description: 'Complete care for infants and toddlers with feeding, napping, and basic development activities.',
      features: ['Diaper changing', 'Feeding assistance', 'Supervised nap time', 'Basic sensory play'],
      color: 'bg-soft-pink',
      price: '₹8,000/month',
    },
    {
      title: 'Play Group',
      ageGroup: '2 - 3 years',
      timing: '9:00 AM - 12:00 PM',
      description: 'Interactive play-based learning to develop social skills and basic concepts.',
      features: ['Social interaction', 'Motor skill development', 'Creative play', 'Story time'],
      color: 'bg-soft-blue',
      price: '₹6,000/month',
    },
    {
      title: 'Pre-Nursery',
      ageGroup: '3 - 4 years',
      timing: '9:00 AM - 2:00 PM',
      description: 'Structured learning activities preparing children for formal education.',
      features: ['Basic academics', 'Art & craft', 'Music & dance', 'Outdoor activities'],
      color: 'bg-soft-green',
      price: '₹7,000/month',
    },
  ];

  const activities = [
    { icon: Palette, name: 'Art & Craft', color: 'text-rainbow-red' },
    { icon: Music, name: 'Music & Dance', color: 'text-rainbow-blue' },
    { icon: BookOpen, name: 'Story Telling', color: 'text-rainbow-green' },
  ];

  return (
    <section id="programs" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="text-rainbow">Programs & Curriculum</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Age-appropriate programs designed to nurture your child's development at every stage.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {programs.map((program, index) => (
            <Card key={index} className="hover-lift shadow-soft border-0 overflow-hidden">
              <CardHeader className={`${program.color} pb-4`}>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl text-foreground mb-1">{program.title}</CardTitle>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{program.ageGroup}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{program.price}</div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-3 text-sm">
                  <Clock className="w-4 h-4 text-rainbow-orange" />
                  <span className="font-medium">{program.timing}</span>
                </div>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {program.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button className="w-full" variant="outline">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Activities Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-foreground">
              Daily <span className="text-rainbow">Activities & Learning</span>
            </h3>
            
            <div className="space-y-4 mb-6">
              {activities.map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 bg-card rounded-lg p-4 hover-lift">
                  <div className="w-12 h-12 bg-soft-yellow rounded-full flex items-center justify-center">
                    <activity.icon className={`w-6 h-6 ${activity.color}`} />
                  </div>
                  <span className="font-medium text-foreground">{activity.name}</span>
                </div>
              ))}
            </div>

            <div className="bg-soft-blue rounded-lg p-6">
              <h4 className="font-bold text-foreground mb-2">Daily Schedule Includes:</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>• Morning circle time & prayers</p>
                <p>• Healthy snacks & lunch</p>
                <p>• Outdoor play & physical activities</p>
                <p>• Quiet time & rest periods</p>
                <p>• Creative learning sessions</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-colorful">
              <img
                src={childrenLearning}
                alt="Children engaged in learning activities"
                className="w-full h-[400px] object-cover"
              />
              
              {/* Overlay stats */}
              <div className="absolute bottom-4 left-4 right-4 bg-card/95 backdrop-blur-sm rounded-lg p-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">12+</div>
                    <div className="text-xs text-muted-foreground">Daily Activities</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">5:1</div>
                    <div className="text-xs text-muted-foreground">Child to Staff</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">100%</div>
                    <div className="text-xs text-muted-foreground">Fun Learning</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;