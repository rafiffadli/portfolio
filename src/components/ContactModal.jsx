'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  EnvelopeSimple,
  LinkedinLogo,
  Copy,
  Check,
  X,
  PaperPlaneTilt,
  ShieldCheck,
  WarningCircle,
  ArrowUpRight
} from '@phosphor-icons/react';
import { personalInfo } from '../data/portfolioData';

const INQUIRY_TOPICS = [
  {
    id: 'security-role',
    label: 'Security & Risk Role',
    template: 'Hi Rafif, reaching out regarding an IT Security & Risk role opportunity: '
  },
  {
    id: 'network-ops',
    label: 'Network Architecture',
    template: 'Hi Rafif, reaching out regarding enterprise wireless or NOC infrastructure: '
  },
  {
    id: 'advisory',
    label: 'Security Consultation',
    template: 'Hi Rafif, I would like to discuss a security audit or risk consultation: '
  }
];

export default function ContactModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const reduce = useReducedMotion();

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const applyTopic = (topic) => {
    setSelectedTopic(topic.id);
    setFormData((prev) => ({
      ...prev,
      message: prev.message.trim() ? prev.message : topic.template
    }));
    if (fieldErrors.message) {
      setFieldErrors((prev) => ({ ...prev, message: '' }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Please enter your name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      errs.message = 'Please include a brief message (at least 10 characters).';
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Inquiry from ${formData.name}`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const data = await response.json();

      if (response.ok && (data.success === true || data.success === 'true' || data.message)) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setSelectedTopic(null);
          setFormData({ name: '', email: '', message: '' });
          onClose();
        }, 3000);
      } else {
        setError(data.message || 'We could not transmit your message. Please try again.');
      }
    } catch {
      setError('Connection failed. Please try again or use direct email above.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Initiate Contact"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="w-full max-w-lg rounded-2xl precision-surface p-6 sm:p-8 relative overflow-hidden shadow-2xl my-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60 transition-colors cursor-pointer"
              aria-label="Close contact dialog"
            >
              <X weight="bold" className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3.5 mb-6">
              <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-600 dark:text-teal-400">
                <EnvelopeSimple weight="duotone" className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-zinc-900 dark:text-zinc-100">
                  Initiate Contact
                </h3>
                <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  Direct dispatch for security, risk, and engineering inquiries
                </p>
              </div>
            </div>

            {/* Direct Channels */}
            <div className="space-y-2.5 mb-5">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-100/90 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800">
                <div className="flex items-center gap-3 min-w-0">
                  <EnvelopeSimple weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">Direct Email</div>
                    <div className="text-xs font-mono text-zinc-900 dark:text-zinc-100 truncate">
                      {personalInfo.email}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/25 text-teal-700 dark:text-teal-300 text-xs font-mono transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check weight="bold" className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy weight="duotone" className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-100/90 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800 hover:border-teal-500/40 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <LinkedinLogo weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <div>
                    <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">LinkedIn</div>
                    <div className="text-xs font-mono text-zinc-900 dark:text-zinc-100">
                      linkedin.com/in/{personalInfo.linkedinUsername}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  weight="bold"
                  className="w-4 h-4 text-zinc-400 group-hover:text-teal-500 transition-colors"
                />
              </a>
            </div>

            {/* Form States: Loading Skeleton, Submitted State, or Form */}
            {loading ? (
              <div className="space-y-4 py-4" aria-live="polite" aria-busy="true">
                <div className="h-10 rounded-xl bg-zinc-200 dark:bg-zinc-800/80 animate-pulse" />
                <div className="h-10 rounded-xl bg-zinc-200 dark:bg-zinc-800/80 animate-pulse" />
                <div className="h-24 rounded-xl bg-zinc-200 dark:bg-zinc-800/80 animate-pulse" />
                <div className="text-center text-xs font-mono text-teal-600 dark:text-teal-400">
                  Encrypting and dispatching message...
                </div>
              </div>
            ) : submitted ? (
              <div className="p-6 rounded-xl bg-teal-500/10 border border-teal-500/30 text-center space-y-2">
                <ShieldCheck weight="duotone" className="w-8 h-8 text-teal-600 dark:text-teal-400 mx-auto" />
                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 font-display">
                  Transmission Received
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-300">
                  Thank you. Rafif will review your message and reply promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {error && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-600 dark:text-rose-300 font-mono flex items-center gap-2">
                    <WarningCircle weight="duotone" className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Quick Inquiry Starters */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 block">
                    Quick inquiry starter
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {INQUIRY_TOPICS.map((topic) => {
                      const active = selectedTopic === topic.id;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => applyTopic(topic)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors cursor-pointer ${
                            active
                              ? 'bg-teal-500/15 border-teal-500/40 text-teal-700 dark:text-teal-300 font-semibold'
                              : 'bg-zinc-100 dark:bg-zinc-900 border-zinc-300 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-teal-500/40'
                          }`}
                        >
                          {topic.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-mono font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: '' });
                    }}
                    placeholder="e.g. Amirul Hakimi"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-teal-500 font-mono"
                  />
                  {fieldErrors.name && (
                    <span className="text-[11px] font-mono text-rose-500 dark:text-rose-400">
                      {fieldErrors.name}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-mono font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Work or Personal Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: '' });
                    }}
                    placeholder="name@organization.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-teal-500 font-mono"
                  />
                  {fieldErrors.email && (
                    <span className="text-[11px] font-mono text-rose-500 dark:text-rose-400">
                      {fieldErrors.email}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-mono font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Inquiry Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows="3"
                    required
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (fieldErrors.message) setFieldErrors({ ...fieldErrors, message: '' });
                    }}
                    placeholder="Scope, role, or security consultation details..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-teal-500 font-sans resize-none"
                  />
                  {fieldErrors.message && (
                    <span className="text-[11px] font-mono text-rose-500 dark:text-rose-400">
                      {fieldErrors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-teal-400 hover:bg-teal-300 text-zinc-950 font-semibold text-xs font-mono flex items-center justify-center gap-2 transition-all active:scale-[0.99] shadow-sm cursor-pointer"
                >
                  <PaperPlaneTilt weight="bold" className="w-4 h-4" />
                  <span>Send Transmission</span>
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
