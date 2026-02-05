import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, Filter, X } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { grantsData } from '@/data/grants';
import { formatAmount } from '@/types/database';

// Mock data for other searchable items
const mockPrograms = [
  { id: 'p1', name: 'SINE Incubation Program', type: 'program', description: 'Full incubation support for IITB startups' },
  { id: 'p2', name: 'E-Cell Bootcamp', type: 'program', description: 'Weekend bootcamp for startup idea validation' },
  { id: 'p3', name: 'NIDHI-PRAYAS Program', type: 'program', description: 'Prototype development support' },
];

const mockResources = [
  { id: 'r1', name: 'How to Apply for NIDHI-PRAYAS', type: 'guide', description: 'Step-by-step application guide' },
  { id: 'r2', name: 'Company Registration 101', type: 'course', description: 'Legal setup for startups' },
  { id: 'r3', name: 'Pitching to VCs Masterclass', type: 'video', description: 'Learn to pitch like a pro' },
];

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [activeTab, setActiveTab] = useState('all');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ q: query });
  };

  const searchResults = useMemo(() => {
    if (!query.trim()) return { grants: [], programs: [], resources: [] };

    const searchTerm = query.toLowerCase();

    const grants = grantsData.filter(
      (g) =>
        g.name.toLowerCase().includes(searchTerm) ||
        g.provider.toLowerCase().includes(searchTerm) ||
        g.description.toLowerCase().includes(searchTerm)
    );

    const programs = mockPrograms.filter(
      (p) =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm)
    );

    const resources = mockResources.filter(
      (r) =>
        r.name.toLowerCase().includes(searchTerm) ||
        r.description.toLowerCase().includes(searchTerm)
    );

    return { grants, programs, resources };
  }, [query]);

  const totalResults =
    searchResults.grants.length +
    searchResults.programs.length +
    searchResults.resources.length;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Search Header */}
        <div className="bg-primary py-12">
          <div className="container">
            <h1 className="text-3xl font-bold text-primary-foreground mb-6">
              Search the Ecosystem
            </h1>
            <form onSubmit={handleSearch} className="flex gap-3 max-w-2xl">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search grants, programs, resources..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-12 h-14 text-base bg-white border-0"
                />
              </div>
              <Button type="submit" size="lg" className="h-14 px-8 bg-accent hover:bg-accent/90 text-accent-foreground">
                Search
              </Button>
            </form>
          </div>
        </div>

        <div className="container py-8">
          {query.trim() ? (
            <>
              <p className="text-muted-foreground mb-6">
                Found {totalResults} results for "{query}"
              </p>

              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList>
                  <TabsTrigger value="all">
                    All ({totalResults})
                  </TabsTrigger>
                  <TabsTrigger value="grants">
                    Grants ({searchResults.grants.length})
                  </TabsTrigger>
                  <TabsTrigger value="programs">
                    Programs ({searchResults.programs.length})
                  </TabsTrigger>
                  <TabsTrigger value="resources">
                    Resources ({searchResults.resources.length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="mt-6 space-y-6">
                  {/* Grants */}
                  {searchResults.grants.length > 0 && (
                    <div>
                      <h3 className="font-semibold mb-4">Grants & Funding</h3>
                      <div className="space-y-3">
                        {searchResults.grants.slice(0, 3).map((grant) => (
                          <Link key={grant.id} to={`/grants/${grant.id}`}>
                            <Card className="hover:shadow-md transition-shadow">
                              <CardContent className="p-4">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <h4 className="font-medium">{grant.name}</h4>
                                    <p className="text-sm text-muted-foreground">{grant.provider}</p>
                                  </div>
                                  <Badge className="bg-accent text-accent-foreground">
                                    {grant.amount_max ? formatAmount(grant.amount_max) : 'Variable'}
                                  </Badge>
                                </div>
                              </CardContent>
                            </Card>
                          </Link>
                        ))}
                        {searchResults.grants.length > 3 && (
                          <Button variant="link" onClick={() => setActiveTab('grants')}>
                            View all {searchResults.grants.length} grants →
                          </Button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Programs */}
                  {searchResults.programs.length > 0 && (
                    <div>
                      <h3 className="font-semibold mb-4">Programs</h3>
                      <div className="space-y-3">
                        {searchResults.programs.map((program) => (
                          <Card key={program.id} className="hover:shadow-md transition-shadow">
                            <CardContent className="p-4">
                              <h4 className="font-medium">{program.name}</h4>
                              <p className="text-sm text-muted-foreground">{program.description}</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Resources */}
                  {searchResults.resources.length > 0 && (
                    <div>
                      <h3 className="font-semibold mb-4">Resources</h3>
                      <div className="space-y-3">
                        {searchResults.resources.map((resource) => (
                          <Card key={resource.id} className="hover:shadow-md transition-shadow">
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h4 className="font-medium">{resource.name}</h4>
                                  <p className="text-sm text-muted-foreground">{resource.description}</p>
                                </div>
                                <Badge variant="outline">{resource.type}</Badge>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}

                  {totalResults === 0 && (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground">No results found for "{query}"</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Try different keywords or browse our categories
                      </p>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="grants" className="mt-6">
                  <div className="space-y-3">
                    {searchResults.grants.map((grant) => (
                      <Link key={grant.id} to={`/grants/${grant.id}`}>
                        <Card className="hover:shadow-md transition-shadow">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-medium">{grant.name}</h4>
                                <p className="text-sm text-muted-foreground">{grant.provider}</p>
                                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                  {grant.description}
                                </p>
                              </div>
                              <Badge className="bg-accent text-accent-foreground shrink-0 ml-4">
                                {grant.amount_max ? formatAmount(grant.amount_max) : 'Variable'}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                    {searchResults.grants.length === 0 && (
                      <p className="text-center text-muted-foreground py-8">
                        No grants found matching "{query}"
                      </p>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="programs" className="mt-6">
                  <div className="space-y-3">
                    {searchResults.programs.map((program) => (
                      <Card key={program.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <h4 className="font-medium">{program.name}</h4>
                          <p className="text-sm text-muted-foreground">{program.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                    {searchResults.programs.length === 0 && (
                      <p className="text-center text-muted-foreground py-8">
                        No programs found matching "{query}"
                      </p>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="resources" className="mt-6">
                  <div className="space-y-3">
                    {searchResults.resources.map((resource) => (
                      <Card key={resource.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-medium">{resource.name}</h4>
                              <p className="text-sm text-muted-foreground">{resource.description}</p>
                            </div>
                            <Badge variant="outline">{resource.type}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    {searchResults.resources.length === 0 && (
                      <p className="text-center text-muted-foreground py-8">
                        No resources found matching "{query}"
                      </p>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </>
          ) : (
            <div className="text-center py-12">
              <SearchIcon className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
              <h2 className="text-xl font-semibold mb-2">Search the IITB Ecosystem</h2>
              <p className="text-muted-foreground">
                Find grants, programs, faculty mentors, and resources to help your startup journey
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
