'use client';

import React, { useState, useEffect } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import { TerminalWindow, EnvelopeSimple, List, X, Sun, Moon } from '@phosphor-icons/react';
import { personalInfo } from '../data/portfolioData';

const navLinks = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Capabilities', href: '#skills', id: 'skills' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Credentials', href: '#certifications', id: 'certifications' },
  { name: 'Education', href: '#education', id: 'education' }
];

export default function Navbar({ theme, onToggleTheme, onOpenContact, onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 h-16 flex items-center transition-all duration-300 ${
        scrolled
          ? 'bg-zinc-50/85 dark:bg-zinc-950/85 backdrop-blur-xl border-b border-zinc-200/80 dark:border-zinc-800/80'
          : 'bg-transparent'
      }`}
    >
      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-teal-400 focus:text-zinc-950 focus:font-mono focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Identity */}
          <a href="#about" className="group flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-zinc-300 dark:border-zinc-800 group-hover:border-teal-500 transition-colors bg-zinc-900">
              <img
                src="/favicon.png"
                alt={personalInfo.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-bold text-base tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                {personalInfo.name}
              </span>
              <span className="hidden sm:inline-block text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                / Security & Risk
              </span>
            </div>
          </a>

          {/* Single-Line Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-zinc-200/60 dark:bg-zinc-900/70 border border-zinc-300/60 dark:border-zinc-800/80"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-white dark:bg-zinc-800 text-teal-700 dark:text-teal-300 shadow-xs font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Desktop Action Controls */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-teal-500/50 transition-all active:scale-[0.98]"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun weight="duotone" className="w-4 h-4 text-teal-400" />
              ) : (
                <Moon weight="duotone" className="w-4 h-4 text-teal-700" />
              )}
            </button>

            <button
              onClick={onOpenTerminal}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/80 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-mono hover:border-teal-500/50 transition-all active:scale-[0.98] whitespace-nowrap"
            >
              <TerminalWindow weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>Launch Console</span>
              <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-zinc-300/70 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                ⌘K
              </kbd>
            </button>

            <button
              onClick={onOpenContact}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-400 hover:bg-teal-300 text-zinc-950 font-semibold text-xs transition-all duration-200 active:scale-[0.98] whitespace-nowrap shadow-sm"
            >
              <EnvelopeSimple weight="bold" className="w-4 h-4" />
              <span>Initiate Contact</span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun weight="duotone" className="w-4 h-4 text-teal-400" />
              ) : (
                <Moon weight="duotone" className="w-4 h-4 text-teal-700" />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X weight="bold" className="w-5 h-5" /> : <List weight="bold" className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-4 top-18 p-4 rounded-2xl precision-surface shadow-2xl space-y-2 z-50">
          <div className="grid grid-cols-2 gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-medium ${
                  activeSection === link.id
                    ? 'bg-teal-500/15 text-teal-700 dark:text-teal-300 font-semibold border border-teal-500/30'
                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/50 dark:hover:bg-zinc-900'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-zinc-200/80 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 text-xs font-mono whitespace-nowrap"
            >
              <TerminalWindow weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>Launch Console</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-teal-400 text-zinc-950 font-semibold text-xs whitespace-nowrap"
            >
              <EnvelopeSimple weight="bold" className="w-4 h-4" />
              <span>Initiate Contact</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
