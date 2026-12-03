'use client';

import React, { useState, useMemo } from 'react';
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
  BookOpenText,
  X,
  Buildings,
  ArrowUpRight,
  Sliders
} from '@phosphor-icons/react';
import { skillsData } from '../data/portfolioData';
import { SpotlightTiltCard } from './InteractivePrimitives';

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

const allSkillsFlat = [
  ...skillsData.core.map((s) => ({ ...s, tabId: 'core' })),
  ...skillsData.networking.map((s) => ({ ...s, tabId: 'networking' })),
  ...skillsData.tools.map((s) => ({ ...s, tabId: 'tools' })),
  ...skillsData.frameworks.map((s) => ({ ...s, tabId: 'frameworks' }))
];

export default function SkillsSection({
  activeTab: controlledTab,
  onTabChange,
  searchQuery: controlledQuery,
  onSearchChange,
  onNavigateExperience
}) {
  const [localTab, setLocalTab] = useState('core');
  const [localQuery, setLocalQuery] = useState('');
  const [selectedSkillName, setSelectedSkillName] = useState(null);
  const reduce = useReducedMotion();

  const activeTab = controlledTab ?? localTab;
  const searchQuery = controlledQuery ?? localQuery;

  const setActiveTab = (nextTab) => {
    if (onTabChange) onTabChange(nextTab);
    else setLocalTab(nextTab);
    setSelectedSkillName(null);
  };

  const setSearchQuery = (nextQ) => {
    if (onSearchChange) onSearchChange(nextQ);
    else setLocalQuery(nextQ);
  };

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isSearching = trimmedQuery.length > 0;

  const currentItems = useMemo(() => {
    if (!isSearching) {
      return skillsData[activeTab] || [];
    }
    return allSkillsFlat.filter((item) => {
      const haystack = [
        item.name,
        item.category,
        item.tag,
        item.code,
        item.spec,
        item.summary,
        item.desc,
        item.appliedAt,
        ...(item.controls || [])
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(trimmedQuery);
    });
  }, [activeTab, isSearching, trimmedQuery]);

  const isFrameworks = !isSearching && activeTab === 'frameworks';
  const inspectedSkill =
    currentItems.find((i) => i.name === selectedSkillName) ||
    allSkillsFlat.find((i) => i.name === selectedSkillName) ||
    null;

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vertical-Stacked Section Header (No Eyebrow per Section 4.7 Eyebrow Restraint) */}
        <div className="max-w-2xl mb-10">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Security, Telemetry & Network Stack
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed max-w-[60ch]">
            Engineered across enterprise threat intelligence, high-density wireless controllers, and regulatory risk governance. Select any capability card to inspect operational controls.
          </p>
        </div>

        {/* Category Switcher + Instant Stack Filter */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="Technical capability categories"
            className="flex flex-wrap items-center gap-2"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = !isSearching && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    if (isSearching) setSearchQuery('');
                    setActiveTab(tab.id);
                  }}
                  className={`relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 active:scale-[0.98] cursor-pointer ${
                    isActive
                      ? 'text-zinc-950 font-semibold'
                      : 'precision-surface text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-active-tab-pill"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 30 }
                      }
                      className="absolute inset-0 rounded-xl bg-teal-400 shadow-sm -z-10"
                    />
                  )}
                  <Icon weight={isActive ? 'bold' : 'duotone'} className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">{tab.name}</span>
                  <span
                    className={`relative z-10 px-1.5 py-0.5 rounded-md text-[11px] font-mono tabular-nums ${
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

          {/* Accessible Instant Search Filter */}
          <div className="relative w-full xl:w-72 shrink-0">
            <label htmlFor="capability-filter-input" className="sr-only">
              Filter security and network capabilities
            </label>
            <MagnifyingGlass
              weight="duotone"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-600 dark:text-teal-400"
            />
            <input
              id="capability-filter-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter VLAN, CVE, Aruba, EDR..."
              className="w-full pl-9 pr-9 py-2.5 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-zinc-300 dark:border-zinc-800 text-xs font-mono text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:border-teal-500 transition-colors"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear capability filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
              >
                <X weight="bold" className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Expandable Operational Blueprint Inspector */}
        <AnimatePresence>
          {inspectedSkill && (
            <motion.div
              key={inspectedSkill.name}
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={reduce ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden mb-8"
            >
              <div className="p-6 rounded-2xl precision-surface border-teal-500/45">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 mb-4 border-b border-zinc-200/80 dark:border-zinc-800/80">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-teal-600 dark:text-teal-400">
                      <Sliders weight="duotone" className="w-4 h-4" />
                      <span>Operational Blueprint</span>
                    </div>
                    <h3 className="text-xl font-display font-bold text-zinc-900 dark:text-zinc-100 mt-1">
                      {inspectedSkill.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-[65ch]">
                      {inspectedSkill.summary || inspectedSkill.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {inspectedSkill.experienceId && (
                      <button
                        type="button"
                        onClick={() => onNavigateExperience?.(inspectedSkill.experienceId)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-400 hover:bg-teal-300 text-zinc-950 font-semibold text-xs font-mono transition-colors cursor-pointer"
                      >
                        <Buildings weight="bold" className="w-3.5 h-3.5" />
                        <span>Applied at {inspectedSkill.appliedAt}</span>
                        <ArrowUpRight weight="bold" className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedSkillName(null)}
                      aria-label="Close capability inspector"
                      className="p-2 rounded-xl bg-zinc-200/80 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
                    >
                      <X weight="bold" className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {inspectedSkill.controls && inspectedSkill.controls.length > 0 && (
                  <div>
                    <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-2.5">
                      Verified Controls, Protocols & Artifacts (Click to filter related stack)
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {inspectedSkill.controls.map((ctrl) => (
                        <button
                          key={ctrl}
                          type="button"
                          onClick={() => setSearchQuery(ctrl.split(' ')[0])}
                          className="px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-300/80 dark:border-zinc-800 hover:border-teal-500/50 text-xs font-mono text-zinc-800 dark:text-zinc-200 hover:text-teal-600 dark:hover:text-teal-300 transition-colors cursor-pointer"
                        >
                          {ctrl}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State if Search Returns Zero Matches */}
        {currentItems.length === 0 ? (
          <div className="p-10 rounded-2xl precision-surface text-center space-y-3">
            <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-600 dark:text-teal-400 mx-auto">
              <MagnifyingGlass weight="duotone" className="w-5 h-5" />
            </div>
            <h3 className="text-base font-display font-bold text-zinc-900 dark:text-zinc-100">
              No matching capabilities found
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
              Try searching by vendor or domain such as Aruba, Meraki, CrowdStrike, VLAN, CVE, or NIST.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-400 hover:bg-teal-300 text-zinc-950 font-semibold text-xs font-mono transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          /* Asymmetric Bento Grid (Exact cell count, visual diversity in featured cells, Spotlight + Tilt) */
          <AnimatePresence mode="wait">
            <motion.div
              key={isSearching ? `search-${trimmedQuery}` : activeTab}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className={`grid grid-cols-1 gap-5 ${
                isSearching
                  ? 'md:grid-cols-2 lg:grid-cols-3'
                  : isFrameworks
                    ? 'md:grid-cols-3'
                    : 'md:grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {currentItems.map((item) => {
                const Icon = iconMap[item.icon] || ShieldCheck;
                const isFeatured = !isSearching && Boolean(item.featured);
                const isSelected = selectedSkillName === item.name;
                const spanClass = isSearching
                  ? 'col-span-1'
                  : isFrameworks
                    ? isFeatured
                      ? 'md:col-span-2'
                      : 'md:col-span-1'
                    : isFeatured
                      ? 'md:col-span-2 lg:col-span-2'
                      : 'md:col-span-1 lg:col-span-1';

                const toggleSelect = () => {
                  setSelectedSkillName((prev) => (prev === item.name ? null : item.name));
                };

                return (
                  <SpotlightTiltCard
                    key={item.name}
                    maxTilt={2.6}
                    onClick={toggleSelect}
                    role="button"
                    tabIndex={0}
                    ariaExpanded={isSelected}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleSelect();
                      }
                    }}
                    className={`group rounded-2xl precision-surface transition-all duration-300 cursor-pointer active:scale-[0.99] ${
                      isSelected
                        ? 'border-teal-400 ring-1 ring-teal-400/40'
                        : 'hover:border-teal-500/45'
                    } ${spanClass}`}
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
                          <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0 group-hover:scale-105 transition-transform">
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
                        <span>{item.appliedAt || item.category || 'Standard'}</span>
                        <span className="text-teal-600 dark:text-teal-400 font-semibold">
                          {isSelected ? 'Close Blueprint' : 'Inspect Controls'}
                        </span>
                      </div>
                    </div>
                  </SpotlightTiltCard>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
