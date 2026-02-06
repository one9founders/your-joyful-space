import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, X, Calendar, Building2, ArrowRight } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Grant, GrantStatus, StartupStage, formatAmount, getDaysUntilDeadline } from '@/types/database';
import { grantsData } from '@/data/grants';

type FilterState = {
  stages: StartupStage[];
  status: GrantStatus[];
  providers: string[];
  amountRanges: string[];
};

const amountRanges = [
  { label: '< ₹5L', min: 0, max: 500000 },
  { label: '₹5L - ₹10L', min: 500000, max: 1000000 },
  { label: '₹10L - ₹50L', min: 1000000, max: 5000000 },
  { label: '₹50L - ₹1Cr', min: 5000000, max: 10000000 },
  { label: '> ₹1Cr', min: 10000000, max: Infinity },
];

const providers = ['DST', 'BIRAC', 'SINE', 'DSSE', 'MeitY', 'DBT', 'TDB'];
const stages: StartupStage[] = ['ideation', 'building', 'launching', 'scaling'];
const statuses: GrantStatus[] = ['open', 'closing_soon', 'closed'];

function getStatusColor(status: GrantStatus): string {
  switch (status) {
    case 'open': return 'bg-status-open text-white';
    case 'closing_soon': return 'bg-status-closing-soon text-white';
    case 'closed': return 'bg-status-closed text-white';
  }
}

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

export default function Grants() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState<FilterState>({
    stages: [],
    status: [],
    providers: [],
    amountRanges: [],
  });

  const filteredGrants = useMemo(() => {
    let result = grantsData;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (grant) =>
          grant.name.toLowerCase().includes(query) ||
          grant.provider.toLowerCase().includes(query) ||
          grant.description.toLowerCase().includes(query)
      );
    }

    // Stage filter
    if (filters.stages.length > 0) {
      result = result.filter((grant) =>
        grant.stage?.some((s) => filters.stages.includes(s))
      );
    }

    // Status filter
    if (filters.status.length > 0) {
      result = result.filter((grant) => filters.status.includes(grant.status));
    }

    // Provider filter
    if (filters.providers.length > 0) {
      result = result.filter((grant) =>
        filters.providers.includes(grant.provider)
      );
    }

    // Amount filter
    if (filters.amountRanges.length > 0) {
      result = result.filter((grant) => {
        return filters.amountRanges.some((rangeLabel) => {
          const range = amountRanges.find((r) => r.label === rangeLabel);
          if (!range) return false;
          const amount = grant.amount_max || grant.amount_min || 0;
          return amount >= range.min && amount < range.max;
        });
      });
    }

    return result;
  }, [searchQuery, filters]);

  const toggleFilter = (category: keyof FilterState, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [category]: prev[category].includes(value as never)
        ? prev[category].filter((v) => v !== value)
        : [...prev[category], value],
    }));
  };

  const clearFilters = () => {
    setFilters({ stages: [], status: [], providers: [], amountRanges: [] });
    setSearchQuery('');
  };

  const activeFilterCount =
    filters.stages.length +
    filters.status.length +
    filters.providers.length +
    filters.amountRanges.length;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Stages */}
      <div>
        <h4 className="font-medium mb-3">Stage</h4>
        <div className="space-y-2">
          {stages.map((stage) => (
            <div key={stage} className="flex items-center gap-2">
              <Checkbox
                id={`stage-${stage}`}
                checked={filters.stages.includes(stage)}
                onCheckedChange={() => toggleFilter('stages', stage)}
              />
              <Label htmlFor={`stage-${stage}`} className="text-sm cursor-pointer">
                {getStageLabel(stage)}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Status */}
      <div>
        <h4 className="font-medium mb-3">Status</h4>
        <div className="space-y-2">
          {statuses.map((status) => (
            <div key={status} className="flex items-center gap-2">
              <Checkbox
                id={`status-${status}`}
                checked={filters.status.includes(status)}
                onCheckedChange={() => toggleFilter('status', status)}
              />
              <Label htmlFor={`status-${status}`} className="text-sm cursor-pointer capitalize">
                {status.replace('_', ' ')}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Provider */}
      <div>
        <h4 className="font-medium mb-3">Provider</h4>
        <div className="space-y-2">
          {providers.map((provider) => (
            <div key={provider} className="flex items-center gap-2">
              <Checkbox
                id={`provider-${provider}`}
                checked={filters.providers.includes(provider)}
                onCheckedChange={() => toggleFilter('providers', provider)}
              />
              <Label htmlFor={`provider-${provider}`} className="text-sm cursor-pointer">
                {provider}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Amount Range */}
      <div>
        <h4 className="font-medium mb-3">Amount Range</h4>
        <div className="space-y-2">
          {amountRanges.map((range) => (
            <div key={range.label} className="flex items-center gap-2">
              <Checkbox
                id={`amount-${range.label}`}
                checked={filters.amountRanges.includes(range.label)}
                onCheckedChange={() => toggleFilter('amountRanges', range.label)}
              />
              <Label htmlFor={`amount-${range.label}`} className="text-sm cursor-pointer">
                {range.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <Button variant="outline" onClick={clearFilters} className="w-full">
          Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <div className="bg-primary py-12">
          <div className="container">
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Grants & Funding
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl">
              Explore 20+ funding opportunities from ₹2L to ₹1Cr+ across various stages and domains
            </p>
          </div>
        </div>

        <div className="container py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar - Desktop */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-24 bg-card rounded-lg border p-6">
                <h3 className="font-semibold mb-4">Filters</h3>
                <FilterContent />
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Search and Mobile Filter */}
              <div className="flex gap-3 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search grants..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden">
                      <Filter className="h-4 w-4 mr-2" />
                      Filters
                      {activeFilterCount > 0 && (
                        <Badge className="ml-2">{activeFilterCount}</Badge>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                      <SheetDescription>
                        Narrow down your search
                      </SheetDescription>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterContent />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              {/* Active Filters */}
              {activeFilterCount > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {filters.stages.map((stage) => (
                    <Badge key={stage} variant="secondary" className="gap-1">
                      {getStageLabel(stage)}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => toggleFilter('stages', stage)}
                      />
                    </Badge>
                  ))}
                  {filters.status.map((status) => (
                    <Badge key={status} variant="secondary" className="gap-1 capitalize">
                      {status.replace('_', ' ')}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => toggleFilter('status', status)}
                      />
                    </Badge>
                  ))}
                  {filters.providers.map((provider) => (
                    <Badge key={provider} variant="secondary" className="gap-1">
                      {provider}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => toggleFilter('providers', provider)}
                      />
                    </Badge>
                  ))}
                  {filters.amountRanges.map((range) => (
                    <Badge key={range} variant="secondary" className="gap-1">
                      {range}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => toggleFilter('amountRanges', range)}
                      />
                    </Badge>
                  ))}
                </div>
              )}

              {/* Results count */}
              <p className="text-sm text-muted-foreground mb-4">
                Showing {filteredGrants.length} grants
              </p>

              {/* Grant Cards */}
              <div className="grid gap-4">
                {filteredGrants.map((grant) => {
                  const daysLeft = grant.deadline ? getDaysUntilDeadline(grant.deadline) : null;
                  return (
                    <Link key={grant.id} to={`/grants/${grant.id}`}>
                      <Card className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex flex-col md:flex-row md:items-start gap-4">
                            <div className="flex-1">
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                                    {grant.name}
                                  </h3>
                                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                                    <Building2 className="h-4 w-4" />
                                    {grant.provider}
                                  </div>
                                </div>
                                <Badge className={getStatusColor(grant.status)}>
                                  {grant.status.replace('_', ' ')}
                                </Badge>
                              </div>

                              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                                {grant.description}
                              </p>

                              <div className="flex flex-wrap items-center gap-2">
                                {grant.stage?.map((s) => (
                                  <Badge key={s} variant="outline" className="text-xs">
                                    {getStageLabel(s)}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            <div className="flex flex-row md:flex-col items-center md:items-end gap-4 md:gap-2 md:text-right shrink-0">
                              <div>
                                <div className="text-lg font-bold text-accent">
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
                              </div>
                              {daysLeft !== null && (
                                <div className="flex items-center gap-1 text-sm">
                                  <Calendar className="h-4 w-4" />
                                  <span className={daysLeft <= 7 ? 'text-destructive font-medium' : 'text-muted-foreground'}>
                                    {daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed'}
                                  </span>
                                </div>
                              )}
                              <Button variant="ghost" size="sm" className="gap-1">
                                View Details
                                <ArrowRight className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}

                {filteredGrants.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No grants found matching your criteria.</p>
                    <Button variant="link" onClick={clearFilters}>
                      Clear all filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
