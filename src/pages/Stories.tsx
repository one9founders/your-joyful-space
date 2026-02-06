import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Search, Award, TrendingUp, ExternalLink, Filter } from 'lucide-react';

interface Story {
  id: number;
  title: string;
  slug: string;
  startup_name: string;
  founder_names: string;
  short_description: string;
  cover_image: string | null;
  sector: string;
  funding_raised: string;
  current_status: string;
  is_featured: boolean;
  tags: string[];
}

interface StoriesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Story[];
}

const API_BASE = import.meta.env.VITE_API_URL || window.location.origin;

const sectorColors: Record<string, string> = {
  'Defence & Drones': 'bg-red-100 text-red-800 border-red-200',
  'Consumer Electronics & CleanTech': 'bg-green-100 text-green-800 border-green-200',
  'SaaS & Conversational AI': 'bg-blue-100 text-blue-800 border-blue-200',
  'Mobility & Electric Vehicles': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Cybersecurity': 'bg-purple-100 text-purple-800 border-purple-200',
  'BioTech & HealthTech': 'bg-pink-100 text-pink-800 border-pink-200',
  'Automotive & Mechatronics': 'bg-orange-100 text-orange-800 border-orange-200',
  'Defence & Aerospace': 'bg-red-100 text-red-800 border-red-200',
  'Nanotechnology & Security': 'bg-indigo-100 text-indigo-800 border-indigo-200',
  'Audio Technology & AI': 'bg-cyan-100 text-cyan-800 border-cyan-200',
};

export default function Stories() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState('All');

  const { data, isLoading, error } = useQuery<StoriesResponse>({
    queryKey: ['stories'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/api/stories/`);
      if (!res.ok) throw new Error('Failed to fetch stories');
      return res.json();
    },
  });

  const stories = data?.results || [];

  const sectors = ['All', ...Array.from(new Set(stories.map((s) => s.sector).filter(Boolean)))];

  const filteredStories = stories.filter((story) => {
    const matchesSearch =
      !searchQuery ||
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.startup_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.founder_names.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.short_description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSector = selectedSector === 'All' || story.sector === selectedSector;
    return matchesSearch && matchesSector;
  });

  const featuredStories = filteredStories.filter((s) => s.is_featured);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-12">
          <div className="container">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Success Stories
              </h1>
              <p className="text-lg text-muted-foreground">
                Discover inspiring journeys of startups born at IIT Bombay — from hostel rooms to IPOs,
                from lab research to billion-dollar companies.
              </p>
            </div>
          </div>
        </section>

        <section className="py-6 border-b bg-card/50">
          <div className="container">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="relative flex-1 w-full sm:max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search stories, startups, founders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mr-2">
                  <Filter className="h-4 w-4" />
                  <span>Sector:</span>
                </div>
                {sectors.map((sector) => (
                  <Button
                    key={sector}
                    variant={selectedSector === sector ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedSector(sector)}
                  >
                    {sector}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-1/2 mt-2" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-2/3" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <Award className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">Failed to load stories</h3>
                <p className="text-muted-foreground">Please try again later</p>
              </div>
            ) : filteredStories.length === 0 ? (
              <div className="text-center py-12">
                <Award className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No stories found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filters</p>
              </div>
            ) : (
              <>
                <p className="text-sm text-muted-foreground mb-6">
                  Showing {filteredStories.length} {filteredStories.length === 1 ? 'story' : 'stories'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredStories.map((story) => (
                    <Card
                      key={story.id}
                      className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col"
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <CardTitle className="text-lg leading-tight line-clamp-2">
                              {story.title}
                            </CardTitle>
                            <p className="text-sm font-medium text-primary mt-1">
                              {story.startup_name}
                            </p>
                          </div>
                          {story.is_featured && (
                            <Badge className="bg-amber-100 text-amber-800 border-amber-200 shrink-0">
                              <Award className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          by {story.founder_names}
                        </p>
                      </CardHeader>
                      <CardContent className="space-y-4 flex-1 flex flex-col">
                        <CardDescription className="text-sm line-clamp-3 flex-1">
                          {story.short_description}
                        </CardDescription>

                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Badge
                              variant="outline"
                              className={sectorColors[story.sector] || 'bg-muted text-muted-foreground'}
                            >
                              {story.sector}
                            </Badge>
                          </div>

                          <div className="flex items-center gap-2 text-sm">
                            <TrendingUp className="h-4 w-4 text-green-600 shrink-0" />
                            <span className="text-green-700 font-medium truncate">
                              {story.funding_raised}
                            </span>
                          </div>

                          <p className="text-xs text-muted-foreground line-clamp-1">
                            {story.current_status}
                          </p>

                          {story.tags && story.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {story.tags.slice(0, 4).map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
