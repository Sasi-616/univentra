import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Preloader } from './components/Preloader';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';
import { HomePage } from './pages/HomePage';
import { FeaturesPage } from './pages/FeaturesPage';
import { PortalsPage } from './pages/PortalsPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

export function App() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');

  const openDemo = (plan = '') => {
    setSelectedPlan(plan);
    setDemoOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Preloader />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:rounded-lg focus:bg-brand-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onOpenDemo={openDemo} />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage onOpenDemo={openDemo} />} />
          <Route path="/features" element={<FeaturesPage onOpenDemo={openDemo} />} />
          <Route path="/portals" element={<PortalsPage onOpenDemo={openDemo} />} />
          <Route path="/pricing" element={<PricingPage onOpenDemo={openDemo} />} />
          <Route path="/about" element={<AboutPage onOpenDemo={openDemo} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<HomePage onOpenDemo={openDemo} />} />
        </Routes>
      </main>

      <Footer onOpenDemo={openDemo} />

      <DemoModal
        open={demoOpen}
        initialPlan={selectedPlan}
        onClose={() => setDemoOpen(false)}
      />
    </BrowserRouter>
  );
}

export default App;
