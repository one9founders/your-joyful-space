import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Mail, Building2 } from 'lucide-react';

// Sample data - will be replaced with DB data once seeded
const ecosystemBodies = [
  {
    id: '1',
    name: 'Society for Innovation and Entrepreneurship',
    acronym: 'SINE',
    type: 'Incubator',
    description: 'SINE is the technology business incubator at IIT Bombay, supporting deep-tech startups with funding, mentorship, and infrastructure.',
    website_url: 'https://www.sineiitb.org',
    contact_email: 'info@sineiitb.org',
    logo_url: null,
  },
  {
    id: '2',
    name: 'Desai Sethi School of Entrepreneurship',
    acronym: 'DSSE',
    type: 'Academic Program',
    description: 'DSSE offers entrepreneurship courses, runs the IDEAS program for early-stage startups, and provides grants up to ₹5 lakhs.',
    website_url: 'https://www.dsse.iitb.ac.in',
    contact_email: 'dsse@iitb.ac.in',
    logo_url: null,
  },
  {
    id: '3',
    name: 'Entrepreneurship Cell',
    acronym: 'E-Cell',
    type: 'Student Body',
    description: 'E-Cell is a student-run organization that fosters entrepreneurship through events like Eureka!, workshops, and startup connects.',
    website_url: 'https://www.ecell.in',
    contact_email: 'contact@ecell.in',
    logo_url: null,
  },
  {
    id: '4',
    name: 'Industrial Design Centre',
    acronym: 'IDC',
    type: 'Research Center',
    description: 'IDC offers design education and supports startups with product design, UX research, and prototyping facilities.',
    website_url: 'https://www.idc.iitb.ac.in',
    contact_email: 'office.idc@iitb.ac.in',
    logo_url: null,
  },
  {
    id: '5',
    name: 'Tinkerers\' Laboratory',
    acronym: 'TL',
    type: 'Makerspace',
    description: 'A 24x7 makerspace providing tools, equipment, and workspace for prototyping and building hardware projects.',
    website_url: 'https://www.intiweb.in/TL/',
    contact_email: 'tinkererslaboratory@gmail.com',
    logo_url: null,
  },
  {
    id: '6',
    name: 'Research and Development',
    acronym: 'R&D',
    type: 'Institute Office',
    description: 'The R&D office manages sponsored research, consultancy projects, and intellectual property at IIT Bombay.',
    website_url: 'https://www.ircc.iitb.ac.in',
    contact_email: 'ircc@iitb.ac.in',
    logo_url: null,
  },
  {
    id: '7',
    name: 'Alumni Association',
    acronym: 'IITBAA',
    type: 'Alumni Network',
    description: 'IITBAA connects alumni with current students for mentorship, angel investing, and job opportunities.',
    website_url: 'https://www.iitbombay.org',
    contact_email: 'info@iitbombay.org',
    logo_url: null,
  },
  {
    id: '8',
    name: 'Technology Transfer Office',
    acronym: 'TTO',
    type: 'Institute Office',
    description: 'TTO facilitates technology licensing, patent filing, and industry partnerships for commercializing research.',
    website_url: 'https://www.ircc.iitb.ac.in/IRCC-Webpage/TechnologyTransferOffice.jsp',
    contact_email: 'tto@iitb.ac.in',
    logo_url: null,
  },
];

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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ecosystemBodies.map((body) => (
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
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
