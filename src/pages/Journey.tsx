import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Lightbulb, 
  Hammer, 
  Rocket, 
  TrendingUp, 
  Star,
  ChevronRight,
  GraduationCap,
  Banknote,
  Building2,
  Trophy
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StartupStage } from '@/types/database';

const stageData: Record<StartupStage, {
  title: string;
  subtitle: string;
  icon: typeof Lightbulb;
  color: string;
  bgColor: string;
  description: string;
  resources: {
    programs: { name: string; description: string; link?: string }[];
    funding: { name: string; amount: string; link?: string }[];
    facilities: { name: string; description: string }[];
    competitions: { name: string; description: string }[];
  };
}> = {
  ideation: {
    title: 'Ideation',
    subtitle: 'I have an idea',
    icon: Lightbulb,
    color: 'text-stage-ideation',
    bgColor: 'bg-purple-50',
    description: 'You have a spark of an idea. This stage is about validation, learning, and refining your concept before building anything.',
    resources: {
      programs: [
        { name: 'E-Cell Bootcamp', description: 'Intensive weekend program to validate your startup idea', link: '/events' },
        { name: 'IDP (Innovation & Design Program)', description: 'Credit course on design thinking and innovation', link: '/resources' },
        { name: 'Entrepreneurship Awareness Drive', description: 'Sessions with successful founders and mentors' },
      ],
      funding: [
        { name: 'DSSE IDEAS Level 1', amount: '₹1-2L', link: '/grants/4' },
        { name: 'E-Cell Eureka! Idea Track', amount: '₹50K-1L', link: '/grants/11' },
      ],
      facilities: [
        { name: 'E-Cell Hub', description: 'Co-working space for ideation and early discussions' },
        { name: 'Library Resources', description: 'Access to market research databases and startup literature' },
      ],
      competitions: [
        { name: 'Eureka! Idea Track', description: 'Pitch your idea to win funding and mentorship' },
        { name: 'Techfest Innovation Challenge', description: 'Annual competition for innovative ideas' },
      ],
    },
  },
  building: {
    title: 'Building',
    subtitle: 'Working on prototype',
    icon: Hammer,
    color: 'text-stage-building',
    bgColor: 'bg-blue-50',
    description: 'Your idea is validated. Now it\'s time to build a working prototype and test it with real users.',
    resources: {
      programs: [
        { name: 'DSSE IDEAS Level 2', description: 'Advanced support for prototype development', link: '/grants/5' },
        { name: 'NIDHI-PRAYAS', description: 'National program for prototype development', link: '/grants/1' },
        { name: 'SINE Pre-incubation', description: 'Mentorship and resources before formal incubation' },
      ],
      funding: [
        { name: 'NIDHI-PRAYAS', amount: 'Up to ₹10L', link: '/grants/1' },
        { name: 'DSSE IDEAS Level 2', amount: '₹3-5L', link: '/grants/5' },
        { name: 'BIRAC BIG', amount: '₹20-50L', link: '/grants/2' },
      ],
      facilities: [
        { name: 'Tinkerers\' Laboratory', description: 'Makerspace with 3D printers, CNC, electronics workbench' },
        { name: 'SINE Labs', description: 'Dedicated lab space for incubated startups' },
        { name: 'IDC Design Centre', description: 'User research and design prototyping facilities' },
      ],
      competitions: [
        { name: 'Eureka! Startup Track', description: 'Full business plan competition' },
        { name: 'Smart India Hackathon', description: 'National level problem-solving competition' },
      ],
    },
  },
  launching: {
    title: 'Launching',
    subtitle: 'Ready to start company',
    icon: Rocket,
    color: 'text-stage-launching',
    bgColor: 'bg-green-50',
    description: 'Your prototype works. Time to incorporate your company, get your first customers, and raise seed funding.',
    resources: {
      programs: [
        { name: 'SINE Incubation', description: 'Full incubation with office space, mentorship, funding access', link: '/bodies' },
        { name: 'Startup India Registration', description: 'Get DPIIT recognition for benefits and tax exemptions' },
        { name: 'IP Filing Support', description: 'Patent and trademark filing assistance through SINE' },
      ],
      funding: [
        { name: 'SINE Seed Fund', amount: '₹5-25L', link: '/grants/3' },
        { name: 'Startup India Seed Fund', amount: '₹20-50L', link: '/grants/7' },
        { name: 'IITB Alumni Angels', amount: '₹25L-2.5Cr', link: '/grants/10' },
      ],
      facilities: [
        { name: 'SINE Incubation Centre', description: 'Dedicated office space with all amenities' },
        { name: 'Conference Rooms', description: 'Meeting spaces for investor pitches and client meetings' },
        { name: 'Legal & CA Support', description: 'Company registration and compliance assistance' },
      ],
      competitions: [
        { name: 'SINE Demo Day', description: 'Pitch to investors and corporate partners' },
        { name: 'TiE Young Entrepreneurs', description: 'Regional entrepreneurship competition' },
      ],
    },
  },
  scaling: {
    title: 'Scaling',
    subtitle: 'Growing fast',
    icon: TrendingUp,
    color: 'text-stage-scaling',
    bgColor: 'bg-amber-50',
    description: 'You have product-market fit and paying customers. Focus on growing your team, revenue, and raising Series A.',
    resources: {
      programs: [
        { name: 'SAMRIDH Accelerator', description: 'MeitY program for growth-stage startups', link: '/grants/12' },
        { name: 'Corporate Partnership Program', description: 'Connect with industry for pilots and partnerships' },
        { name: 'International Expansion Support', description: 'Access to global markets and investors' },
      ],
      funding: [
        { name: 'SAMRIDH Scheme', amount: '₹40L', link: '/grants/12' },
        { name: 'TDB Grant', amount: '₹25L-15Cr', link: '/grants/9' },
        { name: 'Series A Introductions', amount: '₹5-25Cr', link: '/opportunities' },
      ],
      facilities: [
        { name: 'Expanded Office Space', description: 'Larger workspace for growing teams' },
        { name: 'Advanced Labs', description: 'Access to specialized research infrastructure' },
      ],
      competitions: [
        { name: 'National Startup Awards', description: 'Recognition from Government of India' },
        { name: 'Economic Times Startup Awards', description: 'Prestigious industry recognition' },
      ],
    },
  },
  giving_back: {
    title: 'Giving Back',
    subtitle: 'Successful founder',
    icon: Star,
    color: 'text-stage-giving-back',
    bgColor: 'bg-rose-50',
    description: 'You\'ve made it! Now it\'s time to help the next generation of IITB entrepreneurs succeed.',
    resources: {
      programs: [
        { name: 'Mentor Program', description: 'Guide early-stage startups through SINE', link: '/faculty' },
        { name: 'Guest Lectures', description: 'Share your journey with current students' },
        { name: 'Advisory Roles', description: 'Join startup advisory boards' },
      ],
      funding: [
        { name: 'IITB Alumni Angels', amount: 'Invest ₹25L+', link: '/grants/10' },
        { name: 'Endowment Fund', amount: 'Create scholarships', link: '/opportunities' },
        { name: 'Prize Sponsorship', amount: 'Sponsor competitions', link: '/events' },
      ],
      facilities: [
        { name: 'Alumni Network', description: 'Connect with 60,000+ IITB alumni globally' },
        { name: 'IITB Foundation', description: 'Contribute to institute development' },
      ],
      competitions: [
        { name: 'Judge at Eureka!', description: 'Evaluate the next generation of ideas' },
        { name: 'Hall of Fame', description: 'Be featured in IITB success stories' },
      ],
    },
  },
};

const stages: StartupStage[] = ['ideation', 'building', 'launching', 'scaling', 'giving_back'];

export default function Journey() {
  const [searchParams] = useSearchParams();
  const initialStage = (searchParams.get('stage') as StartupStage) || 'ideation';
  const [activeStage, setActiveStage] = useState<StartupStage>(initialStage);
  const currentStage = stageData[activeStage];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Header */}
        <div className="bg-gradient-to-br from-primary via-primary to-iitb-blue-dark py-12">
          <div className="container">
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Student Journey Navigator
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl">
              Discover exactly what resources, programs, and funding are available at each stage of your startup journey
            </p>
          </div>
        </div>

        {/* Stage Selector */}
        <div className="border-b bg-card sticky top-16 z-40">
          <div className="container">
            <div className="flex overflow-x-auto py-4 gap-2 md:gap-4 scrollbar-hide">
              {stages.map((stage, index) => {
                const data = stageData[stage];
                const isActive = activeStage === stage;
                return (
                  <button
                    key={stage}
                    onClick={() => setActiveStage(stage)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                      isActive
                        ? `${data.bgColor} ${data.color} font-medium shadow-sm`
                        : 'hover:bg-secondary text-muted-foreground'
                    }`}
                  >
                    <data.icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{data.title}</span>
                    <span className="sm:hidden">{index + 1}</span>
                    {index < stages.length - 1 && (
                      <ChevronRight className="h-4 w-4 ml-1 hidden md:inline text-muted-foreground/50" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stage Content */}
        <div className="container py-8">
          {/* Stage Header */}
          <div className={`rounded-2xl ${currentStage.bgColor} p-8 mb-8`}>
            <div className="flex items-start gap-4">
              <div className={`w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center`}>
                <currentStage.icon className={`h-8 w-8 ${currentStage.color}`} />
              </div>
              <div>
                <h2 className={`text-2xl font-bold ${currentStage.color} mb-1`}>
                  {currentStage.title}
                </h2>
                <p className="text-lg text-muted-foreground mb-3">
                  "{currentStage.subtitle}"
                </p>
                <p className="text-muted-foreground max-w-2xl">
                  {currentStage.description}
                </p>
              </div>
            </div>
          </div>

          {/* Resources Tabs */}
          <Tabs defaultValue="programs" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 h-auto">
              <TabsTrigger value="programs" className="flex flex-col gap-1 py-3">
                <GraduationCap className="h-5 w-5" />
                <span className="hidden sm:inline text-xs">Programs</span>
              </TabsTrigger>
              <TabsTrigger value="funding" className="flex flex-col gap-1 py-3">
                <Banknote className="h-5 w-5" />
                <span className="hidden sm:inline text-xs">Funding</span>
              </TabsTrigger>
              <TabsTrigger value="facilities" className="flex flex-col gap-1 py-3">
                <Building2 className="h-5 w-5" />
                <span className="hidden sm:inline text-xs">Facilities</span>
              </TabsTrigger>
              <TabsTrigger value="competitions" className="flex flex-col gap-1 py-3">
                <Trophy className="h-5 w-5" />
                <span className="hidden sm:inline text-xs">Competitions</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="programs">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {currentStage.resources.programs.map((program, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <GraduationCap className={`h-5 w-5 ${currentStage.color}`} />
                        {program.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        {program.description}
                      </p>
                      {program.link && (
                        <Link 
                          to={program.link}
                          className="text-sm text-primary hover:underline"
                        >
                          Learn more →
                        </Link>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="funding">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {currentStage.resources.funding.map((fund, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Banknote className="h-5 w-5 text-accent" />
                          {fund.name}
                        </CardTitle>
                        <Badge className="bg-accent text-accent-foreground">
                          {fund.amount}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {fund.link && (
                        <Link 
                          to={fund.link}
                          className="text-sm text-primary hover:underline"
                        >
                          View grant details →
                        </Link>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="facilities">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {currentStage.resources.facilities.map((facility, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Building2 className={`h-5 w-5 ${currentStage.color}`} />
                        {facility.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {facility.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="competitions">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {currentStage.resources.competitions.map((competition, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Trophy className="h-5 w-5 text-accent" />
                        {competition.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {competition.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Next Stage CTA */}
          {activeStage !== 'giving_back' && (
            <Card className="mt-8 bg-secondary/50 border-0">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Ready for the next stage?</h3>
                    <p className="text-muted-foreground">
                      Explore what comes after {currentStage.title.toLowerCase()}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      const currentIndex = stages.indexOf(activeStage);
                      if (currentIndex < stages.length - 1) {
                        setActiveStage(stages[currentIndex + 1]);
                      }
                    }}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${stageData[stages[stages.indexOf(activeStage) + 1]]?.bgColor} ${stageData[stages[stages.indexOf(activeStage) + 1]]?.color} hover:opacity-90`}
                  >
                    Go to {stageData[stages[stages.indexOf(activeStage) + 1]]?.title}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
