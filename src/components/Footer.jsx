'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  LinkedinLogo,
  GithubLogo,
  EnvelopeSimple,
  TerminalWindow,
  ArrowUp
} from '@phosphor-icons/react';
import { personalInfo } from '../data/portfolioData';
import { MagneticWrap } from './InteractivePrimitives';

export default function Footer({ onOpenContact, onOpenTerminal }) {
  const [legalNote, setLegalNote] = useState(null);
  const reduce = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-zinc-200/80 dark:border-zinc-900 bg-zinc-100/70 dark:bg-zinc-950/85 backdrop-blur-xl relative z-10 text-xs text-zinc-600 dark:text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-zinc-200/80 dark:border-zinc-900">
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl overflow-hidden border border-zinc-300 dark:border-zinc-800 bg-zinc-900">
              <img
                src="/favicon.png"
                alt={personalInfo.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-display font-bold text-zinc-900 dark:text-zinc-100 text-sm">
                {personalInfo.name}
              </span>
              <span className="text-zinc-500 text-xs ml-2">
                / IT Security & Risk Specialist
              </span>
            </div>
          </div>

          {/* Action Links (Consistent CTA labels per Section 4.5) */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-teal-500/40 transition-colors"
            >
              <LinkedinLogo weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-teal-500/40 transition-colors"
            >
              <GithubLogo weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>GitHub</span>
            </a>

            <MagneticWrap strength={0.18}>
              <button
                onClick={onOpenTerminal}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-teal-500/40 transition-colors font-mono cursor-pointer active:scale-[0.98]"
              >
                <TerminalWindow weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>Launch Console</span>
              </button>
            </MagneticWrap>

            <MagneticWrap strength={0.2}>
              <button
                onClick={onOpenContact}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-400 hover:bg-teal-300 text-zinc-950 font-semibold transition-colors cursor-pointer active:scale-[0.98]"
              >
                <EnvelopeSimple weight="bold" className="w-4 h-4" />
                <span>Initiate Contact</span>
              </button>
            </MagneticWrap>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer active:scale-[0.98]"
              aria-label="Scroll back to top"
            >
              <span>Top</span>
              <ArrowUp weight="bold" className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Animated Inline Legal & Privacy Disclosure */}
        <AnimatePresence>
          {legalNote && (
            <motion.div
              key={legalNote}
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={reduce ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="my-4 p-4 rounded-xl bg-zinc-200/60 dark:bg-zinc-900/70 border border-zinc-300/80 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 flex items-center justify-between gap-4">
                <span>
                  {legalNote === 'privacy'
                    ? 'Privacy Policy: This portfolio does not use tracking cookies or third-party behavioral analytics. Contact transmissions are sent directly via encrypted FormSubmit dispatch.'
                    : 'Terms of Use: All security case studies, network architecture summaries, and live project demonstrations are presented for professional evaluation.'}
                </span>
                <button
                  onClick={() => setLegalNote(null)}
                  className="text-teal-600 dark:text-teal-400 font-mono shrink-0 hover:underline cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-zinc-500">
          <div>
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalNote(legalNote === 'privacy' ? null : 'privacy')}
              className="hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalNote(legalNote === 'terms' ? null : 'terms')}
              className="hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
