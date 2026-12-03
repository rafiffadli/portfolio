'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { TerminalWindow, X, Play } from '@phosphor-icons/react';
import {
  personalInfo,
  experiences,
  certifications,
  education,
  projects
} from '../data/portfolioData';

const quickCommands = [
  'whoami',
  'scan',
  'projects',
  'skills',
  'experience',
  'certs',
  'theme',
  'mail',
  'clear'
];

const allCompletableCommands = [
  'help',
  'whoami',
  'scan',
  'projects',
  'skills',
  'experience',
  'certs',
  'edu',
  'contact',
  'mail',
  'theme',
  'theme dark',
  'theme light',
  'goto about',
  'goto skills',
  'goto experience',
  'goto projects',
  'goto certifications',
  'goto education',
  'clear',
  'exit'
];

const sectionAliasMap = {
  about: 'about',
  hero: 'about',
  skills: 'skills',
  capabilities: 'skills',
  experience: 'experience',
  exp: 'experience',
  projects: 'projects',
  proj: 'projects',
  certs: 'certifications',
  certifications: 'certifications',
  credentials: 'certifications',
  edu: 'education',
  education: 'education'
};

export default function TerminalConsole({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onSetTheme,
  onOpenContact
}) {
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const [isScanning, setIsScanning] = useState(false);
  const [history, setHistory] = useState([
    { type: 'system', content: 'SEC-CONSOLE [Interactive Security & Career Inspection Shell]' },
    { type: 'system', content: 'Host: rafif-security-gateway | Location: Kuala Lumpur, MY' },
    {
      type: 'system',
      content: 'Tip: Use TAB to autocomplete, UP/DOWN for history, or type "help".\n'
    }
  ]);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const scanTimersRef = useRef([]);
  const reduce = useReducedMotion();

  const clearScanTimers = () => {
    scanTimersRef.current.forEach((id) => clearTimeout(id));
    scanTimersRef.current = [];
  };

  useEffect(() => {
    if (isOpen) {
      const id = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }, [history, reduce]);

  useEffect(() => {
    return () => clearScanTimers();
  }, []);

  const suggestion = useMemo(() => {
    const trimmed = input.toLowerCase();
    if (!trimmed) return '';
    const match = allCompletableCommands.find(
      (c) => c.startsWith(trimmed) && c !== trimmed
    );
    return match || '';
  }, [input]);

  const appendLines = (lines) => {
    setHistory((prev) => [...prev, ...lines]);
  };

  const runStreamingScan = (rawCmd) => {
    clearScanTimers();
    appendLines([{ type: 'user', content: `$ ${rawCmd}` }]);

    const steps = [
      '[+] Initializing security posture diagnostic...',
      '[+] Telemetry Stream: 128,490 enterprise events parsed',
      '[+] CrowdStrike Falcon EDR: 0 active breaches detected',
      '[+] SecurityScoreCard Benchmark: Grade A (98/100)',
      '[+] Aruba / Ruckus / Meraki Controllers: 99.9% SLA Uptime Verified',
      '[+] Payment Tokenization & TLS 1.3 Controls: Hardened'
    ];

    if (reduce) {
      appendLines([{ type: 'output', content: steps.join('\n') }]);
      return;
    }

    setIsScanning(true);
    steps.forEach((line, idx) => {
      const timerId = setTimeout(() => {
        appendLines([{ type: 'output', content: line }]);
        if (idx === steps.length - 1) {
          setIsScanning(false);
        }
      }, (idx + 1) * 125);
      scanTimersRef.current.push(timerId);
    });
  };

  const executeCommand = (rawCmd) => {
    const cleanInput = rawCmd.trim();
    if (!cleanInput) return;

    const cmd = cleanInput.toLowerCase();
    setCmdHistory((prev) => [...prev, cleanInput]);
    setHistoryCursor(-1);
    setInput('');

    if (cmd === 'clear') {
      clearScanTimers();
      setIsScanning(false);
      setHistory([]);
      return;
    }

    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }

    if (cmd === 'scan' || cmd === 'matrix' || cmd === 'audit') {
      runStreamingScan(cleanInput);
      return;
    }

    if (cmd === 'mail' || cmd === 'hire') {
      appendLines([
        { type: 'user', content: `$ ${cleanInput}` },
        { type: 'output', content: 'Opening encrypted Contact Dispatch dialog...' }
      ]);
      onClose();
      onOpenContact?.();
      return;
    }

    if (cmd === 'theme' || cmd.startsWith('theme ')) {
      const arg = cmd.replace('theme', '').trim();
      let nextMode = theme === 'dark' ? 'light' : 'dark';
      if (arg === 'dark' || arg === 'light') {
        nextMode = arg;
        onSetTheme ? onSetTheme(nextMode) : onToggleTheme?.();
      } else {
        onToggleTheme?.();
      }
      appendLines([
        { type: 'user', content: `$ ${cleanInput}` },
        { type: 'output', content: `Interface theme switched to [${nextMode.toUpperCase()}].` }
      ]);
      return;
    }

    if (cmd.startsWith('goto ')) {
      const targetKey = cmd.replace('goto ', '').trim();
      const sectionId = sectionAliasMap[targetKey];
      if (sectionId) {
        const el = document.getElementById(sectionId);
        appendLines([
          { type: 'user', content: `$ ${cleanInput}` },
          { type: 'output', content: `Navigating to #${sectionId}...` }
        ]);
        onClose();
        if (el) {
          el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
        }
      } else {
        appendLines([
          { type: 'user', content: `$ ${cleanInput}` },
          {
            type: 'error',
            content: `Unknown section "${targetKey}". Try: goto skills, goto experience, goto projects.`
          }
        ]);
      }
      return;
    }

    const nextEntries = [{ type: 'user', content: `$ ${cleanInput}` }];

    switch (cmd) {
      case 'help':
        nextEntries.push({
          type: 'output',
          content: `Available Commands:
  whoami            : Executive summary of Rafif Fadli
  scan              : Stream live security posture diagnostic
  projects          : Inspect live production systems
  skills            : Inspect security, telemetry & network stack
  experience        : Career dossier and operational deliverables
  certs             : List 5x verified industry certifications
  edu               : Academic honors and university credentials
  goto <section>    : Jump to section (about, skills, experience, projects, certs, edu)
  theme [dark|light]: Toggle or set portfolio color mode
  mail              : Open direct Contact Dispatch modal
  contact           : Print communication endpoints
  clear             : Clear terminal buffer
  exit              : Close console`
        });
        break;

      case 'projects':
      case 'project':
      case 'proj':
        nextEntries.push({
          type: 'output',
          content: projects
            .map(
              (p) =>
                `[${p.status}] ${p.title} (${p.category})\n  Endpoint : ${p.url}\n  Summary  : ${p.description}`
            )
            .join('\n\n')
        });
        break;

      case 'whoami':
      case 'about':
        nextEntries.push({
          type: 'output',
          content: `NAME     : ${personalInfo.name}
ROLE     : ${personalInfo.title}
LOCATION : ${personalInfo.fullLocation}
SUMMARY  : ${personalInfo.bio}`
        });
        break;

      case 'skills':
        nextEntries.push({
          type: 'output',
          content: `[CORE DEFENSE & RISK GOVERNANCE]
- Risk Management, Tokenization Controls & IT Governance
- Vulnerability Assessment & CVE Trend Analytics
- Threat Intelligence (CrowdStrike Falcon / SecurityScoreCard)
- Management Information Systems (MIS) & Power BI Telemetry

[ENTERPRISE NETWORK & NOC INFRASTRUCTURE]
- Cisco Switching, Routing & Wireless (CCNA)
- Aruba & Ruckus Controllers (SmartZone, ZoneDirector, Unleashed)
- Cisco Meraki, SolarWinds Orion, SevOne & EnGenius Cloud`
        });
        break;

      case 'experience':
      case 'exp':
        nextEntries.push({
          type: 'output',
          content: experiences
            .map((e) => `[${e.period}] ${e.company} - ${e.role}\n  -> ${e.highlights[0]}`)
            .join('\n\n')
        });
        break;

      case 'certs':
      case 'certifications':
        nextEntries.push({
          type: 'output',
          content: certifications
            .map((c) => `[VERIFIED] ${c.title}\n  Issuer: ${c.issuer} | ID: ${c.code}`)
            .join('\n\n')
        });
        break;

      case 'edu':
      case 'education':
        nextEntries.push({
          type: 'output',
          content: education
            .map((e) => `${e.degree}\n  ${e.institution} (${e.period}) | ${e.status}`)
            .join('\n\n')
        });
        break;

      case 'contact':
        nextEntries.push({
          type: 'output',
          content: `EMAIL    : ${personalInfo.email}
LINKEDIN : ${personalInfo.linkedin}
GITHUB   : ${personalInfo.github}
TIP      : Type "mail" to open the interactive contact form.`
        });
        break;

      default:
        nextEntries.push({
          type: 'error',
          content: `Command not recognized: "${cmd}". Type "help" for available commands.`
        });
    }

    appendLines(nextEntries);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab' && suggestion) {
      e.preventDefault();
      setInput(suggestion);
      return;
    }

    if (e.key === 'ArrowUp') {
      if (cmdHistory.length === 0) return;
      e.preventDefault();
      const nextCursor =
        historyCursor === -1
          ? cmdHistory.length - 1
          : Math.max(0, historyCursor - 1);
      setHistoryCursor(nextCursor);
      setInput(cmdHistory[nextCursor]);
    } else if (e.key === 'ArrowDown') {
      if (historyCursor === -1) return;
      e.preventDefault();
      if (historyCursor >= cmdHistory.length - 1) {
        setHistoryCursor(-1);
        setInput('');
      } else {
        const nextCursor = historyCursor + 1;
        setHistoryCursor(nextCursor);
        setInput(cmdHistory[nextCursor]);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Security Console"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="w-full max-w-3xl h-[560px] max-h-[88dvh] rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl flex flex-col overflow-hidden font-mono text-xs text-zinc-200"
          >
            {/* Console Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-zinc-900/90 border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={onClose}
                    className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-400 transition-colors cursor-pointer"
                    aria-label="Close console"
                  />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-teal-500/80" />
                </div>
                <span className="text-zinc-300 font-semibold flex items-center gap-2 ml-1">
                  <TerminalWindow weight="duotone" className="w-4 h-4 text-teal-400" />
                  <span>rafif@sec-gateway:~</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-block text-[10px] text-teal-300 px-2 py-0.5 rounded-md bg-teal-500/10 border border-teal-500/30">
                  TAB complete / ESC close
                </span>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                  aria-label="Close terminal modal"
                >
                  <X weight="bold" className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Command Bar */}
            <div className="px-5 py-2.5 bg-zinc-900/50 border-b border-zinc-800/80 flex items-center gap-1.5 overflow-x-auto">
              <span className="text-[10px] text-zinc-500 shrink-0 mr-1">Quick run:</span>
              {quickCommands.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  disabled={isScanning && cmd === 'scan'}
                  onClick={() => executeCommand(cmd)}
                  className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-teal-500/40 text-[11px] text-zinc-300 hover:text-teal-300 transition-colors shrink-0 cursor-pointer disabled:opacity-50"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Output Buffer */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="flex-1 p-5 overflow-y-auto space-y-2.5 leading-relaxed select-text"
            >
              {history.map((item, idx) => (
                <div key={idx} className="whitespace-pre-wrap">
                  {item.type === 'user' && (
                    <span className="text-teal-400 font-semibold">{item.content}</span>
                  )}
                  {item.type === 'system' && (
                    <span className="text-zinc-400">{item.content}</span>
                  )}
                  {item.type === 'output' && (
                    <span className="text-zinc-100">{item.content}</span>
                  )}
                  {item.type === 'error' && (
                    <span className="text-rose-400">{item.content}</span>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input Form with Ghost Autocomplete */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2.5 px-5 py-3.5 bg-zinc-900/80 border-t border-zinc-800"
            >
              <label htmlFor="terminal-command-input" className="text-teal-400 font-bold">
                $
              </label>
              <div className="relative flex-1 flex items-center">
                {suggestion && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center text-zinc-600 font-mono whitespace-pre"
                  >
                    {suggestion}
                  </span>
                )}
                <input
                  id="terminal-command-input"
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type 'help', 'scan', 'goto projects', 'theme'..."
                  className="relative z-10 w-full bg-transparent text-zinc-100 placeholder-zinc-500 focus:outline-none font-mono"
                  autoComplete="off"
                  spellCheck="false"
                />
              </div>
              {suggestion && (
                <button
                  type="button"
                  onClick={() => {
                    setInput(suggestion);
                    inputRef.current?.focus();
                  }}
                  className="hidden sm:inline-block px-2 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-[10px] text-zinc-300 hover:text-teal-300 cursor-pointer"
                >
                  TAB
                </button>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-400 hover:bg-teal-300 text-zinc-950 font-semibold text-[11px] transition-colors cursor-pointer"
              >
                <Play weight="fill" className="w-3 h-3" />
                <span>Execute</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
