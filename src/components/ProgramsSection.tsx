import { Clock, Users, Palette, Music, BookOpen, Heart, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import childrenLearning from '@/assets/children-learning.jpg';

const ProgramsSection = () => {
  const programs = [
    {
      title: 'Day Care Program',
      ageGroup: '1.5 - 5 years',
      timing: '9:00 AM - 5:00 PM (Monday - Friday)',
      description: 'Our Day Care Program offers a vibrant, age-appropriate introduction to early learning, where curious young minds aged 1.5 to 5 years explore through joyful, structured play that sparks creativity and builds social skills.',
      features: [
        'Sensory play and hands-on activities that encourage discovery and imagination',
        'Interactive storytelling and drama to develop language and confidence',
        'Music, dance, and movement to build coordination and self-expression',
        'Basic concept-building like colors, shapes, and numbers, laying strong early foundations',
        'Small group sizes, individual attention, and loving guidance from qualified caregivers',
        'Safe, secure, and joyful environment for learning through play'
      ],
      color: 'bg-soft-pink'
    },
    {
      title: 'Play Group Program',
      ageGroup: '2 - 5 years',
      timing: '9:00 AM - 5:00 PM (Monday - Friday)',
      description: 'Our Play Group Program is a comprehensive early learning experience designed to nurture social interaction, motor skill development, and creative expression—laying a strong foundation for the next steps in education.',
      features: [
        'Group play and collaborative activities that build friendships and teamwork',
        'Fine motor exercises to strengthen coordination and independence',
        'Imaginative art and craft projects that encourage creativity and self-expression',
        'Structured learning moments introducing early concepts in a playful way',
        'Caring teachers and caregivers in a supportive and loving environment',
        'Children grow in confidence, curiosity, and joy—well-prepared for future learning'
      ],
      color: 'bg-soft-blue'
    }
  ];

  const activities = [
    { icon: Palette, name: 'Art & Craft', color: 'text-rainbow-red' },
    { icon: Music, name: 'Music & Dance', color: 'text-rainbow-blue' },
    { icon: BookOpen, name: 'Story Telling', color: 'text-rainbow-green' },
  ];

  return (
    <section id="programs" className="w-full">
      <div className="container mx-auto px-4 py-16">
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
        <div className="grid lg:grid-cols-2 gap-6 mb-16">
          {programs.map((program, index) => (
            <Card key={index} className={`hover-lift shadow-soft border-0 overflow-hidden slide-in-${index % 2 === 0 ? 'left' : 'right'}`}>
              <CardHeader className={`${program.color} pb-4`}>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl text-foreground mb-2">{program.title}</CardTitle>
                    <div className="flex items-center space-x-2 text-base text-muted-foreground">
                      <Users className="w-5 h-5" />
                      <span className="font-medium">{program.ageGroup}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary">&nbsp;</div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-3 text-sm">
                  <Clock className="w-4 h-4 text-rainbow-orange" />
                  <span className="font-semibold text-foreground">{program.timing}</span>
                </div>
                
                <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
                  {program.description}
                </p>
                
                <ul className="space-y-2 mb-4">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Activities Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h3 className="text-3xl font-bold mb-8 text-foreground">
              Daily <span className="text-rainbow">Activities & Learning</span>
            </h3>
            
            <div className="space-y-6 mb-8">
              {activities.map((activity, index) => (
                <div key={index} className="flex items-center space-x-6 bg-card rounded-xl p-6 hover-lift shadow-soft">
                  <div className="w-16 h-16 bg-soft-yellow rounded-full flex items-center justify-center">
                    <activity.icon className={`w-8 h-8 ${activity.color}`} />
                  </div>
                  <div>
                    <span className="font-bold text-lg text-foreground">{activity.name}</span>
                    <p className="text-sm text-muted-foreground mt-1">Interactive learning through creative expression</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-soft-blue rounded-xl p-8 shadow-soft">
              <h4 className="font-bold text-xl text-foreground mb-4">Daily Schedule Includes:</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-rainbow-blue rounded-full"></div>
                    <span className="text-foreground">Morning circle time & prayers</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-rainbow-green rounded-full"></div>
                    <span className="text-foreground">Healthy snacks & lunch</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-rainbow-yellow rounded-full"></div>
                    <span className="text-foreground">Outdoor play & physical activities</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-rainbow-purple rounded-full"></div>
                    <span className="text-foreground">Quiet time & rest periods</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-rainbow-red rounded-full"></div>
                    <span className="text-foreground">Creative learning sessions</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-rainbow-orange rounded-full"></div>
                    <span className="text-foreground">Story time & music</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-colorful">
              <img
                src={childrenLearning}
                alt="Children engaged in learning activities"
                className="w-full h-[500px] object-cover"
              />
              
              {/* Overlay stats */}
              <div className="absolute bottom-6 left-6 right-6 bg-card/95 backdrop-blur-sm rounded-xl p-6">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary">15+</div>
                    <div className="text-sm text-muted-foreground font-medium">Daily Activities</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">5:1</div>
                    <div className="text-sm text-muted-foreground font-medium">Child to Staff</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">100%</div>
                    <div className="text-sm text-muted-foreground font-medium">Fun Learning</div>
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