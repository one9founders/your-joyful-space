import { useState, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Briefcase, MapPin, Globe, ExternalLink, Filter, Users, GraduationCap, Handshake, Code, Heart, Clock } from 'lucide-react';

type OpportunityType = 'internship' | 'cofounder' | 'job' | 'freelance' | 'mentor' | 'volunteer' | 'collaboration';
type ExperienceLevel = 'fresher' | 'intermediate' | 'experienced' | 'any';

interface OpportunityItem {
  id: string;
  title: string;
  description: string;
  opportunity_type: OpportunityType;
  company_name: string;
  location: string;
  is_remote: boolean;
  compensation: string;
  skills_required: string[];
  experience_level: ExperienceLevel;
  application_deadline: string | null;
  application_url: string;
  tags: string[];
}

const opportunitiesData: OpportunityItem[] = [
  {
    id: '1',
    title: 'Technical Co-founder for EdTech Startup',
    description: 'Looking for a technical co-founder to build an AI-powered personalized learning platform. Equity split: 40-60. Must be strong in ML/AI and full-stack development.',
    opportunity_type: 'cofounder',
    company_name: 'Stealth EdTech Startup',
    location: 'IIT Bombay Campus',
    is_remote: false,
    compensation: '40% Equity',
    skills_required: ['Python', 'Machine Learning', 'React', 'System Design'],
    experience_level: 'intermediate',
    application_deadline: '2026-03-15T23:59:00Z',
    application_url: 'https://www.ecell.in/',
    tags: ['Co-founder', 'EdTech', 'AI/ML'],
  },
  {
    id: '2',
    title: 'Full Stack Developer Intern',
    description: 'Join a SINE-incubated healthtech startup as a full-stack developer intern. Work on building the next-gen telemedicine platform serving rural India.',
    opportunity_type: 'internship',
    company_name: 'HealthBridge (SINE Incubated)',
    location: 'Mumbai',
    is_remote: false,
    compensation: '₹25,000/month',
    skills_required: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    experience_level: 'fresher',
    application_deadline: '2026-02-28T23:59:00Z',
    application_url: 'https://www.sineiitb.org/',
    tags: ['Internship', 'HealthTech', 'Full Stack'],
  },
  {
    id: '3',
    title: 'Startup Mentor — Product Strategy',
    description: 'Experienced product leaders needed to mentor early-stage IITB startups on product-market fit, user research, and go-to-market strategy.',
    opportunity_type: 'mentor',
    company_name: 'DSSE IIT Bombay',
    location: '',
    is_remote: true,
    compensation: 'Volunteer / Honorarium',
    skills_required: ['Product Management', 'Strategy', 'User Research'],
    experience_level: 'experienced',
    application_deadline: null,
    application_url: 'https://www.dsse.iitb.ac.in/',
    tags: ['Mentorship', 'Product', 'Strategy'],
  },
  {
    id: '4',
    title: 'Marketing Lead — FinTech Startup',
    description: 'Lead marketing and growth for a pre-Series A fintech startup building digital banking solutions. Must have experience in B2C growth and performance marketing.',
    opportunity_type: 'job',
    company_name: 'PayFlow (IITB Alumni Founded)',
    location: 'Bangalore',
    is_remote: false,
    compensation: '₹18-25 LPA + ESOPs',
    skills_required: ['Digital Marketing', 'Growth Hacking', 'Analytics', 'SEO'],
    experience_level: 'intermediate',
    application_deadline: '2026-03-20T23:59:00Z',
    application_url: 'https://www.ecell.in/',
    tags: ['Job', 'FinTech', 'Marketing'],
  },
  {
    id: '5',
    title: 'UI/UX Design Freelancer',
    description: 'Design the mobile app for an agritech startup. 3-month engagement. Must be proficient in Figma and have experience designing consumer mobile apps.',
    opportunity_type: 'freelance',
    company_name: 'AgriSmart (SINE Incubated)',
    location: '',
    is_remote: true,
    compensation: '₹1.5-2L (project-based)',
    skills_required: ['Figma', 'Mobile UI Design', 'User Research', 'Prototyping'],
    experience_level: 'intermediate',
    application_deadline: '2026-03-01T23:59:00Z',
    application_url: 'https://www.sineiitb.org/',
    tags: ['Freelance', 'AgriTech', 'Design'],
  },
  {
    id: '6',
    title: 'Volunteer — E-Summit 2026 Organizing Team',
    description: 'Be part of the core organizing team for E-Summit 2026. Gain hands-on experience in event management, partnerships, and marketing at scale.',
    opportunity_type: 'volunteer',
    company_name: 'E-Cell IIT Bombay',
    location: 'IIT Bombay Campus',
    is_remote: false,
    compensation: 'Volunteer',
    skills_required: ['Event Management', 'Communication', 'Teamwork'],
    experience_level: 'fresher',
    application_deadline: '2026-02-20T23:59:00Z',
    application_url: 'https://www.ecell.in/',
    tags: ['Volunteer', 'E-Summit', 'Events'],
  },
  {
    id: '7',
    title: 'Research Collaboration — AI for Drug Discovery',
    description: 'Collaborate with a professor-led team on applying graph neural networks to drug discovery. Potential for joint publications and startup spin-off.',
    opportunity_type: 'collaboration',
    company_name: 'Prof. Sharma Lab, IIT Bombay',
    location: 'IIT Bombay Campus',
    is_remote: false,
    compensation: 'Research Fellowship ₹35,000/month',
    skills_required: ['Graph Neural Networks', 'PyTorch', 'Biochemistry', 'Research'],
    experience_level: 'intermediate',
    application_deadline: '2026-03-30T23:59:00Z',
    application_url: 'https://rnd.iitb.ac.in/',
    tags: ['Research', 'AI', 'Drug Discovery'],
  },
  {
    id: '8',
    title: 'Backend Developer — CleanTech Startup',
    description: 'Build scalable APIs and microservices for a climate-tech startup working on carbon credit trading. Go or Rust experience preferred.',
    opportunity_type: 'job',
    company_name: 'CarbonX (IITB Alumni Founded)',
    location: 'Mumbai',
    is_remote: false,
    compensation: '₹15-22 LPA + ESOPs',
    skills_required: ['Go', 'Rust', 'Microservices', 'AWS', 'PostgreSQL'],
    experience_level: 'intermediate',
    application_deadline: '2026-03-10T23:59:00Z',
    application_url: 'https://www.ecell.in/',
    tags: ['Job', 'CleanTech', 'Backend'],
  },
];

const typeIcons: Record<OpportunityType, React.ReactNode> = {
  internship: <GraduationCap className="h-5 w-5" />,
  cofounder: <Users className="h-5 w-5" />,
  job: <Briefcase className="h-5 w-5" />,
  freelance: <Code className="h-5 w-5" />,
  mentor: <Handshake className="h-5 w-5" />,
  volunteer: <Heart className="h-5 w-5" />,
  collaboration: <Users className="h-5 w-5" />,
};

const typeColors: Record<OpportunityType, string> = {
  internship: 'bg-blue-100 text-blue-800 border-blue-200',
  cofounder: 'bg-purple-100 text-purple-800 border-purple-200',
  job: 'bg-green-100 text-green-800 border-green-200',
  freelance: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  mentor: 'bg-amber-100 text-amber-800 border-amber-200',
  volunteer: 'bg-pink-100 text-pink-800 border-pink-200',
  collaboration: 'bg-indigo-100 text-indigo-800 border-indigo-200',
};

const typeLabels: Record<OpportunityType, string> = {
  internship: 'Internship',
  cofounder: 'Co-founder',
  job: 'Job',
  freelance: 'Freelance',
  mentor: 'Mentor',
  volunteer: 'Volunteer',
  collaboration: 'Collaboration',
};

const experienceLabels: Record<ExperienceLevel, string> = {
  fresher: 'Fresher',
  intermediate: 'Intermediate',
  experienced: 'Experienced',
  any: 'Any Level',
};

const experienceColors: Record<ExperienceLevel, string> = {
  fresher: 'bg-green-100 text-green-800',
  intermediate: 'bg-yellow-100 text-yellow-800',
  experienced: 'bg-red-100 text-red-800',
  any: 'bg-gray-100 text-gray-800',
};

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getDaysUntil(dateStr: string): number {
  const now = new Date();
  const target = new Date(dateStr);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export default function Opportunities() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');

  const opportunityTypes = ['All', ...Array.from(new Set(opportunitiesData.map((o) => o.opportunity_type)))];

  const filteredOpportunities = useMemo(() => {
    return opportunitiesData.filter((opp) => {
      const matchesSearch =
        !searchQuery ||
        opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.company_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.skills_required.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
        opp.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesType = selectedType === 'All' || opp.opportunity_type === selectedType;
      return matchesSearch && matchesType;
    });
  }, [searchQuery, selectedType]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-12">
          <div className="container">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Opportunities
              </h1>
              <p className="text-lg text-muted-foreground">
                Find co-founders, internships, jobs, and collaborations across the IIT Bombay startup ecosystem.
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
                  placeholder="Search opportunities, skills, companies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex flex-wrap gap-2 items-center">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mr-1">
                  <Filter className="h-4 w-4" />
                  <span>Type:</span>
                </div>
                {opportunityTypes.map((type) => (
                  <Button
                    key={type}
                    variant={selectedType === type ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedType(type)}
                  >
                    {type === 'All' ? 'All' : typeLabels[type as OpportunityType] || type}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            {filteredOpportunities.length === 0 ? (
              <div className="text-center py-12">
                <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No opportunities found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filters</p>
              </div>
            ) : (
              <>
                <p className="text-sm text-muted-foreground mb-6">
                  Showing {filteredOpportunities.length} {filteredOpportunities.length === 1 ? 'opportunity' : 'opportunities'}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredOpportunities.map((opp) => (
                    <OpportunityCard key={opp.id} opportunity={opp} />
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

function OpportunityCard({ opportunity }: { opportunity: OpportunityItem }) {
  const daysUntilDeadline = opportunity.application_deadline ? getDaysUntil(opportunity.application_deadline) : null;

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary">
            {typeIcons[opportunity.opportunity_type]}
          </div>
          <Badge variant="outline" className={typeColors[opportunity.opportunity_type]}>
            {typeLabels[opportunity.opportunity_type]}
          </Badge>
        </div>
        <CardTitle className="text-lg leading-tight mt-3 line-clamp-2">
          {opportunity.title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{opportunity.company_name}</p>
      </CardHeader>
      <CardContent className="space-y-4 flex-1 flex flex-col">
        <CardDescription className="text-sm line-clamp-3 flex-1">
          {opportunity.description}
        </CardDescription>

        <div className="space-y-3">
          <div className="space-y-1.5 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              {opportunity.is_remote ? (
                <>
                  <Globe className="h-3.5 w-3.5 shrink-0" />
                  <span>Remote</span>
                </>
              ) : (
                <>
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="line-clamp-1">{opportunity.location}</span>
                </>
              )}
            </div>
            {opportunity.compensation && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Briefcase className="h-3.5 w-3.5 shrink-0" />
                <span>{opportunity.compensation}</span>
              </div>
            )}
            {daysUntilDeadline !== null && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {daysUntilDeadline > 0
                    ? `Apply by ${formatDate(opportunity.application_deadline!)}`
                    : 'Deadline passed'}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            <Badge variant="outline" className={experienceColors[opportunity.experience_level]}>
              {experienceLabels[opportunity.experience_level]}
            </Badge>
            {opportunity.skills_required.slice(0, 3).map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
            {opportunity.skills_required.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{opportunity.skills_required.length - 3} more
              </Badge>
            )}
          </div>

          {opportunity.application_url && (
            <Button variant="outline" size="sm" className="w-full gap-2" asChild>
              <a href={opportunity.application_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
                Apply Now
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
