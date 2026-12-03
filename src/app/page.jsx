'use client';

import React, { useState, useEffect, useCallback } from 'react';
import AeroShards from '../components/AeroShards';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import SkillsSection from '../components/SkillsSection';
import ExperienceSection from '../components/ExperienceSection';
import ProjectsSection from '../components/ProjectsSection';
import CertificationsSection from '../components/CertificationsSection';
import EducationSection from '../components/EducationSection';
import TerminalConsole from '../components/TerminalConsole';
import ContactModal from '../components/ContactModal';
import Footer from '../components/Footer';

const aeroConfig = {
  shardCount: 32,
  speed: 0.8,
  turbulence: 0.6,
  glow: 0.75,
  interactionMode: 'repel',
  grain: true
};

export default function Home() {
  const [theme, setTheme] = useState('dark');
  const [mounted, setMounted] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Cross-section interactive state
  const [activeSkillTab, setActiveSkillTab] = useState('core');
  const [skillQuery, setSkillQuery] = useState('');
  const [selectedExpId, setSelectedExpId] = useState('SEC-RM-2026');

  useEffect(() => {
    setMounted(true);
    const saved = window.localStorage.getItem('rafif-theme');
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('rafif-theme', theme);
  }, [theme, mounted]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const target = e.target;
      const isTypingField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === '/' && !isTypingField && !contactOpen && !terminalOpen) {
        e.preventDefault();
        setTerminalOpen(true);
      } else if (e.key === 'Escape') {
        setTerminalOpen(false);
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [contactOpen, terminalOpen]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleNavigateSkill = useCallback((tabId = 'core', query = '') => {
    setActiveSkillTab(tabId);
    setSkillQuery(query);
    const el = document.getElementById('skills');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleNavigateExperience = useCallback((expId) => {
    if (expId) {
      setSelectedExpId(expId);
    }
    const el = document.getElementById('experience');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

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
          onNavigateSkill={handleNavigateSkill}
          onNavigateExperience={handleNavigateExperience}
        />
        <SkillsSection
          activeTab={activeSkillTab}
          onTabChange={setActiveSkillTab}
          searchQuery={skillQuery}
          onSearchChange={setSkillQuery}
          onNavigateExperience={handleNavigateExperience}
        />
        <ExperienceSection
          selectedExpId={selectedExpId}
          onSelectExpId={setSelectedExpId}
          onNavigateSkill={handleNavigateSkill}
        />
        <ProjectsSection />
        <CertificationsSection />
        <EducationSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenContact={() => setContactOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* Interactive Security Terminal Modal */}
      <TerminalConsole
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSetTheme={setTheme}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* Contact Dispatch Modal */}
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
