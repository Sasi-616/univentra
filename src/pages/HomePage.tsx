import { Hero } from '../components/Hero';
import { SegmentStrip } from '../components/SegmentStrip';
import { CorePillars } from '../components/CorePillars';
import { SplitShowcases } from '../components/SplitShowcases';
import { PortalsBento } from '../components/PortalsBento';
import { Pricing } from '../components/Pricing';
import { Testimonials } from '../components/Testimonials';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaBanner } from '../components/CtaBanner';

interface HomePageProps {
  onOpenDemo: (plan?: string) => void;
}

export function HomePage({ onOpenDemo }: HomePageProps) {
  return (
    <>
      <Hero onOpenDemo={onOpenDemo} />
      <SegmentStrip />
      <CorePillars />
      <SplitShowcases />
      <PortalsBento />
      <Pricing onOpenDemo={onOpenDemo} />
      <Testimonials />
      <FaqAccordion />
      <CtaBanner onOpenDemo={onOpenDemo} />
    </>
  );
}
