'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Certificate, CheckCircle, Sparkle, CaretDown } from '@phosphor-icons/react';
import confetti from 'canvas-confetti';
import { certifications } from '../data/portfolioData';
import { SpotlightTiltCard } from './InteractivePrimitives';

export default function CertificationsSection() {
  const [expandedCode, setExpandedCode] = useState(null);
  const [acknowledged, setAcknowledged] = useState([]);
  const reduce = useReducedMotion();

  const handleCardInteract = (e, code) => {
    const isOpening = expandedCode !== code;
    setExpandedCode(isOpening ? code : null);

    const alreadyAck = acknowledged.includes(code);
    if (!alreadyAck) {
      setAcknowledged((prev) => [...prev, code]);
    }

    if (!reduce && (isOpening || !alreadyAck) && e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;

      confetti({
        particleCount: 28,
        spread: 52,
        origin: { x, y },
        colors: ['#2dd4bf', '#14b8a6', '#a1a1aa', '#f4f4f5']
      });
    }
  };

  return (
    <section id="certifications" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vertical-Stacked Section Header (No Eyebrow per Section 4.7 Eyebrow Restraint) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
              Accredited Industry Credentials
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed max-w-[60ch]">
              Formal certifications across cyber threat intelligence, Cisco switching and wireless routing, EnGenius enterprise RF, and ITIL service management.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl precision-surface text-xs font-mono text-zinc-700 dark:text-zinc-300 tabular-nums self-start sm:self-auto shrink-0">
            <CheckCircle weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>
              {acknowledged.length} / {certifications.length} Inspected
            </span>
          </div>
        </div>

        {/* Exact 5-Cell Asymmetric Vault Grid (2 wide cells on row 1 + 3 cells on row 2 = 5 cells, 0 empty slots) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {certifications.map((cert, idx) => {
            const spanClass = cert.featured ? 'lg:col-span-3' : 'lg:col-span-2';
            const isExpanded = expandedCode === cert.code;
            const isAck = acknowledged.includes(cert.code);

            return (
              <motion.div
                key={cert.code}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={spanClass}
              >
                <SpotlightTiltCard
                  maxTilt={2.6}
                  onClick={(e) => handleCardInteract(e, cert.code)}
                  role="button"
                  tabIndex={0}
                  ariaExpanded={isExpanded}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardInteract(e, cert.code);
                    }
                  }}
                  className={`group h-full p-6 sm:p-7 rounded-2xl precision-surface transition-all duration-200 cursor-pointer active:scale-[0.99] ${
                    isExpanded
                      ? 'border-teal-400 ring-1 ring-teal-400/35'
                      : 'hover:border-teal-500/50'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0 group-hover:scale-105 transition-transform">
                        <Certificate weight="duotone" className="w-6 h-6" />
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono transition-colors ${
                          isAck
                            ? 'bg-teal-400 text-zinc-950 border-teal-400 font-semibold'
                            : 'bg-teal-500/10 border-teal-500/25 text-teal-700 dark:text-teal-300'
                        }`}
                      >
                        <CheckCircle weight={isAck ? 'bold' : 'duotone'} className="w-3.5 h-3.5" />
                        <span>{isAck ? 'Acknowledged' : 'Verified'}</span>
                      </span>
                    </div>

                    <div className="text-xs font-mono text-teal-600 dark:text-teal-400 font-medium mb-1">
                      {cert.issuer}
                    </div>
                    <h3 className="text-lg font-display font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors leading-snug mb-3">
                      {cert.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                      {cert.description}
                    </p>

                    {/* Expandable Verified Domains */}
                    <AnimatePresence>
                      {isExpanded && cert.domains && (
                        <motion.div
                          initial={reduce ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={reduce ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden mb-5"
                        >
                          <div className="pt-3 border-t border-zinc-200/70 dark:border-zinc-800/80">
                            <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-2">
                              Assessed Competency Domains
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {cert.domains.map((dom) => (
                                <span
                                  key={dom}
                                  className="px-2.5 py-1 rounded-lg bg-teal-500/10 border border-teal-500/25 text-[11px] font-mono text-teal-700 dark:text-teal-300"
                                >
                                  {dom}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="pt-4 border-t border-zinc-200/70 dark:border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                    <span>ID: {cert.code}</span>
                    <span className="inline-flex items-center gap-1 text-teal-600 dark:text-teal-400">
                      <span>{isExpanded ? 'Hide Domains' : 'Inspect Scope'}</span>
                      {isExpanded ? (
                        <CaretDown weight="bold" className="w-3.5 h-3.5 rotate-180 transition-transform" />
                      ) : (
                        <Sparkle weight="duotone" className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </div>
                </SpotlightTiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
