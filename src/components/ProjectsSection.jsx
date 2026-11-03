'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Globe,
  Copy,
  Check,
  ArrowUpRight,
  ShieldCheck,
  CalendarCheck,
  CheckCircle
} from '@phosphor-icons/react';
import { projects } from '../data/portfolioData';

export default function ProjectsSection() {
  const [copiedSlug, setCopiedSlug] = useState(null);
  const reduce = useReducedMotion();

  const copyUrl = (url, slug) => {
    navigator.clipboard.writeText(url);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vertical-Stacked Section Header (No Eyebrow per Section 4.7 Eyebrow Restraint) */}
        <div className="max-w-2xl mb-14">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Deployed Production Systems
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed max-w-[60ch]">
            Live security auditing utilities and interactive web applications architected, deployed, and maintained in production.
          </p>
        </div>

        {/* Asymmetric 12-Column System Showcases */}
        <div className="space-y-10">
          {projects.map((project, idx) => {
            const isSecurity = project.slug === 'cookiescanner';
            const ProjectIcon = isSecurity ? ShieldCheck : CalendarCheck;

            return (
              <motion.article
                key={project.slug}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-2xl precision-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Visual Preview Column (5 cols) - Clean image without overlaid tags per Section 9.F */}
                <div className="lg:col-span-5 flex flex-col justify-between bg-zinc-900/90 border-b lg:border-b-0 lg:border-r border-zinc-200/70 dark:border-zinc-800/80">
                  <div className="relative h-60 sm:h-72 lg:h-full w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={`Visual preview for ${project.title}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85"
                      loading="lazy"
                    />
                  </div>
                  <div className="px-5 py-3 bg-zinc-950 border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                    <span>Host: {project.domain}</span>
                    <span className="text-teal-400">TLS 1.3 Verified</span>
                  </div>
                </div>

                {/* Specification & Action Column (7 cols) */}
                <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
                  <div>
                    {/* Header Row */}
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                          <ProjectIcon weight="duotone" className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-xs font-mono text-teal-600 dark:text-teal-400">
                            {project.category}
                          </div>
                          <h3 className="text-2xl font-display font-bold text-zinc-900 dark:text-zinc-100">
                            {project.title}
                          </h3>
                        </div>
                      </div>

                      {/* Domain Bar with Copy */}
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/80 dark:border-zinc-800 text-xs font-mono text-zinc-700 dark:text-zinc-300">
                        <Globe weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                        <span>{project.domain}</span>
                        <button
                          onClick={() => copyUrl(project.url, project.slug)}
                          className="p-1 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                          title="Copy endpoint URL"
                          aria-label={`Copy URL for ${project.title}`}
                        >
                          {copiedSlug === project.slug ? (
                            <Check weight="bold" className="w-3.5 h-3.5 text-teal-500" />
                          ) : (
                            <Copy weight="duotone" className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6 max-w-[65ch]">
                      {project.description}
                    </p>

                    {/* Architectural Metrics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      {project.metrics.map((m, mIdx) => (
                        <div
                          key={mIdx}
                          className="p-3.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/80"
                        >
                          <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                            {m.label}
                          </div>
                          <div className="text-xs sm:text-sm font-mono font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Highlights */}
                    <div className="space-y-2 mb-6">
                      {project.highlights.map((highlight, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                          <CheckCircle
                            weight="duotone"
                            className="w-4 h-4 text-teal-600 dark:text-teal-400 mt-0.5 shrink-0"
                          />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Tags & Action */}
                  <div className="pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/70 dark:border-zinc-800 text-[11px] font-mono text-zinc-600 dark:text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-400 hover:bg-teal-300 text-zinc-950 font-semibold text-xs font-mono transition-all duration-200 active:scale-[0.98] whitespace-nowrap shadow-sm"
                    >
                      <span>Open Live System</span>
                      <ArrowUpRight weight="bold" className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
