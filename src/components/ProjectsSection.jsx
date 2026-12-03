'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Globe,
  Copy,
  Check,
  ArrowUpRight,
  ShieldCheck,
  CalendarCheck,
  CheckCircle,
  Flask,
  Eye,
  Warning,
  ArrowCounterClockwise
} from '@phosphor-icons/react';
import { projects } from '../data/portfolioData';
import { SpotlightTiltCard, MagneticWrap } from './InteractivePrimitives';

const COOKIE_PRESETS = [
  {
    id: 'hardened',
    label: 'Hardened Auth',
    name: '__Host-session',
    secure: true,
    httpOnly: true,
    sameSite: 'Strict'
  },
  {
    id: 'legacy',
    label: 'Legacy Session',
    name: 'auth_sid',
    secure: true,
    httpOnly: false,
    sameSite: 'Lax'
  },
  {
    id: 'tracker',
    label: '3rd-Party Tracker',
    name: '_ad_sync',
    secure: false,
    httpOnly: false,
    sameSite: 'None'
  }
];

function CookieScannerLab() {
  const [cookieState, setCookieState] = useState(COOKIE_PRESETS[1]);

  const applyPreset = (preset) => {
    setCookieState({ ...preset });
  };

  const toggleFlag = (field) => {
    setCookieState((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const cycleSameSite = () => {
    const order = ['Strict', 'Lax', 'None'];
    setCookieState((prev) => {
      const nextIdx = (order.indexOf(prev.sameSite) + 1) % order.length;
      return { ...prev, sameSite: order[nextIdx] };
    });
  };

  // Compute deterministic cookie security score & findings
  let score = 100;
  const findings = [];

  if (!cookieState.secure) {
    score -= 35;
    findings.push({
      ok: false,
      text: 'Missing Secure flag: cookie can transmit over unencrypted HTTP.'
    });
  } else {
    findings.push({
      ok: true,
      text: 'Secure enabled: restricted to TLS-encrypted HTTPS channels.'
    });
  }

  if (!cookieState.httpOnly) {
    score -= 35;
    findings.push({
      ok: false,
      text: 'Missing HttpOnly: exposed to client-side XSS script extraction.'
    });
  } else {
    findings.push({
      ok: true,
      text: 'HttpOnly enabled: isolated from document.cookie JavaScript access.'
    });
  }

  if (cookieState.sameSite === 'None') {
    score -= cookieState.secure ? 20 : 30;
    findings.push({
      ok: false,
      text: cookieState.secure
        ? 'SameSite=None: cross-site transmission permitted (verify CSRF tokens).'
        : 'Invalid SameSite=None without Secure: modern browsers reject cookie.'
    });
  } else if (cookieState.sameSite === 'Lax') {
    score -= 5;
    findings.push({
      ok: true,
      text: 'SameSite=Lax: blocks cross-site POST CSRF while allowing top-level nav.'
    });
  } else {
    findings.push({
      ok: true,
      text: 'SameSite=Strict: maximum cross-origin CSRF isolation enforced.'
    });
  }

  const clampedScore = Math.max(0, score);
  const grade =
    clampedScore >= 95 ? 'A+' : clampedScore >= 80 ? 'B' : clampedScore >= 55 ? 'C' : 'F';

  const headerPreview = `Set-Cookie: ${cookieState.name}=7f9c2a...; Path=/${
    cookieState.secure ? '; Secure' : ''
  }${cookieState.httpOnly ? '; HttpOnly' : ''}; SameSite=${cookieState.sameSite}`;

  return (
    <div className="p-5 flex-1 flex flex-col justify-between bg-zinc-950 text-zinc-100 font-mono text-xs space-y-4">
      <div className="space-y-3.5">
        {/* Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          {COOKIE_PRESETS.map((p) => {
            const active = cookieState.name === p.name &&
              cookieState.secure === p.secure &&
              cookieState.httpOnly === p.httpOnly &&
              cookieState.sameSite === p.sameSite;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                className={`px-2.5 py-1 rounded-lg text-[11px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-teal-400/20 border-teal-400 text-teal-300 font-semibold'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Flag Toggles */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => toggleFlag('secure')}
            aria-pressed={cookieState.secure}
            className={`p-2.5 rounded-xl border text-left transition-all active:scale-[0.98] cursor-pointer ${
              cookieState.secure
                ? 'bg-teal-500/15 border-teal-500/40 text-teal-300'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400'
            }`}
          >
            <div className="text-[10px] text-zinc-400">Secure</div>
            <div className="font-semibold mt-0.5">{cookieState.secure ? 'ON' : 'OFF'}</div>
          </button>

          <button
            type="button"
            onClick={() => toggleFlag('httpOnly')}
            aria-pressed={cookieState.httpOnly}
            className={`p-2.5 rounded-xl border text-left transition-all active:scale-[0.98] cursor-pointer ${
              cookieState.httpOnly
                ? 'bg-teal-500/15 border-teal-500/40 text-teal-300'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400'
            }`}
          >
            <div className="text-[10px] text-zinc-400">HttpOnly</div>
            <div className="font-semibold mt-0.5">{cookieState.httpOnly ? 'ON' : 'OFF'}</div>
          </button>

          <button
            type="button"
            onClick={cycleSameSite}
            className="p-2.5 rounded-xl border bg-zinc-900 border-zinc-700 hover:border-teal-500/50 text-teal-300 text-left transition-all active:scale-[0.98] cursor-pointer"
          >
            <div className="text-[10px] text-zinc-400">SameSite</div>
            <div className="font-semibold mt-0.5">{cookieState.sameSite}</div>
          </button>
        </div>

        {/* Live HTTP Header */}
        <div className="p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-[11px] text-zinc-300 break-all leading-relaxed">
          {headerPreview}
        </div>

        {/* Findings */}
        <div className="space-y-1.5">
          {findings.map((f, idx) => (
            <div key={idx} className="flex items-start gap-2 text-[11px] leading-snug">
              {f.ok ? (
                <CheckCircle weight="duotone" className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
              ) : (
                <Warning weight="duotone" className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
              )}
              <span className={f.ok ? 'text-zinc-300' : 'text-zinc-400'}>{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Live Posture Grade Bar */}
      <div className="pt-3 border-t border-zinc-800 flex items-center justify-between tabular-nums">
        <span className="text-[11px] text-zinc-400">Audit Score: {clampedScore}/100</span>
        <span className="px-2.5 py-0.5 rounded-lg bg-teal-500/15 border border-teal-500/35 text-teal-300 font-bold">
          Grade {grade}
        </span>
      </div>
    </div>
  );
}

const INITIAL_BOOKINGS = {
  'Thu 04': ['11:00', '16:30'],
  'Fri 05': ['09:30'],
  'Mon 08': ['13:30', '15:00']
};

const ALL_SLOTS = ['09:30', '11:00', '13:30', '15:00', '16:30', '18:00'];

function BookingEngineLab() {
  const [selectedDay, setSelectedDay] = useState('Thu 04');
  const [bookedMap, setBookedMap] = useState(INITIAL_BOOKINGS);
  const [pendingSlot, setPendingSlot] = useState('13:30');
  const [lastConfirmed, setLastConfirmed] = useState(null);

  const dayLocked = bookedMap[selectedDay] || [];

  const selectDay = (day) => {
    setSelectedDay(day);
    setPendingSlot(null);
    setLastConfirmed(null);
  };

  const confirmReservation = () => {
    if (!pendingSlot || dayLocked.includes(pendingSlot)) return;
    const code = `BK-${selectedDay.slice(-2)}-${pendingSlot.replace(':', '')}`;
    setBookedMap((prev) => ({
      ...prev,
      [selectedDay]: [...(prev[selectedDay] || []), pendingSlot]
    }));
    setLastConfirmed({ day: selectedDay, slot: pendingSlot, code });
    setPendingSlot(null);
  };

  const resetLab = () => {
    setBookedMap(INITIAL_BOOKINGS);
    setSelectedDay('Thu 04');
    setPendingSlot('13:30');
    setLastConfirmed(null);
  };

  return (
    <div className="p-5 flex-1 flex flex-col justify-between bg-zinc-950 text-zinc-100 font-mono text-xs space-y-4">
      <div className="space-y-3.5">
        {/* Day Picker + Reset */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {Object.keys(INITIAL_BOOKINGS).map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => selectDay(day)}
                className={`px-2.5 py-1 rounded-lg text-[11px] border transition-colors cursor-pointer ${
                  selectedDay === day
                    ? 'bg-teal-400/20 border-teal-400 text-teal-300 font-semibold'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={resetLab}
            title="Reset demo slots"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-teal-500/40 text-[11px] text-zinc-400 hover:text-zinc-200 cursor-pointer"
          >
            <ArrowCounterClockwise weight="bold" className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        {/* Deterministic Slot Grid */}
        <div className="grid grid-cols-3 gap-2 tabular-nums">
          {ALL_SLOTS.map((slot) => {
            const isLocked = dayLocked.includes(slot);
            const isSelected = pendingSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                disabled={isLocked}
                onClick={() => {
                  setPendingSlot(slot);
                  setLastConfirmed(null);
                }}
                className={`py-2.5 px-2 rounded-xl border text-center transition-all cursor-pointer disabled:cursor-not-allowed ${
                  isLocked
                    ? 'bg-zinc-900/40 border-zinc-800/60 text-zinc-600 line-through'
                    : isSelected
                      ? 'bg-teal-400 text-zinc-950 border-teal-300 font-bold'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-200 hover:border-teal-500/50'
                }`}
              >
                <div>{slot}</div>
                <div className="text-[9px] mt-0.5 opacity-80">
                  {isLocked ? 'Locked' : isSelected ? 'Ready' : 'Open'}
                </div>
              </button>
            );
          })}
        </div>

        {/* State Feedback */}
        <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 text-[11px] leading-relaxed">
          {lastConfirmed ? (
            <div className="flex items-center justify-between text-teal-300">
              <span>Confirmed {lastConfirmed.day} at {lastConfirmed.slot}</span>
              <span className="font-bold">{lastConfirmed.code}</span>
            </div>
          ) : pendingSlot ? (
            <div className="text-zinc-300">
              State check passed: {selectedDay} at {pendingSlot} has zero lock conflicts.
            </div>
          ) : (
            <div className="text-zinc-400">
              Select any open slot above to validate and commit state.
            </div>
          )}
        </div>
      </div>

      {/* Commit Button */}
      <button
        type="button"
        disabled={!pendingSlot}
        onClick={confirmReservation}
        className="w-full py-2.5 rounded-xl bg-teal-400 hover:bg-teal-300 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-semibold text-xs transition-all active:scale-[0.99] cursor-pointer disabled:cursor-not-allowed"
      >
        {pendingSlot ? `Confirm ${selectedDay} / ${pendingSlot}` : 'Select an Open Slot'}
      </button>
    </div>
  );
}

export default function ProjectsSection() {
  const [copiedSlug, setCopiedSlug] = useState(null);
  const [activeModes, setActiveModes] = useState({
    cookiescanner: 'preview',
    bookingdemo: 'preview'
  });
  const reduce = useReducedMotion();

  const copyUrl = (url, slug) => {
    navigator.clipboard.writeText(url);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  const setProjectMode = (slug, mode) => {
    setActiveModes((prev) => ({ ...prev, [slug]: mode }));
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
            Live security auditing utilities and interactive web applications architected, deployed, and maintained in production. Switch any system to Interactive Lab to test its engine inline.
          </p>
        </div>

        {/* Asymmetric 12-Column System Showcases */}
        <div className="space-y-10">
          {projects.map((project, idx) => {
            const isSecurity = project.slug === 'cookiescanner';
            const ProjectIcon = isSecurity ? ShieldCheck : CalendarCheck;
            const currentMode = activeModes[project.slug] || 'preview';

            return (
              <motion.article
                key={project.slug}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightTiltCard
                  enableTilt={false}
                  spotlightSize={560}
                  className="group rounded-2xl precision-surface overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 h-full">
                    {/* Left Column (5 cols): Clean Visual Preview OR Live Interactive Mini-Sandbox */}
                    <div className="lg:col-span-5 flex flex-col justify-between bg-zinc-950 border-b lg:border-b-0 lg:border-r border-zinc-200/70 dark:border-zinc-800/80">
                      {/* Mode Bar (Outside the image per Section 9.F) */}
                      <div className="px-4 py-2.5 bg-zinc-900/95 border-b border-zinc-800 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-zinc-400 truncate">
                          {project.domain}
                        </span>
                        <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono">
                          <button
                            type="button"
                            onClick={() => setProjectMode(project.slug, 'preview')}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                              currentMode === 'preview'
                                ? 'bg-zinc-800 text-teal-300 font-semibold'
                                : 'text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            <Eye weight="duotone" className="w-3.5 h-3.5" />
                            <span>Preview</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setProjectMode(project.slug, 'lab')}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                              currentMode === 'lab'
                                ? 'bg-teal-400 text-zinc-950 font-semibold'
                                : 'text-zinc-400 hover:text-teal-300'
                            }`}
                          >
                            <Flask weight="duotone" className="w-3.5 h-3.5" />
                            <span>Interactive Lab</span>
                          </button>
                        </div>
                      </div>

                      {/* Body: Clean Image Preview OR Live Mini Component */}
                      <AnimatePresence mode="wait">
                        {currentMode === 'preview' ? (
                          <motion.div
                            key="preview"
                            initial={reduce ? false : { opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={reduce ? undefined : { opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="relative h-64 sm:h-76 lg:flex-1 w-full overflow-hidden"
                          >
                            <img
                              src={project.image}
                              alt={`Visual preview for ${project.title}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85"
                              loading="lazy"
                            />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="lab"
                            initial={reduce ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduce ? undefined : { opacity: 0, y: -6 }}
                            transition={{ duration: 0.22 }}
                            className="flex-1 flex flex-col"
                          >
                            {isSecurity ? <CookieScannerLab /> : <BookingEngineLab />}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Bottom Telemetry Bar */}
                      <div className="px-5 py-3 bg-zinc-950 border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                        <span>Host: {project.domain}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setProjectMode(
                              project.slug,
                              currentMode === 'preview' ? 'lab' : 'preview'
                            )
                          }
                          className="text-teal-400 hover:text-teal-300 underline underline-offset-4 cursor-pointer"
                        >
                          {currentMode === 'preview' ? 'Launch Inline Lab' : 'Back to Image'}
                        </button>
                      </div>
                    </div>

                    {/* Right Column (7 cols): Specification & Actions */}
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
                              className="p-1 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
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

                      {/* Footer Tags & Actions */}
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

                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() =>
                              setProjectMode(
                                project.slug,
                                currentMode === 'lab' ? 'preview' : 'lab'
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-200/80 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 hover:border-teal-500/50 text-zinc-800 dark:text-zinc-200 text-xs font-mono transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer"
                          >
                            <Flask weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                            <span>{currentMode === 'lab' ? 'Hide Lab' : 'Try Inline Lab'}</span>
                          </button>

                          <MagneticWrap strength={0.2}>
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-400 hover:bg-teal-300 text-zinc-950 font-semibold text-xs font-mono transition-all duration-200 active:scale-[0.98] whitespace-nowrap shadow-sm"
                            >
                              <span>Open Live System</span>
                              <ArrowUpRight weight="bold" className="w-4 h-4" />
                            </a>
                          </MagneticWrap>
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightTiltCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
