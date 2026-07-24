import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Resume from './components/Resume';
import Projects from './components/Projects';
import GithubCTA from './components/GithubCTA';
import Contact from './components/Contact';
import ProgressBar from './components/ProgressBar';
import ScrollToTop from './components/ScrollToTop';
import SectionDivider from './components/SectionDivider';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import FloatingCode from './components/FloatingCode';
import KeyboardShortcuts from './components/KeyboardShortcuts';
import EasterEgg from './components/EasterEgg';
import ParticleBackground from './components/ParticleBackground';
import InteractiveTerminal from './components/InteractiveTerminal';

export default function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <div className="font-poppins">
      {loading && <Loader onComplete={handleLoadComplete} />}
      <ParticleBackground />
      <CustomCursor />
      <FloatingCode />
      <ProgressBar />
      <Navbar />
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Resume />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <GithubCTA />
      <SectionDivider />
      <Contact />
      <ScrollToTop />
      <InteractiveTerminal />
      <KeyboardShortcuts />
      <EasterEgg />
    </div>
  );
}
