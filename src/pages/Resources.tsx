import { useState, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, BookOpen, Video, FileText, GraduationCap, ExternalLink, Clock, Eye, Filter, Wrench, CheckSquare } from 'lucide-react';

type ResourceType = 'guide' | 'video' | 'template' | 'course' | 'article' | 'toolkit' | 'checklist';
type Category = 'problem_validation' | 'customer_discovery' | 'business_model' | 'pitching' | 'fundraising' | 'legal' | 'team_building' | 'product_development' | 'marketing' | 'general';
type Difficulty = 'beginner' | 'intermediate' | 'advanced';
type Stage = 'ideation' | 'validation' | 'building' | 'scaling' | 'all';

interface Resource {
  id: string;
  title: string;
  description: string;
  resource_type: ResourceType;
  category: Category;
  difficulty: Difficulty;
  stage: Stage;
  external_url: string;
  author_name: string;
  duration_minutes: number | null;
  tags: string[];
  is_featured: boolean;
  view_count: number;
}

const resourcesData: Resource[] = [
  {
    id: '1',
    title: 'How to Apply for NIDHI-PRAYAS',
    description: 'A comprehensive step-by-step guide to applying for the NIDHI-PRAYAS grant, including tips on documentation, eligibility checks, and common mistakes to avoid.',
    resource_type: 'guide',
    category: 'fundraising',
    difficulty: 'beginner',
    stage: 'ideation',
    external_url: 'https://www.nstedb.com/New_Programmes/NIDHI-PRAYAS.htm',
    author_name: 'E-Cell IITB',
    duration_minutes: 15,
    tags: ['NIDHI-PRAYAS', 'Grants', 'DST'],
    is_featured: true,
    view_count: 1250,
  },
  {
    id: '2',
    title: 'Company Registration 101',
    description: 'Learn the essentials of registering your startup as a company in India — from choosing the right structure (Pvt Ltd, LLP, OPC) to filing with MCA.',
    resource_type: 'course',
    category: 'legal',
    difficulty: 'beginner',
    stage: 'building',
    external_url: 'https://www.mca.gov.in/content/mca/global/en/home.html',
    author_name: 'SINE IITB',
    duration_minutes: 45,
    tags: ['Legal', 'Registration', 'MCA'],
    is_featured: true,
    view_count: 980,
  },
  {
    id: '3',
    title: 'Pitching to VCs Masterclass',
    description: 'A video masterclass on crafting the perfect pitch deck and presenting to venture capitalists. Covers storytelling, financials, and handling tough questions.',
    resource_type: 'video',
    category: 'pitching',
    difficulty: 'intermediate',
    stage: 'scaling',
    external_url: 'https://www.dsse.iitb.ac.in/',
    author_name: 'DSSE IITB',
    duration_minutes: 60,
    tags: ['Pitching', 'VC', 'Fundraising'],
    is_featured: true,
    view_count: 756,
  },
  {
    id: '4',
    title: 'Customer Discovery Toolkit',
    description: 'Templates and frameworks for conducting customer interviews, creating personas, and mapping the customer journey for your startup.',
    resource_type: 'toolkit',
    category: 'customer_discovery',
    difficulty: 'beginner',
    stage: 'ideation',
    external_url: 'https://www.ecell.in/',
    author_name: 'E-Cell IITB',
    duration_minutes: null,
    tags: ['Customer Discovery', 'Interviews', 'Personas'],
    is_featured: false,
    view_count: 540,
  },
  {
    id: '5',
    title: 'Building Your MVP: A Practical Guide',
    description: 'Learn how to go from idea to minimum viable product. Covers tech stack selection, rapid prototyping, and iterative development approaches.',
    resource_type: 'guide',
    category: 'product_development',
    difficulty: 'intermediate',
    stage: 'building',
    external_url: 'https://www.sineiitb.org/',
    author_name: 'SINE IITB',
    duration_minutes: 25,
    tags: ['MVP', 'Product', 'Development'],
    is_featured: false,
    view_count: 890,
  },
  {
    id: '6',
    title: 'Financial Modeling for Startups',
    description: 'A template-based course on building financial models, projecting revenue, and understanding unit economics for early-stage startups.',
    resource_type: 'template',
    category: 'business_model',
    difficulty: 'advanced',
    stage: 'scaling',
    external_url: 'https://www.som.iitb.ac.in/',
    author_name: 'SJMSOM IITB',
    duration_minutes: null,
    tags: ['Finance', 'Modeling', 'Unit Economics'],
    is_featured: false,
    view_count: 420,
  },
  {
    id: '7',
    title: 'Problem Validation Framework',
    description: 'A structured approach to validating whether the problem you are solving is real, painful, and worth solving. Includes interview scripts and scoring rubrics.',
    resource_type: 'checklist',
    category: 'problem_validation',
    difficulty: 'beginner',
    stage: 'ideation',
    external_url: 'https://www.ecell.in/',
    author_name: 'E-Cell IITB',
    duration_minutes: null,
    tags: ['Validation', 'Problem-Solution Fit'],
    is_featured: false,
    view_count: 670,
  },
  {
    id: '8',
    title: 'Startup Marketing on a Budget',
    description: 'Strategies for early-stage marketing with limited resources. Covers growth hacking, social media, content marketing, and community building.',
    resource_type: 'article',
    category: 'marketing',
    difficulty: 'intermediate',
    stage: 'building',
    external_url: 'https://www.ecell.in/',
    author_name: 'E-Cell IITB',
    duration_minutes: 10,
    tags: ['Marketing', 'Growth', 'Social Media'],
    is_featured: false,
    view_count: 345,
  },
  {
    id: '9',
    title: 'Building Your Founding Team',
    description: 'How to find co-founders, divide equity, and build a strong founding team. Includes frameworks for evaluating potential co-founders.',
    resource_type: 'guide',
    category: 'team_building',
    difficulty: 'beginner',
    stage: 'ideation',
    external_url: 'https://www.dsse.iitb.ac.in/',
    author_name: 'DSSE IITB',
    duration_minutes: 20,
    tags: ['Team', 'Co-founders', 'Equity'],
    is_featured: false,
    view_count: 510,
  },
  {
    id: '10',
    title: 'IP & Patent Filing for IITB Startups',
    description: 'Understanding intellectual property rights, patent filing process through TTO, and how to protect your innovation as an IITB student or alumni.',
    resource_type: 'guide',
    category: 'legal',
    difficulty: 'advanced',
    stage: 'building',
    external_url: 'https://rnd.iitb.ac.in/tto',
    author_name: 'TTO IITB',
    duration_minutes: 30,
    tags: ['IP', 'Patents', 'TTO', 'Legal'],
    is_featured: false,
    view_count: 290,
  },
];

const typeIcons: Record<ResourceType, React.ReactNode> = {
  guide: <BookOpen className="h-5 w-5" />,
  video: <Video className="h-5 w-5" />,
  template: <FileText className="h-5 w-5" />,
  course: <GraduationCap className="h-5 w-5" />,
  article: <FileText className="h-5 w-5" />,
  toolkit: <Wrench className="h-5 w-5" />,
  checklist: <CheckSquare className="h-5 w-5" />,
};

const typeColors: Record<ResourceType, string> = {
  guide: 'bg-blue-100 text-blue-800 border-blue-200',
  video: 'bg-red-100 text-red-800 border-red-200',
  template: 'bg-green-100 text-green-800 border-green-200',
  course: 'bg-purple-100 text-purple-800 border-purple-200',
  article: 'bg-orange-100 text-orange-800 border-orange-200',
  toolkit: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  checklist: 'bg-yellow-100 text-yellow-800 border-yellow-200',
};

const difficultyColors: Record<Difficulty, string> = {
  beginner: 'bg-green-100 text-green-800',
  intermediate: 'bg-yellow-100 text-yellow-800',
  advanced: 'bg-red-100 text-red-800',
};

const categoryLabels: Record<Category, string> = {
  problem_validation: 'Problem Validation',
  customer_discovery: 'Customer Discovery',
  business_model: 'Business Model',
  pitching: 'Pitching',
  fundraising: 'Fundraising',
  legal: 'Legal',
  team_building: 'Team Building',
  product_development: 'Product Development',
  marketing: 'Marketing',
  general: 'General',
};

const stageLabels: Record<Stage, string> = {
  ideation: 'Ideation',
  validation: 'Validation',
  building: 'Building',
  scaling: 'Scaling',
  all: 'All Stages',
};

const resourceTypeLabels: Record<ResourceType, string> = {
  guide: 'Guide',
  video: 'Video',
  template: 'Template',
  course: 'Course',
  article: 'Article',
  toolkit: 'Toolkit',
  checklist: 'Checklist',
};

export default function Resources() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const resourceTypes = ['All', ...Array.from(new Set(resourcesData.map((r) => r.resource_type)))];
  const categories = ['All', ...Array.from(new Set(resourcesData.map((r) => r.category)))];

  const filteredResources = useMemo(() => {
    return resourcesData.filter((resource) => {
      const matchesSearch =
        !searchQuery ||
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.author_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesType = selectedType === 'All' || resource.resource_type === selectedType;
      const matchesCategory = selectedCategory === 'All' || resource.category === selectedCategory;
      return matchesSearch && matchesType && matchesCategory;
    });
  }, [searchQuery, selectedType, selectedCategory]);

  const featuredResources = filteredResources.filter((r) => r.is_featured);
  const regularResources = filteredResources.filter((r) => !r.is_featured);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-12">
          <div className="container">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Learning Resources
              </h1>
              <p className="text-lg text-muted-foreground">
                Guides, courses, templates, and tools to help you navigate every stage of your startup journey at IIT Bombay.
              </p>
            </div>
          </div>
        </section>

        <section className="py-6 border-b bg-card/50">
          <div className="container">
            <div className="flex flex-col gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search resources, guides, courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex flex-wrap gap-2 items-center">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mr-1">
                    <Filter className="h-4 w-4" />
                    <span>Type:</span>
                  </div>
                  {resourceTypes.map((type) => (
                    <Button
                      key={type}
                      variant={selectedType === type ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedType(type)}
                    >
                      {type === 'All' ? 'All' : resourceTypeLabels[type as ResourceType] || type}
                    </Button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 items-center">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mr-1">
                    <Filter className="h-4 w-4" />
                    <span>Category:</span>
                  </div>
                  {categories.map((cat) => (
                    <Button
                      key={cat}
                      variant={selectedCategory === cat ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat === 'All' ? 'All' : categoryLabels[cat as Category] || cat}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            {filteredResources.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No resources found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filters</p>
              </div>
            ) : (
              <>
                <p className="text-sm text-muted-foreground mb-6">
                  Showing {filteredResources.length} {filteredResources.length === 1 ? 'resource' : 'resources'}
                </p>

                {featuredResources.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">Featured Resources</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {featuredResources.map((resource) => (
                        <ResourceCard key={resource.id} resource={resource} />
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  {featuredResources.length > 0 && regularResources.length > 0 && (
                    <h2 className="text-xl font-semibold mb-4">All Resources</h2>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {regularResources.map((resource) => (
                      <ResourceCard key={resource.id} resource={resource} />
                    ))}
                  </div>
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

function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary">
            {typeIcons[resource.resource_type]}
          </div>
          <div className="flex gap-1.5">
            <Badge variant="outline" className={typeColors[resource.resource_type]}>
              {resourceTypeLabels[resource.resource_type]}
            </Badge>
            {resource.is_featured && (
              <Badge className="bg-amber-100 text-amber-800 border-amber-200">
                Featured
              </Badge>
            )}
          </div>
        </div>
        <CardTitle className="text-lg leading-tight mt-3 line-clamp-2">
          {resource.title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">by {resource.author_name}</p>
      </CardHeader>
      <CardContent className="space-y-4 flex-1 flex flex-col">
        <CardDescription className="text-sm line-clamp-3 flex-1">
          {resource.description}
        </CardDescription>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="outline" className={difficultyColors[resource.difficulty]}>
              {resource.difficulty.charAt(0).toUpperCase() + resource.difficulty.slice(1)}
            </Badge>
            <Badge variant="outline">
              {stageLabels[resource.stage]}
            </Badge>
            <Badge variant="secondary">
              {categoryLabels[resource.category]}
            </Badge>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            {resource.duration_minutes && (
              <div className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>{resource.duration_minutes} min</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              <span>{resource.view_count} views</span>
            </div>
          </div>

          {resource.external_url && (
            <Button variant="outline" size="sm" className="w-full gap-2" asChild>
              <a href={resource.external_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
                View Resource
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
