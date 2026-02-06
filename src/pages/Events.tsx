import { useState, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Calendar, MapPin, Globe, Users, ExternalLink, Filter, Trophy, Presentation, Laptop, MessageSquare, Handshake, Flame, Clock } from 'lucide-react';

type EventType = 'competition' | 'workshop' | 'bootcamp' | 'talk' | 'networking' | 'hackathon' | 'summit' | 'deadline';

interface EventItem {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  event_type: EventType;
  start_date: string;
  end_date: string | null;
  registration_deadline: string | null;
  location: string;
  is_online: boolean;
  registration_url: string;
  organizer_display: string;
  tags: string[];
  is_featured: boolean;
  registration_count: number;
}

const eventsData: EventItem[] = [
  {
    id: '1',
    title: 'Eureka! Business Plan Competition 2026',
    slug: 'eureka-2026',
    short_description: 'Asia\'s largest business plan competition. Present your startup idea to a panel of industry leaders, VCs, and serial entrepreneurs.',
    event_type: 'competition',
    start_date: '2026-03-15T09:00:00Z',
    end_date: '2026-03-16T18:00:00Z',
    registration_deadline: '2026-03-01T23:59:00Z',
    location: 'IIT Bombay, Convocation Hall',
    is_online: false,
    registration_url: 'https://www.ecell.in/eureka',
    organizer_display: 'E-Cell IIT Bombay',
    tags: ['Business Plan', 'Pitching', 'Prize Money'],
    is_featured: true,
    registration_count: 450,
  },
  {
    id: '2',
    title: 'Startup Bootcamp: Zero to MVP',
    slug: 'startup-bootcamp-2026',
    short_description: 'An intensive 3-day bootcamp to take your idea from concept to a working MVP. Includes hands-on coding, mentorship, and demo day.',
    event_type: 'bootcamp',
    start_date: '2026-02-28T10:00:00Z',
    end_date: '2026-03-02T17:00:00Z',
    registration_deadline: '2026-02-20T23:59:00Z',
    location: 'SINE Innovation Hub',
    is_online: false,
    registration_url: 'https://www.sineiitb.org/',
    organizer_display: 'SINE IIT Bombay',
    tags: ['MVP', 'Coding', 'Mentorship'],
    is_featured: true,
    registration_count: 120,
  },
  {
    id: '3',
    title: 'VC Masterclass: Fundraising 101',
    slug: 'vc-masterclass-fundraising',
    short_description: 'Learn the art of fundraising from top VCs. Covers term sheets, valuation, and negotiation tactics for early-stage startups.',
    event_type: 'talk',
    start_date: '2026-02-20T16:00:00Z',
    end_date: '2026-02-20T18:00:00Z',
    registration_deadline: '2026-02-18T23:59:00Z',
    location: '',
    is_online: true,
    registration_url: 'https://www.dsse.iitb.ac.in/',
    organizer_display: 'DSSE IIT Bombay',
    tags: ['Fundraising', 'VC', 'Term Sheets'],
    is_featured: true,
    registration_count: 280,
  },
  {
    id: '4',
    title: 'HackInnovate 2026',
    slug: 'hackinnovate-2026',
    short_description: '48-hour hackathon focused on building solutions for real-world problems. Open to all IITB students. Prizes worth ₹5L+.',
    event_type: 'hackathon',
    start_date: '2026-04-05T18:00:00Z',
    end_date: '2026-04-07T18:00:00Z',
    registration_deadline: '2026-03-25T23:59:00Z',
    location: 'IIT Bombay, KReSIT Building',
    is_online: false,
    registration_url: 'https://www.ecell.in/',
    organizer_display: 'E-Cell IIT Bombay',
    tags: ['Hackathon', 'Coding', 'Prizes'],
    is_featured: false,
    registration_count: 200,
  },
  {
    id: '5',
    title: 'Legal Workshop: DPIIT Registration & Compliance',
    slug: 'legal-workshop-dpiit',
    short_description: 'Understand DPIIT startup recognition, tax benefits, and compliance requirements. A must for all registered startups.',
    event_type: 'workshop',
    start_date: '2026-02-25T14:00:00Z',
    end_date: '2026-02-25T17:00:00Z',
    registration_deadline: '2026-02-23T23:59:00Z',
    location: 'SJMSOM, IIT Bombay',
    is_online: false,
    registration_url: 'https://www.sineiitb.org/',
    organizer_display: 'SINE IIT Bombay',
    tags: ['Legal', 'DPIIT', 'Compliance'],
    is_featured: false,
    registration_count: 85,
  },
  {
    id: '6',
    title: 'Founder Networking Mixer',
    slug: 'founder-networking-mixer',
    short_description: 'Monthly networking event for IITB founders, alumni entrepreneurs, and ecosystem partners. Build connections that matter.',
    event_type: 'networking',
    start_date: '2026-03-08T18:00:00Z',
    end_date: '2026-03-08T21:00:00Z',
    registration_deadline: '2026-03-06T23:59:00Z',
    location: 'The Starter Space, IITB',
    is_online: false,
    registration_url: 'https://www.ecell.in/',
    organizer_display: 'E-Cell IIT Bombay',
    tags: ['Networking', 'Founders', 'Alumni'],
    is_featured: false,
    registration_count: 65,
  },
  {
    id: '7',
    title: 'E-Summit 2026',
    slug: 'e-summit-2026',
    short_description: 'IIT Bombay\'s flagship entrepreneurship summit featuring talks, panels, competitions, and exhibitions with 50+ speakers.',
    event_type: 'summit',
    start_date: '2026-04-18T09:00:00Z',
    end_date: '2026-04-20T18:00:00Z',
    registration_deadline: '2026-04-10T23:59:00Z',
    location: 'IIT Bombay Campus',
    is_online: false,
    registration_url: 'https://www.ecell.in/',
    organizer_display: 'E-Cell IIT Bombay',
    tags: ['Summit', 'Speakers', 'Competitions'],
    is_featured: false,
    registration_count: 1200,
  },
  {
    id: '8',
    title: 'IP & Patent Filing Workshop',
    slug: 'ip-patent-workshop',
    short_description: 'Hands-on workshop on filing patents through TTO. Bring your innovation and leave with a draft patent application.',
    event_type: 'workshop',
    start_date: '2026-03-12T10:00:00Z',
    end_date: '2026-03-12T16:00:00Z',
    registration_deadline: '2026-03-08T23:59:00Z',
    location: 'TTO Office, IIT Bombay',
    is_online: false,
    registration_url: 'https://rnd.iitb.ac.in/tto',
    organizer_display: 'TTO IIT Bombay',
    tags: ['IP', 'Patents', 'TTO'],
    is_featured: false,
    registration_count: 40,
  },
];

const typeIcons: Record<EventType, React.ReactNode> = {
  competition: <Trophy className="h-5 w-5" />,
  workshop: <Presentation className="h-5 w-5" />,
  bootcamp: <Flame className="h-5 w-5" />,
  talk: <MessageSquare className="h-5 w-5" />,
  networking: <Handshake className="h-5 w-5" />,
  hackathon: <Laptop className="h-5 w-5" />,
  summit: <Globe className="h-5 w-5" />,
  deadline: <Clock className="h-5 w-5" />,
};

const typeColors: Record<EventType, string> = {
  competition: 'bg-amber-100 text-amber-800 border-amber-200',
  workshop: 'bg-blue-100 text-blue-800 border-blue-200',
  bootcamp: 'bg-red-100 text-red-800 border-red-200',
  talk: 'bg-purple-100 text-purple-800 border-purple-200',
  networking: 'bg-green-100 text-green-800 border-green-200',
  hackathon: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  summit: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  deadline: 'bg-orange-100 text-orange-800 border-orange-200',
};

const typeLabels: Record<EventType, string> = {
  competition: 'Competition',
  workshop: 'Workshop',
  bootcamp: 'Bootcamp',
  talk: 'Talk',
  networking: 'Networking',
  hackathon: 'Hackathon',
  summit: 'Summit',
  deadline: 'Deadline',
};

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getDaysUntil(dateStr: string): number {
  const now = new Date();
  const target = new Date(dateStr);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export default function Events() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');

  const eventTypes = ['All', ...Array.from(new Set(eventsData.map((e) => e.event_type)))];

  const filteredEvents = useMemo(() => {
    return eventsData.filter((event) => {
      const matchesSearch =
        !searchQuery ||
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.short_description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.organizer_display.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesType = selectedType === 'All' || event.event_type === selectedType;
      return matchesSearch && matchesType;
    });
  }, [searchQuery, selectedType]);

  const featuredEvents = filteredEvents.filter((e) => e.is_featured);
  const regularEvents = filteredEvents.filter((e) => !e.is_featured);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-12">
          <div className="container">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Events & Competitions
              </h1>
              <p className="text-lg text-muted-foreground">
                Hackathons, workshops, summits, and networking events across the IIT Bombay startup ecosystem.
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
                  placeholder="Search events, workshops, hackathons..."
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
                {eventTypes.map((type) => (
                  <Button
                    key={type}
                    variant={selectedType === type ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedType(type)}
                  >
                    {type === 'All' ? 'All' : typeLabels[type as EventType] || type}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            {filteredEvents.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No events found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filters</p>
              </div>
            ) : (
              <>
                <p className="text-sm text-muted-foreground mb-6">
                  Showing {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
                </p>

                {featuredEvents.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">Featured Events</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {featuredEvents.map((event) => (
                        <EventCard key={event.id} event={event} />
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  {featuredEvents.length > 0 && regularEvents.length > 0 && (
                    <h2 className="text-xl font-semibold mb-4">All Events</h2>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {regularEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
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

function EventCard({ event }: { event: EventItem }) {
  const daysUntilStart = getDaysUntil(event.start_date);
  const daysUntilDeadline = event.registration_deadline ? getDaysUntil(event.registration_deadline) : null;

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary">
            {typeIcons[event.event_type]}
          </div>
          <div className="flex gap-1.5">
            <Badge variant="outline" className={typeColors[event.event_type]}>
              {typeLabels[event.event_type]}
            </Badge>
            {event.is_featured && (
              <Badge className="bg-amber-100 text-amber-800 border-amber-200">
                Featured
              </Badge>
            )}
          </div>
        </div>
        <CardTitle className="text-lg leading-tight mt-3 line-clamp-2">
          {event.title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{event.organizer_display}</p>
      </CardHeader>
      <CardContent className="space-y-4 flex-1 flex flex-col">
        <CardDescription className="text-sm line-clamp-3 flex-1">
          {event.short_description}
        </CardDescription>

        <div className="space-y-3">
          <div className="space-y-1.5 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-3.5 w-3.5 shrink-0" />
              <span>
                {formatDate(event.start_date)}
                {event.end_date && ` — ${formatDate(event.end_date)}`}
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              {event.is_online ? (
                <>
                  <Globe className="h-3.5 w-3.5 shrink-0" />
                  <span>Online Event</span>
                </>
              ) : (
                <>
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="line-clamp-1">{event.location}</span>
                </>
              )}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="h-3.5 w-3.5 shrink-0" />
              <span>{event.registration_count} registered</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {daysUntilStart > 0 ? (
              <Badge variant="outline" className="bg-green-100 text-green-800">
                In {daysUntilStart} days
              </Badge>
            ) : (
              <Badge variant="outline" className="bg-gray-100 text-gray-800">
                Past Event
              </Badge>
            )}
            {daysUntilDeadline !== null && daysUntilDeadline > 0 && (
              <Badge variant="outline" className="bg-orange-100 text-orange-800">
                Register by {formatDate(event.registration_deadline!)}
              </Badge>
            )}
          </div>

          {event.registration_url && (
            <Button variant="outline" size="sm" className="w-full gap-2" asChild>
              <a href={event.registration_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
                Register Now
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
