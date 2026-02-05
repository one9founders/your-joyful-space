import { 
  Banknote, 
  Building2, 
  GraduationCap, 
  FlaskConical, 
  Briefcase, 
  BookOpen, 
  Target, 
  Star,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

const navigationItems = [
  {
    icon: Banknote,
    title: 'Grants & Funding',
    description: 'Explore 20+ funding opportunities from ₹2L to ₹1Cr+',
    href: '/grants',
    count: '20+',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    icon: Building2,
    title: 'Bodies & Organizations',
    description: 'SINE, DSSE, E-Cell, and more ecosystem partners',
    href: '/bodies',
    count: '10+',
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    icon: GraduationCap,
    title: 'Faculty & Mentors',
    description: 'Connect with experts across departments',
    href: '/faculty',
    count: '200+',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: FlaskConical,
    title: 'Research Projects',
    description: 'Discover funded research with commercialization potential',
    href: '/research',
    count: '50+',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Briefcase,
    title: 'Opportunities',
    description: 'Find co-founders, interns, and job openings',
    href: '/opportunities',
    count: '30+',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: BookOpen,
    title: 'Learning Resources',
    description: 'Courses, workshops, and guides for entrepreneurs',
    href: '/resources',
    count: '100+',
    gradient: 'from-rose-500 to-red-500',
  },
  {
    icon: Target,
    title: 'Events & Competitions',
    description: 'Eureka!, hackathons, and networking events',
    href: '/events',
    count: '15+',
    gradient: 'from-teal-500 to-green-500',
  },
  {
    icon: Star,
    title: 'Success Stories',
    description: 'Learn from IITB founders who made it big',
    href: '/stories',
    count: '50+',
    gradient: 'from-yellow-500 to-amber-500',
  },
];

export function NavigationCards() {
  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Explore the Ecosystem
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build, launch, and scale your startup at IIT Bombay
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {navigationItems.map((item) => (
            <Link key={item.title} to={item.href}>
              <Card className="group h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border-0 bg-card">
                <CardContent className="p-0">
                  {/* Gradient header */}
                  <div className={`h-2 bg-gradient-to-r ${item.gradient}`} />
                  
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg`}>
                        <item.icon className="h-6 w-6 text-white" />
                      </div>
                      <span className="text-xs font-medium px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                        {item.count}
                      </span>
                    </div>
                    
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors flex items-center gap-2">
                      {item.title}
                      <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </h3>
                    
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
