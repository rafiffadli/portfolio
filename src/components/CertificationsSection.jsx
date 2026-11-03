'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Certificate, CheckCircle, Sparkle } from '@phosphor-icons/react';
import confetti from 'canvas-confetti';
import { certifications } from '../data/portfolioData';

export default function CertificationsSection() {
  const reduce = useReducedMotion();

  const triggerConfetti = (e) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 35,
      spread: 55,
      origin: { x, y },
      colors: ['#2dd4bf', '#14b8a6', '#a1a1aa', '#f4f4f5']
    });
  };

  return (
    <section id="certifications" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vertical-Stacked Section Header (No Eyebrow per Section 4.7 Eyebrow Restraint) */}
        <div className="max-w-2xl mb-14">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Accredited Industry Credentials
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed max-w-[60ch]">
            Formal certifications across cyber threat intelligence, Cisco switching and wireless routing, EnGenius enterprise RF, and ITIL service management.
          </p>
        </div>

        {/* Exact 5-Cell Asymmetric Vault Grid (2 wide cells on row 1 + 3 cells on row 2 = 5 cells, 0 empty slots) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {certifications.map((cert, idx) => {
            const spanClass = cert.featured
              ? 'lg:col-span-3'
              : 'lg:col-span-2';

            return (
              <motion.div
                key={cert.code}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                onClick={triggerConfetti}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerConfetti(e);
                  }
                }}
                className={`group p-6 sm:p-7 rounded-2xl precision-surface hover:border-teal-500/50 transition-all duration-200 flex flex-col justify-between cursor-pointer active:scale-[0.99] ${spanClass}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0 group-hover:scale-105 transition-transform">
                      <Certificate weight="duotone" className="w-6 h-6" />
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-500/10 border border-teal-500/25 text-teal-700 dark:text-teal-300 text-[11px] font-mono">
                      <CheckCircle weight="duotone" className="w-3.5 h-3.5" />
                      <span>Verified</span>
                    </span>
                  </div>

                  <div className="text-xs font-mono text-teal-600 dark:text-teal-400 font-medium mb-1">
                    {cert.issuer}
                  </div>
                  <h3 className="text-lg font-display font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors leading-snug mb-3">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-200/70 dark:border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                  <span>ID: {cert.code}</span>
                  <span className="inline-flex items-center gap-1 text-teal-600 dark:text-teal-400 group-hover:translate-x-0.5 transition-transform">
                    <span>Acknowledge</span>
                    <Sparkle weight="duotone" className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
