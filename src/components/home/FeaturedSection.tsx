import { Clock, TrendingUp, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

// Mock data for featured content
const upcomingDeadlines = [
  {
    id: '1',
    name: 'NIDHI-PRAYAS',
    provider: 'DST',
    deadline: '2026-03-15',
    amount: '₹10L',
  },
  {
    id: '2',
    name: 'BIRAC BIG',
    provider: 'BIRAC',
    deadline: '2026-03-01',
    amount: '₹50L',
  },
  {
    id: '3',
    name: 'SINE Seed Fund',
    provider: 'SINE',
    deadline: '2026-02-28',
    amount: '₹25L',
  },
];

const successStories = [
  {
    id: '1',
    company: 'Ather Energy',
    founder: 'Tarun Mehta',
    batch: '2012',
    description: 'Electric vehicle pioneer, now valued at $1B+',
  },
  {
    id: '2',
    company: 'Razorpay',
    founder: 'Harshil Mathur',
    batch: '2013',
    description: 'India\'s leading payment gateway',
  },
];

const trendingResources = [
  {
    id: '1',
    title: 'How to Apply for NIDHI-PRAYAS',
    type: 'Guide',
    views: 1250,
  },
  {
    id: '2',
    title: 'Company Registration 101',
    type: 'Course',
    views: 980,
  },
  {
    id: '3',
    title: 'Pitching to VCs Masterclass',
    type: 'Video',
    views: 756,
  },
];

function getDaysUntil(dateStr: string): number {
  const today = new Date();
  const deadline = new Date(dateStr);
  const diffTime = deadline.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function FeaturedSection() {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Deadlines */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Clock className="h-5 w-5 text-destructive" />
                Upcoming Deadlines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingDeadlines.map((grant) => {
                const daysLeft = getDaysUntil(grant.deadline);
                return (
                  <Link 
                    key={grant.id} 
                    to={`/grants/${grant.id}`}
                    className="block p-3 rounded-lg hover:bg-secondary transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium">{grant.name}</h4>
                        <p className="text-sm text-muted-foreground">{grant.provider}</p>
                      </div>
                      <div className="text-right">
                        <Badge 
                          variant={daysLeft <= 7 ? 'destructive' : 'secondary'}
                          className="mb-1"
                        >
                          {daysLeft} days left
                        </Badge>
                        <p className="text-sm font-medium text-accent">{grant.amount}</p>
                      </div>
                    </div>
                  </Link>
                );
              })}
              <Link 
                to="/grants" 
                className="block text-center text-sm text-primary hover:underline pt-2"
              >
                View all grants →
              </Link>
            </CardContent>
          </Card>

          {/* Success Stories */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Award className="h-5 w-5 text-accent" />
                Success Stories
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {successStories.map((story) => (
                <Link 
                  key={story.id} 
                  to={`/stories/${story.id}`}
                  className="block p-3 rounded-lg hover:bg-secondary transition-colors"
                >
                  <h4 className="font-medium">{story.company}</h4>
                  <p className="text-sm text-muted-foreground">
                    {story.founder} ({story.batch})
                  </p>
                  <p className="text-sm mt-1">{story.description}</p>
                </Link>
              ))}
              <Link 
                to="/stories" 
                className="block text-center text-sm text-primary hover:underline pt-2"
              >
                Read more stories →
              </Link>
            </CardContent>
          </Card>

          {/* Trending Resources */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="h-5 w-5 text-stage-launching" />
                Trending Resources
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {trendingResources.map((resource, index) => (
                <Link 
                  key={resource.id} 
                  to={`/resources/${resource.id}`}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary transition-colors"
                >
                  <span className="text-2xl font-bold text-muted-foreground/50">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{resource.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {resource.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {resource.views} views
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
              <Link 
                to="/resources" 
                className="block text-center text-sm text-primary hover:underline pt-2"
              >
                Explore all resources →
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
