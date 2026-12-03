import { useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SegmentStrip } from './components/SegmentStrip';
import { CorePillars } from './components/CorePillars';
import { ModulesExplorer } from './components/ModulesExplorer';
import { PortalsBento } from './components/PortalsBento';
import { OnboardingSteps } from './components/OnboardingSteps';
import { Pricing } from './components/Pricing';
import { Integrations } from './components/Integrations';
import { FaqAccordion } from './components/FaqAccordion';
import { CtaBanner } from './components/CtaBanner';
import { DemoModal, LoginModal } from './components/DemoModal';
import { Footer } from './components/Footer';

export function App() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');
  const [loginOpen, setLoginOpen] = useState(false);

  const openDemo = (plan = '') => {
    setSelectedPlan(plan);
    setDemoOpen(true);
  };

  return (
    <>
      <Preloader />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:rounded-lg focus:bg-brand-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onOpenDemo={openDemo} onOpenLogin={() => setLoginOpen(true)} />

      <main id="main-content">
        <Hero onOpenDemo={openDemo} />
        <SegmentStrip />
        <CorePillars />
        <ModulesExplorer />
        <PortalsBento />
        <OnboardingSteps />
        <Pricing onOpenDemo={openDemo} />
        <Integrations />
        <FaqAccordion />
        <CtaBanner onOpenDemo={openDemo} />
      </main>

      <Footer onOpenDemo={openDemo} />

      <DemoModal
        open={demoOpen}
        initialPlan={selectedPlan}
        onClose={() => setDemoOpen(false)}
      />
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSwitchToDemo={() => openDemo()}
      />
    </>
  );
}

export default App;
