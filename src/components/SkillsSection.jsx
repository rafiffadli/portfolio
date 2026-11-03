'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  BugBeetle,
  Detective,
  Crosshair,
  Pulse,
  Stack,
  Broadcast,
  GitMerge,
  ArrowsSplit,
  SlidersHorizontal,
  CloudCheck,
  WifiHigh,
  ShieldWarning,
  LockKey,
  ChartBar,
  Cloud,
  ChartLineUp,
  MagnifyingGlass,
  BookOpenText
} from '@phosphor-icons/react';
import { skillsData } from '../data/portfolioData';

const iconMap = {
  ShieldCheck,
  BugBeetle,
  Detective,
  Radar: Crosshair,
  Pulse,
  Stack,
  Broadcast,
  GitMerge,
  ArrowsSplit,
  SlidersHorizontal,
  CloudCheck,
  WifiHigh,
  ShieldWarning,
  LockKey,
  ChartBar,
  Cloud,
  ChartLineUp,
  MagnifyingGlass,
  BookOpenText
};

const tabs = [
  { id: 'core', name: 'Core Defense & Risk', icon: ShieldCheck, count: skillsData.core.length },
  { id: 'networking', name: 'Network Architecture', icon: Broadcast, count: skillsData.networking.length },
  { id: 'tools', name: 'Security & NOC Telemetry', icon: Crosshair, count: skillsData.tools.length },
  { id: 'frameworks', name: 'Governance Standards', icon: BookOpenText, count: skillsData.frameworks.length }
];

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('core');
  const reduce = useReducedMotion();

  const currentItems = skillsData[activeTab] || [];
  const isFrameworks = activeTab === 'frameworks';

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vertical-Stacked Section Header (No Eyebrow per Section 4.7 Eyebrow Restraint) */}
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Security, Telemetry & Network Stack
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed max-w-[60ch]">
            Engineered across enterprise threat intelligence, high-density wireless controllers, and regulatory risk governance.
          </p>
        </div>

        {/* Category Switcher */}
        <div
          role="tablist"
          aria-label="Technical capability categories"
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 active:scale-[0.98] ${
                  isActive
                    ? 'bg-teal-400 text-zinc-950 font-semibold shadow-sm'
                    : 'precision-surface text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Icon weight={isActive ? 'bold' : 'duotone'} className="w-4 h-4" />
                <span>{tab.name}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[11px] font-mono tabular-nums ${
                    isActive
                      ? 'bg-zinc-950/15 text-zinc-950'
                      : 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Bento Grid (Exact cell count, visual diversity in featured cells, zero progress bars) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? false : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`grid grid-cols-1 gap-5 ${
              isFrameworks ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {currentItems.map((item, idx) => {
              const Icon = iconMap[item.icon] || ShieldCheck;
              const isFeatured = Boolean(item.featured);
              const spanClass = isFrameworks
                ? isFeatured
                  ? 'md:col-span-2'
                  : 'md:col-span-1'
                : isFeatured
                  ? 'md:col-span-2 lg:col-span-2'
                  : 'md:col-span-1 lg:col-span-1';

              return (
                <div
                  key={item.name}
                  className={`group rounded-2xl precision-surface overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-teal-500/40 ${spanClass}`}
                >
                  {/* Featured Bento Cell includes Visual Photography Header */}
                  {isFeatured && item.image && (
                    <div className="relative h-36 sm:h-40 w-full overflow-hidden border-b border-zinc-200/60 dark:border-zinc-800/80">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 dark:opacity-65"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/35 to-transparent" />
                      <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between">
                        <span className="text-[11px] font-mono text-teal-300 bg-zinc-950/80 border border-teal-500/30 px-2.5 py-1 rounded-lg">
                          {item.spec || item.tag || item.code}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                          <Icon weight="duotone" className="w-5 h-5" />
                        </div>
                        {!isFeatured && (
                          <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/70 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400">
                            {item.spec || item.tag || item.code || item.category}
                          </span>
                        )}
                      </div>

                      <h3 className="text-base sm:text-lg font-display font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                        {item.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mt-2">
                        {item.summary || item.desc}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-zinc-200/70 dark:border-zinc-800/70 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                      <span>{item.category || item.tag || 'Standard'}</span>
                      <span className="text-teal-600 dark:text-teal-400">Operational</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
