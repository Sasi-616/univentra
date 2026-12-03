import { Hero } from '../components/Hero';
import { CorePillars } from '../components/CorePillars';
import { ModulesExplorer } from '../components/ModulesExplorer';
import { Testimonials } from '../components/Testimonials';
import { FaqAccordion } from '../components/FaqAccordion';
import { Pricing } from '../components/Pricing';
import { CtaBanner } from '../components/CtaBanner';

interface HomePageProps {
  onOpenDemo: (plan?: string) => void;
}

export function HomePage({ onOpenDemo }: HomePageProps) {
  return (
    <>
      <Hero onOpenDemo={onOpenDemo} />
      <CorePillars onOpenDemo={onOpenDemo} />
      <ModulesExplorer />
      <Testimonials />
      <FaqAccordion onOpenDemo={onOpenDemo} />
      <Pricing onOpenDemo={onOpenDemo} />
      <CtaBanner onOpenDemo={onOpenDemo} />
    </>
  );
}
