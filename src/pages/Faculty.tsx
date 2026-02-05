import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ExternalLink, Mail, GraduationCap, Filter } from 'lucide-react';

const departments = [
  'All Departments',
  'Computer Science',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Chemical Engineering',
  'IDC School of Design',
  'SJMSOM',
];

export default function Faculty() {
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [showMentorsOnly, setShowMentorsOnly] = useState(false);

  const { data: faculty, isLoading } = useQuery({
    queryKey: ['faculty'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('faculty')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return data;
    },
  });

  const filteredFaculty = faculty?.filter((f) => {
    const deptMatch = selectedDept === 'All Departments' || f.department === selectedDept;
    const mentorMatch = !showMentorsOnly || f.is_mentor;
    return deptMatch && mentorMatch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-12">
          <div className="container">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Faculty & Mentors
              </h1>
              <p className="text-lg text-muted-foreground">
                Connect with professors and industry experts who mentor startups at IIT Bombay.
                Get guidance on technology, business strategy, and scaling your venture.
              </p>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-6 border-b bg-card/50">
          <div className="container">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Filter className="h-4 w-4" />
                <span>Filter:</span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {departments.map((dept) => (
                  <Button
                    key={dept}
                    variant={selectedDept === dept ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedDept(dept)}
                  >
                    {dept}
                  </Button>
                ))}
              </div>

              <div className="ml-auto">
                <Button
                  variant={showMentorsOnly ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setShowMentorsOnly(!showMentorsOnly)}
                >
                  <GraduationCap className="h-4 w-4 mr-1" />
                  Mentors Only
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Faculty Grid */}
        <section className="py-12">
          <div className="container">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i}>
                    <CardHeader className="flex flex-row items-center gap-4">
                      <Skeleton className="h-16 w-16 rounded-full" />
                      <div className="space-y-2">
                        <Skeleton className="h-5 w-32" />
                        <Skeleton className="h-4 w-24" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-2/3" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : filteredFaculty?.length === 0 ? (
              <div className="text-center py-12">
                <GraduationCap className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No faculty found</h3>
                <p className="text-muted-foreground">Try adjusting your filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFaculty?.map((member) => (
                  <Card key={member.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardHeader className="pb-3">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={member.avatar_url || ''} alt={member.name} />
                          <AvatarFallback className="bg-primary/10 text-primary text-lg">
                            {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <CardTitle className="text-lg leading-tight">
                              {member.name}
                            </CardTitle>
                            {member.is_mentor && (
                              <Badge className="bg-secondary text-secondary-foreground shrink-0">
                                Mentor
                              </Badge>
                            )}
                          </div>
                          <CardDescription className="mt-1">
                            {member.designation}
                          </CardDescription>
                          <p className="text-sm text-muted-foreground">
                            {member.department}
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {member.research_areas && member.research_areas.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {member.research_areas.slice(0, 3).map((area) => (
                            <Badge key={area} variant="outline" className="text-xs">
                              {area}
                            </Badge>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex flex-wrap gap-2 pt-2">
                        {member.profile_url && (
                          <Button variant="outline" size="sm" asChild>
                            <a href={member.profile_url} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-1" />
                              Profile
                            </a>
                          </Button>
                        )}
                        {member.email && (
                          <Button variant="ghost" size="sm" asChild>
                            <a href={`mailto:${member.email}`}>
                              <Mail className="h-4 w-4 mr-1" />
                              Contact
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
