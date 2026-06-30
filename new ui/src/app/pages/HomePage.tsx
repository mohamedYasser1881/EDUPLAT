import { HeroSection } from '../components/home/HeroSection';
import { CoursesSection } from '../components/home/CoursesSection';
import { TracksSection } from '../components/home/TracksSection';
import { EventsSection } from '../components/home/EventsSection';
import { FloatingStatsWidget } from '../components/home/FloatingStatsWidget';
import { SponsorsSection } from '../components/home/SponsorsSection';
import { FeedbackSection } from '../components/home/FeedbackSection';

export function HomePage() {
  return (
    <div className="relative">
      {/* Floating Stats Widget */}
      <FloatingStatsWidget />
      
      <HeroSection />
      <CoursesSection />
      <SponsorsSection />
      <TracksSection />
      <EventsSection />
      <FeedbackSection />
    </div>
  );
}