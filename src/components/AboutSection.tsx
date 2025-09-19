import { Target, Award, Heart, Eye, Sparkles, Users, Home, Star } from 'lucide-react';

const AboutSection = () => {
  const missionVision = [
    {
      icon: Heart,
      title: "Our Mission",
      description: "Our mission is to care for every child as tenderly as a parent would—with love, patience, and joy. We create a second home where children feel safe, cherished, and free to explore, play, and grow. By embracing each child's unique sparkle and walking hand-in-hand with families, we nurture hearts as much as we nurture minds.",
      color: "text-rainbow-red",
      bgColor: "bg-rainbow-red/20",
      themeColor: "rainbow-red"
    },
    {
      icon: Eye,
      title: "Our Vision", 
      description: "Our vision is to see children bloom into happy, confident, and kind individuals, surrounded by love and encouragement. We dream of being a place where parents find trust, children find comfort, and together we build a brighter tomorrow. With every smile and every hug, we shape a world where learning grows from love.",
      color: "text-rainbow-blue",
      bgColor: "bg-rainbow-blue/20",
      themeColor: "rainbow-blue"
    }
  ];

  return (
    <section id="about" className="w-full">
      <div className="container mx-auto px-4 py-16">
        {/* Main Header */}

        {/* Mission & Vision Section */}
        <div className="mb-20">
          <div className="bg-gradient-to-br from-rainbow-purple/15 via-rainbow-pink/10 to-rainbow-purple/5 rounded-3xl p-8 border-2 border-rainbow-purple/30 shadow-lg">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                About <span className="text-rainbow">Lucky Lane</span>
              </h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                At Lucky Lane Early Childhood, we believe every child deserves a nurturing environment where they can grow, learn, and thrive. Our mission is to provide exceptional care and education that lays the foundation for a lifetime of success.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {missionVision.map((item, index) => (
                <div 
                  key={index} 
                  className="group p-6 rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-rainbow-purple/50 hover:border-rainbow-purple/90 hover:shadow-2xl hover:scale-110 transition-all duration-500 relative overflow-hidden"
                >
                  {/* Enhanced animated border effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-rainbow-pink/30 via-rainbow-pink/20 to-rainbow-pink/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  {/* Additional sparkle effect */}
                  <div className="absolute top-3 right-3 w-4 h-4 bg-rainbow-pink/70 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
                  <div className="absolute bottom-3 left-3 w-3 h-3 bg-rainbow-pink/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className={`w-16 h-16 ${item.bgColor} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-125 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-xl border-2 border-rainbow-pink/20 group-hover:border-rainbow-pink/40`}>
                      <item.icon className={`w-8 h-8 ${item.color} group-hover:animate-bounce`} />
                    </div>
                    <h4 className="text-xl font-bold mb-3 text-foreground group-hover:text-rainbow-pink group-hover:scale-105 transition-all duration-500">
                      {item.title}
                    </h4>
                    <p className="text-base text-muted-foreground leading-relaxed group-hover:text-foreground group-hover:scale-105 transition-all duration-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;