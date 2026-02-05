import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { QuickActions } from '@/components/home/QuickActions';
import { StatsBar } from '@/components/home/StatsBar';
import { NavigationCards } from '@/components/home/NavigationCards';
import { FeaturedSection } from '@/components/home/FeaturedSection';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <QuickActions />
        <StatsBar />
        <NavigationCards />
        <FeaturedSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
