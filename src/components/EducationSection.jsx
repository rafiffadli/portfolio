'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, CalendarBlank, Medal, CheckCircle } from '@phosphor-icons/react';
import { education } from '../data/portfolioData';

export default function EducationSection() {
  const reduce = useReducedMotion();

  return (
    <section id="education" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Eyebrow #3 (3 of 3 allowed across the page) */}
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-teal-600 dark:text-teal-400 mb-2">
            Academic Foundation
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Education & Academic Honors
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed max-w-[60ch]">
            Formal university training in computer science, systems programming, and specialized cybersecurity engineering.
          </p>
        </div>

        {/* 2-Column Architectural Specification Ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="p-7 sm:p-9 rounded-2xl precision-surface flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                    <GraduationCap weight="duotone" className="w-6 h-6" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-mono tabular-nums">
                    <CalendarBlank weight="duotone" className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    <span>{edu.period}</span>
                  </div>
                </div>

                <div className="text-xs font-mono text-teal-600 dark:text-teal-400 font-medium mb-1">
                  {edu.institution}
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-zinc-900 dark:text-zinc-100 mb-3 leading-snug">
                  {edu.degree}
                </h3>

                <div className="mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-500/10 border border-teal-500/25 text-teal-700 dark:text-teal-300 text-xs font-mono">
                    <Medal weight="duotone" className="w-3.5 h-3.5" />
                    <span>{edu.status}</span>
                  </span>
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                  {edu.focus}
                </p>
              </div>

              <div className="pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 space-y-2.5">
                {edu.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                    <CheckCircle
                      weight="duotone"
                      className="w-4 h-4 text-teal-600 dark:text-teal-400 mt-0.5 shrink-0"
                    />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
