import React, { useState, useEffect } from 'react';
import AeroShards from './components/AeroShards';
import AeroControls from './components/AeroControls';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import CertificationsSection from './components/CertificationsSection';
import EducationSection from './components/EducationSection';
import TerminalConsole from './components/TerminalConsole';
import ContactModal from './components/ContactModal';
import Footer from './components/Footer';

export default function App() {
  const defaultAeroConfig = {
    shardCount: 32,
    speed: 0.8,
    turbulence: 0.6,
    glow: 0.75,
    interactionMode: 'repel',
    grain: true
  };

  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('rafif-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  const [aeroConfig, setAeroConfig] = useState(defaultAeroConfig);
  const [contactOpen, setContactOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('rafif-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setTerminalOpen(false);
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const resetAeroConfig = () => setAeroConfig(defaultAeroConfig);

  return (
    <div className="relative min-h-[100dvh] bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 overflow-x-hidden transition-colors duration-300">
      {/* 3D Interactive Crystalline Shard Canvas */}
      <AeroShards {...aeroConfig} theme={theme} />

      {/* Top Navigation */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenContact={() => setContactOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* Main Content */}
      <main id="main-content" className="relative z-10">
        <Hero
          theme={theme}
          onOpenContact={() => setContactOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificationsSection />
        <EducationSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenContact={() => setContactOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* Interactive Environment & Physics Dock */}
      <AeroControls
        config={aeroConfig}
        setConfig={setAeroConfig}
        resetConfig={resetAeroConfig}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Interactive Security Terminal Modal */}
      <TerminalConsole
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Contact Dispatch Modal */}
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
