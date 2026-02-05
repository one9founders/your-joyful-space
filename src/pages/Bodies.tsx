import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ExternalLink, Mail, Building2 } from 'lucide-react';

const typeColors: Record<string, string> = {
  'Incubator': 'bg-stage-launching/10 text-stage-launching border-stage-launching/20',
  'Academic Program': 'bg-stage-ideation/10 text-stage-ideation border-stage-ideation/20',
  'Student Body': 'bg-stage-building/10 text-stage-building border-stage-building/20',
  'Research Center': 'bg-accent/10 text-accent-foreground border-accent/20',
  'Makerspace': 'bg-stage-scaling/10 text-stage-scaling border-stage-scaling/20',
  'Institute Office': 'bg-muted text-muted-foreground border-muted',
  'Alumni Network': 'bg-stage-giving-back/10 text-stage-giving-back border-stage-giving-back/20',
};

export default function Bodies() {
  const { data: bodies, isLoading } = useQuery({
    queryKey: ['ecosystem-bodies'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('ecosystem_bodies')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return data;
    },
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
                Ecosystem Bodies & Organizations
              </h1>
              <p className="text-lg text-muted-foreground">
                Discover the key organizations powering IIT Bombay's startup ecosystem. 
                From incubators to student bodies, find the right support for your journey.
              </p>
            </div>
          </div>
        </section>

        {/* Bodies Grid */}
        <section className="py-12">
          <div className="container">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <Skeleton className="h-12 w-12 rounded-xl" />
                      <Skeleton className="h-6 w-3/4 mt-3" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-2/3" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bodies?.map((body) => (
                  <Card key={body.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                          <Building2 className="h-6 w-6 text-primary" />
                        </div>
                        <Badge 
                          variant="outline" 
                          className={typeColors[body.type || ''] || 'bg-muted text-muted-foreground'}
                        >
                          {body.type}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl mt-3">
                        {body.acronym && (
                          <span className="text-primary">{body.acronym}</span>
                        )}
                        {body.acronym && ' - '}
                        {body.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <CardDescription className="text-sm line-clamp-3">
                        {body.description}
                      </CardDescription>
                      
                      <div className="flex flex-wrap gap-2 pt-2">
                        {body.website_url && (
                          <Button variant="outline" size="sm" asChild>
                            <a href={body.website_url} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-1" />
                              Website
                            </a>
                          </Button>
                        )}
                        {body.contact_email && (
                          <Button variant="ghost" size="sm" asChild>
                            <a href={`mailto:${body.contact_email}`}>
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
