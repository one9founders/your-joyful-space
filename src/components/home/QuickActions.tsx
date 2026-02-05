import { Lightbulb, Banknote, Users, GraduationCap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

const quickActions = [
  {
    icon: Lightbulb,
    title: 'I have an idea',
    description: 'Find resources to validate and develop your startup idea',
    href: '/journey?stage=ideation',
    color: 'text-stage-ideation',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Banknote,
    title: 'I need funding',
    description: 'Explore grants, seed funds, and investment opportunities',
    href: '/grants',
    color: 'text-accent',
    bgColor: 'bg-amber-50',
  },
  {
    icon: Users,
    title: 'I need a team',
    description: 'Connect with co-founders, interns, and collaborators',
    href: '/opportunities',
    color: 'text-stage-launching',
    bgColor: 'bg-green-50',
  },
  {
    icon: GraduationCap,
    title: 'I need mentorship',
    description: 'Get guidance from experienced faculty and founders',
    href: '/faculty',
    color: 'text-primary',
    bgColor: 'bg-blue-50',
  },
];

export function QuickActions() {
  return (
    <section className="py-10 bg-secondary/50">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link key={action.title} to={action.href}>
              <Card className="group h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 bg-card">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-xl ${action.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <action.icon className={`h-6 w-6 ${action.color}`} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {action.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
