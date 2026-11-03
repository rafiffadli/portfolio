'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  TerminalWindow,
  ShieldCheck,
  LinkedinLogo,
  GithubLogo,
  EnvelopeSimple,
  CheckCircle,
  Buildings,
  LockKey,
  Broadcast
} from '@phosphor-icons/react';
import { personalInfo, ecosystemLogos } from '../data/portfolioData';

export default function Hero({ onOpenContact, onOpenTerminal }) {
  const [activeDossierTab, setActiveDossierTab] = useState('posture');
  const reduce = useReducedMotion();

  return (
    <>
      {/* SECTION 1: ASYMMETRIC SPLIT HERO (Viewport-fit, pt-24 cap, 4-element stack discipline) */}
      <section
        id="about"
        className="relative min-h-[100dvh] pt-20 md:pt-24 pb-16 flex items-center overflow-hidden"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column (7 cols): Strictly 4 text elements (Eyebrow, Headline, Subtext, CTAs) */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6 text-left"
            >
              {/* Element 1: Eyebrow #1 (1 of 3 allowed across the page) */}
              <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-teal-600 dark:text-teal-400">
                IT Security & Risk Specialist
              </div>

              {/* Element 2: Headline (2-line architectural hierarchy, italic descender clearance) */}
              <h1 className="font-display font-bold tracking-tight text-zinc-900 dark:text-zinc-100 text-4xl sm:text-5xl lg:text-6xl leading-[1.12] pb-1">
                <span className="block">Rafif Fadli.</span>
                <span className="block text-zinc-600 dark:text-zinc-400 font-normal mt-1">
                  Securing critical systems &{' '}
                  <span className="italic font-semibold text-zinc-900 dark:text-zinc-100">
                    vibe coding
                  </span>{' '}
                  for fun.
                </span>
              </h1>

              {/* Element 3: Subtext (16 words, <= 3 lines, <= 65ch) */}
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-[58ch]">
                {personalInfo.shortSubhead}
              </p>

              {/* Element 4: CTAs (1 Primary + 1 Secondary, single-line labels) */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#experience"
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-400 hover:bg-teal-300 text-zinc-950 font-semibold text-sm transition-all duration-200 active:scale-[0.98] whitespace-nowrap shadow-sm"
                >
                  <span>Explore Experience</span>
                  <ArrowUpRight
                    weight="bold"
                    className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>

                <button
                  onClick={onOpenTerminal}
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl precision-surface text-zinc-800 dark:text-zinc-200 hover:border-teal-500/50 text-sm font-mono transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
                >
                  <TerminalWindow weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span>Launch Console</span>
                </button>
              </div>
            </motion.div>

            {/* Right Column (5 cols): Real Portrait + Interactive Security Identity Dossier */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl precision-surface p-6 sm:p-7 relative overflow-hidden">
                {/* Identity Header with Real Portrait Squircle */}
                <div className="flex items-center gap-4 pb-5 mb-5 border-b border-zinc-200/80 dark:border-zinc-800/80">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border border-zinc-300 dark:border-zinc-700 shrink-0 bg-zinc-900 shadow-md">
                    <img
                      src="/favicon.png"
                      alt="Portrait of Rafif Fadli"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display font-bold text-lg text-zinc-900 dark:text-zinc-100 truncate">
                        {personalInfo.name}
                      </h2>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-teal-500/15 border border-teal-500/30 text-teal-700 dark:text-teal-300 text-[11px] font-mono shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                        <span>Active</span>
                      </span>
                    </div>
                    <p className="text-xs font-mono text-teal-700 dark:text-teal-400 mt-0.5 truncate">
                      Revenue Monster / Fintech Defense
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>

                {/* Interactive Dossier Switcher */}
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900/90 border border-zinc-300/60 dark:border-zinc-800 mb-5 text-xs font-mono">
                  {[
                    { id: 'posture', label: 'Assignment' },
                    { id: 'domains', label: 'Specialties' },
                    { id: 'channels', label: 'Channels' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveDossierTab(tab.id)}
                      className={`py-1.5 rounded-lg transition-all ${
                        activeDossierTab === tab.id
                          ? 'bg-white dark:bg-zinc-800 text-teal-700 dark:text-teal-300 font-semibold shadow-2xs'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab 1: Active Assignment */}
                {activeDossierTab === 'posture' && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-zinc-100/90 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800/80">
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-1 tabular-nums">
                        <span>Current Role</span>
                        <span className="text-teal-600 dark:text-teal-400">2026 - Present</span>
                      </div>
                      <div className="font-display font-bold text-base text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                        <Buildings weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                        <span>Revenue Monster</span>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                        Spearheading IT security posture, payment tokenization governance, and zero-trust compliance across fintech infrastructure.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                      <div className="p-3 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/50 border border-zinc-200/70 dark:border-zinc-800/80">
                        <div className="text-zinc-500 dark:text-zinc-400 text-[11px]">Primary Focus</div>
                        <div className="text-zinc-900 dark:text-zinc-100 font-semibold mt-0.5">
                          IT Risk & SecOps
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/50 border border-zinc-200/70 dark:border-zinc-800/80">
                        <div className="text-zinc-500 dark:text-zinc-400 text-[11px]">Academic Standing</div>
                        <div className="text-zinc-900 dark:text-zinc-100 font-semibold mt-0.5">
                          B.IT Cyber Security (Hons)
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 2: Core Specialties */}
                {activeDossierTab === 'domains' && (
                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-start gap-3 p-3 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/80">
                      <LockKey weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-zinc-900 dark:text-zinc-100">
                          Threat Intelligence & CVE Analytics
                        </div>
                        <div className="text-zinc-500 dark:text-zinc-400 font-mono text-[11px] mt-0.5">
                          CrowdStrike Falcon / SecurityScoreCard / Power BI
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/80">
                      <Broadcast weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-zinc-900 dark:text-zinc-100">
                          Enterprise Wireless & NOC Engineering
                        </div>
                        <div className="text-zinc-500 dark:text-zinc-400 font-mono text-[11px] mt-0.5">
                          Aruba / Ruckus SmartZone / Cisco Meraki / CCNA
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/80">
                      <ShieldCheck weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-zinc-900 dark:text-zinc-100">
                          Hospitality & Fintech SLA Resilience
                        </div>
                        <div className="text-zinc-500 dark:text-zinc-400 font-mono text-[11px] mt-0.5">
                          Hyatt, Shangri-La, Marriott & Payment Gateways
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 3: Direct Channels */}
                {activeDossierTab === 'channels' && (
                  <div className="space-y-2.5 text-xs font-mono">
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 hover:border-teal-500/50 transition-colors"
                    >
                      <span className="flex items-center gap-2.5 text-zinc-800 dark:text-zinc-200">
                        <LinkedinLogo weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                        <span>linkedin.com/in/{personalInfo.linkedinUsername}</span>
                      </span>
                      <ArrowUpRight weight="bold" className="w-3.5 h-3.5 text-zinc-400" />
                    </a>

                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 hover:border-teal-500/50 transition-colors"
                    >
                      <span className="flex items-center gap-2.5 text-zinc-800 dark:text-zinc-200">
                        <GithubLogo weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                        <span>github.com/rafiffadli</span>
                      </span>
                      <ArrowUpRight weight="bold" className="w-3.5 h-3.5 text-zinc-400" />
                    </a>

                    <button
                      onClick={onOpenContact}
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-700 dark:text-teal-300 hover:bg-teal-500/20 transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <EnvelopeSimple weight="duotone" className="w-4 h-4" />
                        <span>{personalInfo.email}</span>
                      </span>
                      <ArrowUpRight weight="bold" className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Card Footer */}
                <div className="mt-5 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 text-teal-700 dark:text-teal-400">
                    <CheckCircle weight="duotone" className="w-3.5 h-3.5" />
                    <span>5x Accredited Credentials</span>
                  </span>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-zinc-900 dark:hover:text-zinc-200 underline underline-offset-4 transition-colors"
                  >
                    LinkedIn Profile
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ARCHITECTURAL METRICS & ECOSYSTEM LOGO WALL (Lives under Hero, Logo-Only rule) */}
      <section
        aria-label="Operational Impact and Vendor Ecosystem"
        className="relative z-10 py-12 border-y border-zinc-200/80 dark:border-zinc-900 bg-zinc-100/50 dark:bg-zinc-950/60 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* 3 Architectural Impact Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x divide-zinc-200 dark:divide-zinc-800/80">
            {personalInfo.stats.map((stat, idx) => (
              <div key={idx} className="md:px-8 first:md:pl-0 last:md:pr-0">
                <div className="text-3xl sm:text-4xl font-display font-bold text-zinc-900 dark:text-zinc-100 tabular-nums tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-teal-700 dark:text-teal-400 mt-1">
                  {stat.label}
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Ecosystem SVG Logo Wall (Strictly Logo-Only per Section 4.8) */}
          <div className="pt-8 border-t border-zinc-200/70 dark:border-zinc-900 flex flex-wrap items-center justify-between gap-8">
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              Enterprise ecosystems administered & audited
            </span>
            <div className="flex flex-wrap items-center gap-8 sm:gap-12">
              {ecosystemLogos.map((logo) => (
                <img
                  key={logo.slug}
                  src={`https://cdn.simpleicons.org/${logo.slug}/71717a`}
                  alt={logo.name}
                  className="h-6 sm:h-7 w-auto opacity-75 hover:opacity-100 transition-opacity duration-200"
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
