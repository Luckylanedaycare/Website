import { Home, DollarSign, Droplets, Music, Globe, Recycle, Paintbrush, BookOpen, Palette, Activity, Sun, Coffee, Moon, Utensils, Clock, Sparkles, Heart, Shield, Star, Users, Award, Target } from 'lucide-react';

const FacilitiesActivitiesSection = () => {
  const facilities = [
    {
      icon: Clock,
      title: "Full-day & Half-day Care",
      description: "Flexible options to suit your family's needs, ensuring consistent and loving attention throughout the day",
      color: "text-rainbow-blue",
      bgColor: "bg-rainbow-blue/20"
    },
    {
      icon: BookOpen,
      title: "Daily Learning & Play Activities",
      description: "Engaging programs that blend education with fun, fostering cognitive and social development through interactive play",
      color: "text-rainbow-green",
      bgColor: "bg-rainbow-green/20"
    },
    {
      icon: Paintbrush,
      title: "Creative Arts",
      description: "Dedicated spaces for artistic expression, where children explore painting, crafts, and imagination to boost creativity",
      color: "text-rainbow-purple",
      bgColor: "bg-rainbow-purple/20"
    },
    {
      icon: Home,
      title: "Safe Indoor/Outdoor Play Area",
      description: "Secure, well-equipped zones for both indoor and outdoor play, promoting physical health and exploration in a protected setting",
      color: "text-rainbow-orange",
      bgColor: "bg-rainbow-orange/20"
    },
    {
      icon: DollarSign,
      title: "Special Fee Offers",
      description: "Affordable pricing with exclusive discounts to make quality care accessible for every family",
      color: "text-rainbow-pink",
      bgColor: "bg-rainbow-pink/20"
    },
    {
      icon: Shield,
      title: "Hygiene & Safety",
      description: "Strict protocols for cleanliness and health, including regular sanitization and trained staff to maintain a germ-free environment",
      color: "text-rainbow-red",
      bgColor: "bg-rainbow-red/20"
    }
  ];

  const activities = [
    {
      icon: Paintbrush,
      title: "Art & Craft",
      description: "Creative expression through painting, drawing, and hands-on projects",
      color: "text-rainbow-red",
      bgColor: "bg-rainbow-red/20"
    },
    {
      icon: BookOpen,
      title: "Story Time",
      description: "Interactive storytelling sessions that spark imagination and language development",
      color: "text-rainbow-blue",
      bgColor: "bg-rainbow-blue/20"
    },
    {
      icon: Palette,
      title: "Sensory Play",
      description: "Multi-sensory activities that enhance cognitive and motor development",
      color: "text-rainbow-yellow",
      bgColor: "bg-rainbow-yellow/20"
    },
    {
      icon: Activity,
      title: "Physical Activities",
      description: "Age-appropriate exercises and games for healthy physical development",
      color: "text-rainbow-green",
      bgColor: "bg-rainbow-green/20"
    },
    {
      icon: Sun,
      title: "Outdoor Learning",
      description: "Nature-based activities and outdoor exploration experiences",
      color: "text-rainbow-purple",
      bgColor: "bg-rainbow-purple/20"
    },
    {
      icon: Coffee,
      title: "Social Skills",
      description: "Group activities that build communication and teamwork abilities",
      color: "text-rainbow-pink",
      bgColor: "bg-rainbow-pink/20"
    }
  ];

  const uniqueFeatures = [
    {
      icon: Heart,
      title: "Love-Based Learning",
      description: "Every interaction is filled with warmth, care, and genuine love for each child",
      color: "text-rainbow-red",
      bgColor: "bg-rainbow-red/20"
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Comprehensive safety measures and secure environment for peace of mind",
      color: "text-rainbow-blue",
      bgColor: "bg-rainbow-blue/20"
    },
    {
      icon: Star,
      title: "Individual Attention",
      description: "Personalized care and attention to each child's unique needs and development",
      color: "text-rainbow-yellow",
      bgColor: "bg-rainbow-yellow/20"
    },
    {
      icon: Users,
      title: "Family Partnership",
      description: "Strong collaboration with parents to ensure consistent care and development",
      color: "text-rainbow-green",
      bgColor: "bg-rainbow-green/20"
    },
    {
      icon: Award,
      title: "Trusted Excellence",
      description: "Proven track record of quality care and positive child development outcomes",
      color: "text-rainbow-purple",
      bgColor: "bg-rainbow-purple/20"
    },
    {
      icon: Target,
      title: "Holistic Development",
      description: "Focus on emotional, social, physical, and cognitive growth in every activity",
      color: "text-rainbow-pink",
      bgColor: "bg-rainbow-pink/20"
    }
  ];

  const timetable = [
    { time: '9:00 – 9:30 AM', activity: 'Warm Welcome & Arrival', icon: Sun, color: 'text-rainbow-yellow' },
    { time: '9:30 – 10:10 AM', activity: 'Engaging Circle Time with Songs & Stories', icon: BookOpen, color: 'text-rainbow-blue' },
    { time: '10:10 – 10:30 AM', activity: 'Fun Rhymes & Learning Activities (ABC, 123, Colours)', icon: Activity, color: 'text-rainbow-green' },
    { time: '10:30 – 11:00 AM', activity: 'Healthy Snack Time', icon: Coffee, color: 'text-rainbow-orange' },
    { time: '11:00 – 11:45 AM', activity: 'Creative Play & Art Activities', icon: Paintbrush, color: 'text-rainbow-red' },
    { time: '11:45 – 12:15 PM', activity: 'Outdoor Play & Physical Activities', icon: Sun, color: 'text-rainbow-yellow' },
    { time: '12:15 – 1:00 PM', activity: 'Lunch Time', icon: Utensils, color: 'text-rainbow-green' },
    { time: '1:00 – 2:30 PM', activity: 'Quiet Time & Nap', icon: Moon, color: 'text-rainbow-purple' },
    { time: '2:30 – 3:00 PM', activity: 'Wake Up & Refresh', icon: Coffee, color: 'text-rainbow-orange' },
    { time: '3:00 – 3:30 PM', activity: 'Free Play & Social Interaction', icon: Users, color: 'text-rainbow-pink' },
    { time: '3:30 – 4:00 PM', activity: 'Story Time & Group Activities', icon: BookOpen, color: 'text-rainbow-blue' },
    { time: '4:00 – 4:30 PM', activity: 'Evening Snack & Preparation for Home', icon: Coffee, color: 'text-rainbow-orange' },
  ];

  return (
    <section className="w-full py-16 bg-gradient-to-br from-rainbow-blue/5 via-rainbow-purple/5 to-rainbow-pink/5">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Why Choose <span className="text-rainbow">Lucky Lane</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover what makes Lucky Lane the perfect place for your child's growth and development
          </p>
        </div>

        {/* Our Facilities Section */}
        <div className="mb-20">
          <div className="bg-gradient-to-br from-rainbow-purple/15 via-rainbow-pink/10 to-rainbow-purple/5 rounded-3xl p-8 border-2 border-rainbow-purple/30 shadow-lg">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Our <span className="text-rainbow">Facilities</span>
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Designed for comfort, safety, and stimulating learning experiences
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {facilities.map((facility, index) => (
                       <div
                         key={index}
                         className="group p-4 rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-rainbow-purple/50 hover:border-rainbow-purple/90 hover:shadow-2xl hover:scale-110 transition-all duration-500 relative overflow-hidden"
                       >
                           {/* Enhanced animated border effect for facilities */}
                           <div className="absolute inset-0 rounded-2xl bg-white/95 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          {/* Additional sparkle effect for facilities */}
                          <div className="absolute top-2 right-2 w-3 h-3 bg-rainbow-blue/70 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
                          <div className="absolute bottom-2 left-2 w-2 h-2 bg-rainbow-blue/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className={`w-12 h-12 ${facility.bgColor} rounded-2xl flex items-center justify-center mb-3 group-hover:scale-125 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-xl border-2 border-rainbow-blue/20 group-hover:border-rainbow-blue/40`}>
                      <facility.icon className={`w-6 h-6 ${facility.color} group-hover:animate-bounce`} />
                    </div>
                    <h4 className="text-base font-bold mb-2 text-foreground group-hover:text-rainbow-blue group-hover:scale-105 transition-all duration-500">
                      {facility.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground group-hover:scale-105 transition-all duration-500">
                      {facility.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Creative Activities Section */}
        <div className="mb-20">
          <div className="bg-gradient-to-br from-rainbow-purple/15 via-rainbow-pink/10 to-rainbow-purple/5 rounded-3xl p-8 border-2 border-rainbow-purple/30 shadow-lg">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Creative <span className="text-rainbow">Activities</span>
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Engaging programs designed to spark imagination and foster holistic development
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((activity, index) => (
                <div 
                  key={index} 
                  className="group p-4 rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-rainbow-purple/50 hover:border-rainbow-purple/90 hover:shadow-2xl hover:scale-110 transition-all duration-500 relative overflow-hidden"
                >
                   {/* Enhanced animated border effect for creative activities */}
                   <div className="absolute inset-0 rounded-2xl bg-white/95 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  {/* Additional sparkle effect for creativity */}
                  <div className="absolute top-2 right-2 w-3 h-3 bg-rainbow-orange/70 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
                  <div className="absolute bottom-2 left-2 w-2 h-2 bg-rainbow-orange/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className={`w-12 h-12 ${activity.bgColor} rounded-2xl flex items-center justify-center mb-3 group-hover:scale-125 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-xl border-2 border-rainbow-orange/20 group-hover:border-rainbow-orange/40`}>
                      <activity.icon className={`w-6 h-6 ${activity.color} group-hover:animate-bounce`} />
                    </div>
                    <h4 className="text-base font-bold mb-2 text-foreground group-hover:text-rainbow-orange group-hover:scale-105 transition-all duration-500">
                      {activity.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground group-hover:scale-105 transition-all duration-500">
                      {activity.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* What Makes Lucky Lane Unique Section */}
        <div className="mb-20">
          <div className="bg-gradient-to-br from-rainbow-purple/15 via-rainbow-pink/10 to-rainbow-purple/5 rounded-3xl p-8 border-2 border-rainbow-purple/30 shadow-lg">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                What Makes <span className="text-rainbow">Lucky Lane Unique</span>
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Lucky Lane offers innovative, child-led experiences that go beyond the ordinary
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {uniqueFeatures.map((feature, index) => (
                <div 
                  key={index} 
                  className="group p-4 rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-rainbow-purple/50 hover:border-rainbow-purple/90 hover:shadow-2xl hover:scale-110 transition-all duration-500 relative overflow-hidden"
                >
                   {/* Enhanced animated border effect for unique features */}
                   <div className="absolute inset-0 rounded-2xl bg-white/95 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  {/* Additional sparkle effect for unique features */}
                  <div className="absolute top-2 right-2 w-3 h-3 bg-rainbow-green/70 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
                  <div className="absolute bottom-2 left-2 w-2 h-2 bg-rainbow-green/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className={`w-12 h-12 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-3 group-hover:scale-125 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-xl border-2 border-rainbow-green/20 group-hover:border-rainbow-green/40`}>
                      <feature.icon className={`w-6 h-6 ${feature.color} group-hover:animate-bounce`} />
                    </div>
                    <h4 className="text-base font-bold mb-2 text-foreground group-hover:text-rainbow-green group-hover:scale-105 transition-all duration-500">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground group-hover:scale-105 transition-all duration-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Daily Timetable Section */}
        <div className="mb-20">
          <div className="bg-gradient-to-r from-rainbow-orange/10 to-rainbow-orange/5 rounded-3xl p-8 border-2 border-rainbow-orange/20">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Daily <span className="text-rainbow">Timetable</span>
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A well-structured day that balances learning, play, rest, and nutrition for optimal child development
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-rainbow-orange/10 via-rainbow-orange/5 to-rainbow-orange/10 rounded-lg p-6">
                <div className="space-y-3">
                  {timetable.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-white/50 hover:bg-white/70 transition-colors">
                      <div className="flex-shrink-0">
                        <item.icon className={`w-5 h-5 ${item.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm text-foreground">{item.time}</span>
                          <span className="text-sm text-muted-foreground">{item.activity}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-rainbow-blue/10 via-rainbow-purple/10 to-rainbow-pink/10 rounded-2xl p-8 border-2 border-rainbow-blue/30 hover:border-rainbow-blue/50 hover:shadow-xl transition-all duration-300 relative overflow-hidden">
            {/* Animated background effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-rainbow-blue/5 via-rainbow-purple/5 to-rainbow-pink/5 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <Sparkles className="w-12 h-12 text-rainbow-purple mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Ready to Experience Lucky Lane?
              </h3>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                Join our community of happy families and give your child the best start in life
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => {
                    const element = document.querySelector('#admissions');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className="px-8 py-3 bg-rainbow-green text-white font-semibold rounded-xl hover:bg-rainbow-green/90 hover:scale-105 transition-all duration-300 shadow-lg border-2 border-rainbow-green/20 hover:border-rainbow-green/40"
                >
                  Apply Now
                </button>
                <button 
                  onClick={() => window.open('https://wa.me/919052943076', '_blank')}
                  className="px-8 py-3 bg-rainbow-blue text-white font-semibold rounded-xl hover:bg-rainbow-blue/90 hover:scale-105 transition-all duration-300 shadow-lg border-2 border-rainbow-blue/20 hover:border-rainbow-blue/40"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacilitiesActivitiesSection;
