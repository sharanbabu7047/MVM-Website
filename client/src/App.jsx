import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { HighlightsSection } from './components/HighlightsSection';
import { AcademicsSection } from './components/AcademicsSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ApplyModal } from './components/ApplyModal';

export default function App() {
  const [applyOpen, setApplyOpen] = useState(false);
  const openApply = () => setApplyOpen(true);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      <Header onApply={openApply} />

      <main id="main">
        <HeroSection />
        <AboutSection />
        <HighlightsSection />
        <AcademicsSection onApply={openApply} />
        <AdmissionsSection onApply={openApply} />
        <ContactSection />
      </main>

      <Footer />

      <ApplyModal open={applyOpen} onClose={() => setApplyOpen(false)} />
    </>
  );
}
