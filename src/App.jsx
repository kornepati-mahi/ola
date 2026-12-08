import { useCallback, useEffect, useRef, useState } from 'react';
import {
  navigateToSection,
  pathForSection,
  sectionFromLocation,
} from './utils/navigation';
import Navbar from './components/Navbar';
import HeroCanvas from './components/HeroCanvas';
import AboutSection from './components/AboutSection';
import SpecsSection from './components/SpecsSection';
import SavingsCalculatorSection from './components/SavingsCalculatorSection';
import Gen3PlatformSection from './components/Gen3PlatformSection';
import EditionsSection from './components/EditionsSection';
import InstagramReelsSection from './components/InstagramReelsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingSocialButtons from './components/FloatingSocialButtons';

export default function App() {
  const heroSectionRef = useRef(null);
  const [selectedEdition, setSelectedEdition] = useState('');

  const scrollToContact = useCallback(() => {
    navigateToSection('contact');
  }, []);

  // Normalize any incoming /#section hash into a clean path and handle browser back/forward
  useEffect(() => {
    const syncFromUrl = (behavior = 'auto') => {
      const targetId = sectionFromLocation();
      const cleanPath = pathForSection(targetId);

      if (window.location.hash || window.location.pathname !== cleanPath) {
        window.history.replaceState(null, '', cleanPath);
      }

      if (targetId && targetId !== 'home') {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior });
        }
      }
    };

    syncFromUrl('auto');
    const onPopState = () => syncFromUrl('smooth');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleJumpToChapter = useCallback((anchorProgress) => {
    const heroEl = heroSectionRef.current;
    if (!heroEl) return;

    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState(null, '', '/');
    }

    const top = heroEl.offsetTop;
    const scrollable = Math.max(0, heroEl.offsetHeight - window.innerHeight);
    const targetY = top + scrollable * anchorProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }, []);

  const handleSelectEditionForBooking = useCallback(
    (editionName) => {
      setSelectedEdition(editionName);
      scrollToContact();
    },
    [scrollToContact]
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#060606] font-sans text-[#EDE8E0]">
      <Navbar />
      <main>
        <HeroCanvas sectionRef={heroSectionRef} />
        <AboutSection />
        <SpecsSection />
        <SavingsCalculatorSection />
        <Gen3PlatformSection />
        <EditionsSection
          onJumpToChapter={handleJumpToChapter}
          onSelectEditionForBooking={handleSelectEditionForBooking}
        />
        <InstagramReelsSection />
        <ContactSection selectedEdition={selectedEdition} />
      </main>
      <Footer />
      <FloatingSocialButtons />
    </div>
  );
}
