'use client';

import React, { useState, useRef, useEffect } from 'react';
import { TerminalWindow, X, Play } from '@phosphor-icons/react';
import { personalInfo, experiences, certifications, education, projects } from '../data/portfolioData';

const quickCommands = ['whoami', 'projects', 'skills', 'experience', 'certs', 'edu', 'scan', 'contact', 'clear'];

export default function TerminalConsole({ isOpen, onClose }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', content: 'SEC-CONSOLE [Interactive Security & Career Inspection Shell]' },
    { type: 'system', content: 'Host: rafif-security-gateway | Location: Kuala Lumpur, MY' },
    { type: 'system', content: 'Select a command below or type "help" to inspect telemetry.\n' }
  ]);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }

    const newHistory = [...history, { type: 'user', content: `$ ${rawCmd}` }];

    switch (cmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          content: `Available Commands:
  whoami       : Executive summary of Rafif Fadli
  projects     : Inspect live production systems (Cookie Scanner, Booking Demo)
  skills       : Inspect security, telemetry, and enterprise network stack
  experience   : Career dossier and operational deliverables
  certs        : List 5x verified industry certifications
  edu          : Academic honors and university credentials
  contact      : Direct communication channels
  scan         : Run live security posture diagnostic
  clear        : Clear terminal buffer
  exit         : Close console`
        });
        break;

      case 'projects':
      case 'project':
      case 'proj':
        newHistory.push({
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
        newHistory.push({
          type: 'output',
          content: `NAME     : ${personalInfo.name}
ROLE     : ${personalInfo.title}
LOCATION : ${personalInfo.fullLocation}
SUMMARY  : ${personalInfo.bio}`
        });
        break;

      case 'skills':
        newHistory.push({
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
        newHistory.push({
          type: 'output',
          content: experiences
            .map((e) => `[${e.period}] ${e.company} - ${e.role}\n  -> ${e.highlights[0]}`)
            .join('\n\n')
        });
        break;

      case 'certs':
      case 'certifications':
        newHistory.push({
          type: 'output',
          content: certifications
            .map((c) => `[VERIFIED] ${c.title}\n  Issuer: ${c.issuer} | ID: ${c.code}`)
            .join('\n\n')
        });
        break;

      case 'edu':
      case 'education':
        newHistory.push({
          type: 'output',
          content: education
            .map((e) => `${e.degree}\n  ${e.institution} (${e.period}) | ${e.status}`)
            .join('\n\n')
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          content: `EMAIL    : ${personalInfo.email}
LINKEDIN : ${personalInfo.linkedin}
GITHUB   : ${personalInfo.github}`
        });
        break;

      case 'scan':
      case 'matrix':
        newHistory.push({
          type: 'output',
          content: `[+] Initializing security posture diagnostic...
[+] Telemetry Stream: 128,490 events parsed
[+] CrowdStrike Falcon EDR: 0 active breaches detected
[+] SecurityScoreCard Benchmark: Grade A (98/100)
[+] Hospitality & Fintech NOC SLA: 99.9% Uptime Verified`
        });
        break;

      default:
        newHistory.push({
          type: 'error',
          content: `Command not recognized: "${cmd}". Type "help" for available commands.`
        });
    }

    setHistory(newHistory);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Security Console"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md"
    >
      <div className="w-full max-w-3xl h-[540px] rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl flex flex-col overflow-hidden font-mono text-xs text-zinc-200">
        {/* Console Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-zinc-900/90 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <button
                onClick={onClose}
                className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-400 transition-colors"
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
            <span className="text-[10px] text-teal-300 px-2 py-0.5 rounded-md bg-teal-500/10 border border-teal-500/30">
              ESC to close
            </span>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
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
              onClick={() => executeCommand(cmd)}
              className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-teal-500/40 text-[11px] text-zinc-300 hover:text-teal-300 transition-colors shrink-0"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output Buffer */}
        <div className="flex-1 p-5 overflow-y-auto space-y-3 leading-relaxed select-text">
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

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2.5 px-5 py-3.5 bg-zinc-900/80 border-t border-zinc-800"
        >
          <label htmlFor="terminal-command-input" className="text-teal-400 font-bold">
            $
          </label>
          <input
            id="terminal-command-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help', 'whoami', 'projects', 'experience', 'scan'..."
            className="flex-1 bg-transparent text-zinc-100 placeholder-zinc-500 focus:outline-none font-mono"
            autoComplete="off"
            spellCheck="false"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-400 hover:bg-teal-300 text-zinc-950 font-semibold text-[11px] transition-colors"
          >
            <Play weight="fill" className="w-3 h-3" />
            <span>Execute</span>
          </button>
        </form>
      </div>
    </div>
  );
}
