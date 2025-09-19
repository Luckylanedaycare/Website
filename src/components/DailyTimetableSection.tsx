import { Clock, Sun, Coffee, BookOpen, Utensils, Moon, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const DailyTimetableSection = () => {
  const timetable = [
    { time: '9:00 – 9:30 AM', activity: 'Warm Welcome & Arrival', icon: Sun, color: 'text-rainbow-yellow' },
    { time: '9:30 – 10:10 AM', activity: 'Engaging Circle Time with Songs & Stories', icon: BookOpen, color: 'text-rainbow-blue' },
    { time: '10:10 – 10:30 AM', activity: 'Fun Rhymes & Learning Activities (ABC, 123, Colours)', icon: Activity, color: 'text-rainbow-green' },
    { time: '10:30 – 11:00 AM', activity: 'Healthy Snack Time', icon: Coffee, color: 'text-rainbow-orange' },
    { time: '11:00 – 12:30 PM', activity: 'Interactive Story Time, Creative Activities, Reading, & Sensory Play', icon: BookOpen, color: 'text-rainbow-purple' },
    { time: '12:30 – 1:30 PM', activity: 'Nutritious Lunch Time', icon: Utensils, color: 'text-rainbow-red' },
    { time: '1:30 – 3:30 PM', activity: 'Relaxing Quiet Time & Comfortable Nap Period', icon: Moon, color: 'text-rainbow-blue' },
    { time: '3:30 – 4:15 PM', activity: 'Refreshing Afternoon Snack Time', icon: Coffee, color: 'text-rainbow-orange' },
    { time: '4:15 – 5:00 PM', activity: 'Outdoor Adventure or Free Play & Joyful Pick-Up', icon: Activity, color: 'text-rainbow-green' },
  ];

  return (
    <section className="w-full bg-gradient-to-br from-rainbow-blue/10 via-rainbow-purple/10 to-rainbow-pink/10">
      <div className="container mx-auto px-4 py-16">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Daily <span className="text-rainbow">Timetable</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A well-structured day that balances learning, play, rest, and nutrition for optimal child development
          </p>
        </div>

        {/* Timetable Table */}
        <Card className="hover-lift border-0 shadow-lg overflow-hidden bg-gradient-to-br from-rainbow-blue/5 to-rainbow-pink/5">
          <CardHeader className="bg-gradient-to-r from-rainbow-blue/30 via-rainbow-purple/30 to-rainbow-blue/30">
            <CardTitle className="text-center text-xl font-bold text-foreground flex items-center justify-center">
              <Clock className="w-6 h-6 mr-2 text-rainbow-blue" />
              Our Daily Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gradient-to-r from-rainbow-blue/20 via-rainbow-purple/20 to-rainbow-pink/20">
                    <TableHead className="w-1/4 font-bold text-sm text-foreground text-center py-3">Time</TableHead>
                    <TableHead className="w-3/4 font-bold text-sm text-foreground text-center py-3">Activity</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {timetable.map((item, index) => (
                    <TableRow key={index} className={`hover:bg-gradient-to-r hover:from-rainbow-blue/10 hover:to-rainbow-pink/10 transition-colors border-b border-rainbow-blue/20 ${index % 2 === 0 ? 'bg-rainbow-blue/5' : 'bg-rainbow-pink/5'}`}>
                      <TableCell className="font-semibold text-foreground text-center py-3">
                        <div className="flex items-center justify-center space-x-2">
                          <item.icon className={`w-4 h-4 ${item.color}`} />
                          <span className="text-sm">{item.time}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-foreground text-center py-3 text-sm">
                        {item.activity}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Additional Info */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <div className="group p-4 rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-rainbow-green/50 hover:border-rainbow-green/90 hover:shadow-2xl hover:scale-110 transition-all duration-500 relative overflow-hidden">
            {/* Enhanced animated border effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-rainbow-green/30 via-rainbow-blue/20 to-rainbow-green/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            {/* Additional sparkle effect */}
            <div className="absolute top-2 right-2 w-3 h-3 bg-rainbow-green/70 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
            <div className="absolute bottom-2 left-2 w-2 h-2 bg-rainbow-blue/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500"></div>
            
            <div className="relative z-10 text-center">
              <div className="w-10 h-10 bg-gradient-to-br from-rainbow-green to-rainbow-blue rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-125 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-xl border-2 border-rainbow-green/20 group-hover:border-rainbow-green/40">
                <Sun className="w-5 h-5 text-white group-hover:animate-bounce" />
              </div>
              <h3 className="font-bold text-foreground mb-2 text-sm group-hover:text-rainbow-green group-hover:scale-105 transition-all duration-500">Flexible Timing</h3>
              <p className="text-xs text-foreground group-hover:text-foreground group-hover:scale-105 transition-all duration-500">
                We understand every family's needs are different. Contact us for custom timing options.
              </p>
            </div>
          </div>

          <div className="group p-4 rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-rainbow-green/50 hover:border-rainbow-green/90 hover:shadow-2xl hover:scale-110 transition-all duration-500 relative overflow-hidden">
            {/* Enhanced animated border effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-rainbow-green/30 via-rainbow-blue/20 to-rainbow-green/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            {/* Additional sparkle effect */}
            <div className="absolute top-2 right-2 w-3 h-3 bg-rainbow-green/70 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
            <div className="absolute bottom-2 left-2 w-2 h-2 bg-rainbow-blue/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500"></div>
            
            <div className="relative z-10 text-center">
              <div className="w-10 h-10 bg-gradient-to-br from-rainbow-pink to-rainbow-red rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-125 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-xl border-2 border-rainbow-green/20 group-hover:border-rainbow-green/40">
                <Activity className="w-5 h-5 text-white group-hover:animate-bounce" />
              </div>
              <h3 className="font-bold text-foreground mb-2 text-sm group-hover:text-rainbow-green group-hover:scale-105 transition-all duration-500">Balanced Activities</h3>
              <p className="text-xs text-foreground group-hover:text-foreground group-hover:scale-105 transition-all duration-500">
                Each day includes learning, play, rest, and nutrition for healthy development.
              </p>
            </div>
          </div>

          <div className="group p-4 rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-rainbow-green/50 hover:border-rainbow-green/90 hover:shadow-2xl hover:scale-110 transition-all duration-500 relative overflow-hidden">
            {/* Enhanced animated border effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-rainbow-green/30 via-rainbow-blue/20 to-rainbow-green/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            {/* Additional sparkle effect */}
            <div className="absolute top-2 right-2 w-3 h-3 bg-rainbow-green/70 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
            <div className="absolute bottom-2 left-2 w-2 h-2 bg-rainbow-blue/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500"></div>
            
            <div className="relative z-10 text-center">
              <div className="w-10 h-10 bg-gradient-to-br from-rainbow-yellow to-rainbow-orange rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-125 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-xl border-2 border-rainbow-green/20 group-hover:border-rainbow-green/40">
                <Clock className="w-5 h-5 text-white group-hover:animate-bounce" />
              </div>
              <h3 className="font-bold text-foreground mb-2 text-sm group-hover:text-rainbow-green group-hover:scale-105 transition-all duration-500">Consistent Routine</h3>
              <p className="text-xs text-foreground group-hover:text-foreground group-hover:scale-105 transition-all duration-500">
                Regular schedules help children feel secure and develop good habits.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DailyTimetableSection;
