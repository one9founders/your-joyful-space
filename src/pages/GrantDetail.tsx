import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Calendar, 
  Building2, 
  ExternalLink, 
  Download, 
  CheckCircle2, 
  Clock,
  Lightbulb,
  FileText,
  HelpCircle,
  Heart
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { grantsData } from '@/data/grants';
import { formatAmount, getDaysUntilDeadline, StartupStage } from '@/types/database';

function getStageLabel(stage: StartupStage): string {
  const labels: Record<StartupStage, string> = {
    ideation: 'Ideation',
    building: 'Building',
    launching: 'Launching',
    scaling: 'Scaling',
    giving_back: 'Giving Back',
  };
  return labels[stage];
}

export default function GrantDetail() {
  const { id } = useParams<{ id: string }>();
  const grant = grantsData.find((g) => g.id === id);

  if (!grant) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Grant not found</h1>
          <Button asChild>
            <Link to="/grants">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Grants
            </Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const daysLeft = grant.deadline ? getDaysUntilDeadline(grant.deadline) : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Header */}
        <div className="bg-primary py-8">
          <div className="container">
            <Link 
              to="/grants" 
              className="inline-flex items-center text-primary-foreground/80 hover:text-primary-foreground mb-4 transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Grants
            </Link>
            
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-primary-foreground mb-2">
                  {grant.name}
                </h1>
                <div className="flex items-center gap-2 text-primary-foreground/80">
                  <Building2 className="h-4 w-4" />
                  {grant.provider}
                </div>
              </div>
              
              <div className="flex flex-col items-start md:items-end gap-2">
                <div className="text-3xl font-bold text-accent">
                  {grant.amount_min && grant.amount_max
                    ? grant.amount_min === grant.amount_max
                      ? formatAmount(grant.amount_max)
                      : `${formatAmount(grant.amount_min)} - ${formatAmount(grant.amount_max)}`
                    : grant.amount_max
                    ? `Up to ${formatAmount(grant.amount_max)}`
                    : grant.amount_min
                    ? `From ${formatAmount(grant.amount_min)}`
                    : 'Variable'}
                </div>
                {daysLeft !== null && (
                  <div className="flex items-center gap-1 text-primary-foreground/80">
                    <Calendar className="h-4 w-4" />
                    <span className={daysLeft <= 7 ? 'text-accent font-medium' : ''}>
                      {daysLeft > 0 ? `${daysLeft} days until deadline` : 'Deadline passed'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="container py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {grant.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {grant.stage?.map((s) => (
                      <Badge key={s} variant="outline">
                        {getStageLabel(s)}
                      </Badge>
                    ))}
                    {grant.domains?.map((domain) => (
                      <Badge key={domain} variant="secondary">
                        {domain}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Eligibility */}
              {grant.eligibility && grant.eligibility.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-status-open" />
                      Eligibility Criteria
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {grant.eligibility.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-status-open shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Application Process */}
              {grant.application_process && grant.application_process.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-primary" />
                      Application Process
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="space-y-4">
                      {grant.application_process.map((step, index) => (
                        <li key={index} className="flex items-start gap-4">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 font-semibold text-primary">
                            {index + 1}
                          </div>
                          <span className="pt-1">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              )}

              {/* Required Documents */}
              {grant.required_documents && grant.required_documents.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-accent" />
                      Required Documents
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {grant.required_documents.map((doc, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-accent" />
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Tips */}
              {grant.tips && grant.tips.length > 0 && (
                <Card className="bg-accent/10 border-accent/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-accent" />
                      Tips for Success
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {grant.tips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Lightbulb className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* FAQ */}
              {grant.faq && grant.faq.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-primary" />
                      Frequently Asked Questions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {grant.faq.map((item, index) => (
                        <AccordionItem key={index} value={`faq-${index}`}>
                          <AccordionTrigger className="text-left">
                            {item.question}
                          </AccordionTrigger>
                          <AccordionContent>
                            {item.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Action Card */}
              <Card className="sticky top-24">
                <CardContent className="p-6 space-y-4">
                  <Button className="w-full gap-2" size="lg" asChild>
                    <a href={grant.application_url} target="_blank" rel="noopener noreferrer">
                      Apply Now
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                  
                  {grant.guidelines_url && (
                    <Button variant="outline" className="w-full gap-2" asChild>
                      <a href={grant.guidelines_url} target="_blank" rel="noopener noreferrer">
                        <Download className="h-4 w-4" />
                        Download Guidelines
                      </a>
                    </Button>
                  )}
                  
                  <Button variant="ghost" className="w-full gap-2">
                    <Heart className="h-4 w-4" />
                    Save to Favorites
                  </Button>

                  <div className="pt-4 border-t">
                    <div className="text-sm text-muted-foreground space-y-2">
                      {grant.deadline && (
                        <div className="flex justify-between">
                          <span>Deadline:</span>
                          <span className="font-medium text-foreground">
                            {new Date(grant.deadline).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <Badge 
                          className={
                            grant.status === 'open' 
                              ? 'bg-status-open text-white' 
                              : grant.status === 'closing_soon'
                              ? 'bg-status-closing-soon text-white'
                              : 'bg-status-closed text-white'
                          }
                        >
                          {grant.status.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
