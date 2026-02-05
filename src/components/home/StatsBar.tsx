import { Building2, IndianRupee, BookOpen, Users } from 'lucide-react';

const stats = [
  {
    icon: Building2,
    value: '500+',
    label: 'Startups',
    description: 'Founded by IITB alumni & students',
  },
  {
    icon: IndianRupee,
    value: '₹100Cr+',
    label: 'Funding',
    description: 'Raised through ecosystem support',
  },
  {
    icon: BookOpen,
    value: '50+',
    label: 'Programs',
    description: 'Incubation & acceleration programs',
  },
  {
    icon: Users,
    value: '200+',
    label: 'Faculty Mentors',
    description: 'Ready to guide your journey',
  },
];

export function StatsBar() {
  return (
    <section className="py-12 bg-card border-y">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                {stat.value}
              </div>
              <div className="font-medium text-foreground">{stat.label}</div>
              <div className="text-xs text-muted-foreground mt-1 hidden md:block">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
