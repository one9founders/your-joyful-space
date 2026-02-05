import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useNavigate } from 'react-router-dom';
import { StartupStage, stageInfo } from '@/types/database';

const stages: StartupStage[] = ['ideation', 'building', 'launching', 'scaling', 'giving_back'];

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState<StartupStage | null>(null);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleStageSelect = (stage: StartupStage) => {
    setSelectedStage(stage);
    navigate(`/journey?stage=${stage}`);
  };

  return (
    <section className="relative bg-gradient-to-br from-primary via-primary to-iitb-blue-dark py-16 md:py-24 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-white/30 rounded-full" />
        <div className="absolute top-40 right-20 w-24 h-24 border border-white/20 rounded-full" />
        <div className="absolute bottom-20 left-1/4 w-16 h-16 border border-white/20 rounded-full" />
        <div className="absolute bottom-10 right-1/3 w-40 h-40 border border-white/10 rounded-full" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main heading */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Navigate Your Startup Journey
            <span className="block mt-2 text-accent">at IIT Bombay</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Discover grants, programs, mentors, and resources to build your startup from idea to scale
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search grants, programs, faculty, resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-base bg-white border-0 shadow-lg rounded-xl"
              />
            </div>
            <Button 
              type="submit" 
              size="lg" 
              className="h-14 px-8 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-xl shadow-lg"
            >
              Search
            </Button>
          </form>

          {/* Stage selector */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-white/80">I am a...</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="outline" 
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white"
                >
                  {selectedStage ? stageInfo[selectedStage].label : 'Select your stage'}
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-56">
                {stages.map((stage) => (
                  <DropdownMenuItem 
                    key={stage}
                    onClick={() => handleStageSelect(stage)}
                    className="flex flex-col items-start py-3"
                  >
                    <span className="font-medium">{stageInfo[stage].label}</span>
                    <span className="text-xs text-muted-foreground">{stageInfo[stage].description}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </section>
  );
}
