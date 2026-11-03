'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Buildings,
  MapPin,
  CalendarBlank,
  CheckCircle,
  CaretRight
} from '@phosphor-icons/react';
import { experiences } from '../data/portfolioData';

export default function ExperienceSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const reduce = useReducedMotion();
  const activeExp = experiences[selectedIdx] || experiences[0];

  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Eyebrow #2 (2 of 3 allowed across the page) */}
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-teal-600 dark:text-teal-400 mb-2">
            Career Dossier
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Professional Experience
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed max-w-[60ch]">
            From national cyber threat intelligence and CVE analytics to 5-star hospitality NOC operations and fintech security governance.
          </p>
        </div>

        {/* Interactive Split Dossier Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (4 cols): Chronological Role Selector */}
          <div
            role="tablist"
            aria-label="Career roles"
            className="lg:col-span-4 space-y-2"
          >
            {experiences.map((exp, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={exp.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-200 relative overflow-hidden group active:scale-[0.99] ${
                    isSelected
                      ? 'precision-surface border-teal-500/50 shadow-lg'
                      : 'bg-zinc-100/60 dark:bg-zinc-900/40 border border-zinc-200/80 dark:border-zinc-800/70 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-900/70'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-400" />
                  )}

                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`font-display font-bold text-sm truncate ${
                            isSelected
                              ? 'text-zinc-900 dark:text-zinc-100'
                              : 'text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-zinc-100'
                          }`}
                        >
                          {exp.company}
                        </span>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-md bg-teal-500/15 border border-teal-500/30 text-teal-700 dark:text-teal-300 text-[10px] font-mono shrink-0">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        {exp.role}
                      </p>
                    </div>
                    <CaretRight
                      weight="bold"
                      className={`w-4 h-4 mt-1 shrink-0 transition-transform ${
                        isSelected
                          ? 'text-teal-600 dark:text-teal-400 translate-x-0.5'
                          : 'text-zinc-400 dark:text-zinc-600'
                      }`}
                    />
                  </div>

                  <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-zinc-500 tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarBlank weight="duotone" className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </span>
                    <span>{exp.duration}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column (8 cols): Active Role Briefing */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExp.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? false : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 sm:p-9 rounded-2xl precision-surface"
              >
                {/* Briefing Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 mb-6 border-b border-zinc-200/80 dark:border-zinc-800/80">
                  <div>
                    <div className="text-xs font-mono text-teal-600 dark:text-teal-400 font-medium">
                      {activeExp.companyType}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-zinc-900 dark:text-zinc-100 mt-1">
                      {activeExp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 mt-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-900 dark:text-zinc-100">
                        <Buildings weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                        <span>{activeExp.company}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                        <MapPin weight="duotone" className="w-4 h-4" />
                        <span>{activeExp.location}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-start sm:items-end tabular-nums">
                    <span className="px-3 py-1 rounded-xl bg-teal-500/10 border border-teal-500/25 text-xs font-mono text-teal-700 dark:text-teal-300 font-semibold">
                      {activeExp.period}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500 mt-1.5">
                      Ref: {activeExp.id}
                    </span>
                  </div>
                </div>

                {/* Key Deliverables with Sparse Divide-Y Hairlines */}
                <div className="mb-8">
                  <div className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400 mb-3">
                    Operational Deliverables
                  </div>
                  <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/70">
                    {activeExp.highlights.map((item, hIdx) => (
                      <div key={hIdx} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5">
                        <CheckCircle
                          weight="duotone"
                          className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5"
                        />
                        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-[65ch]">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Applied Stack */}
                <div className="pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80">
                  <div className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400 mb-3">
                    Environment & Applied Stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeExp.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-lg bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
