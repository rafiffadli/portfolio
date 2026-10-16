import React, { useState } from 'react';
import { SlidersHorizontal, ArrowCounterClockwise, Sun, Moon, Sparkle } from '@phosphor-icons/react';

export default function AeroControls({
  config,
  setConfig,
  resetConfig,
  theme,
  onToggleTheme
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <div className="flex items-center gap-2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group flex items-center gap-2 px-4 py-2.5 rounded-xl precision-surface text-zinc-800 dark:text-zinc-200 hover:border-teal-500/50 transition-all duration-200 active:scale-[0.98]"
          aria-expanded={isOpen}
          aria-label="Configure environment and physics"
        >
          <Sparkle weight="duotone" className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span className="text-xs font-mono font-medium">Environment</span>
          <SlidersHorizontal
            weight="bold"
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              isOpen ? 'rotate-90 text-teal-600 dark:text-teal-400' : 'text-zinc-500'
            }`}
          />
        </button>
      </div>

      {isOpen && (
        <div className="absolute bottom-14 right-0 w-80 p-5 rounded-2xl precision-surface text-zinc-800 dark:text-zinc-200 shadow-2xl">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200 dark:border-zinc-800">
            <span className="text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-100">
              Environment & Physics
            </span>
            <button
              onClick={resetConfig}
              className="p-1.5 rounded-lg text-zinc-500 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60 transition-colors"
              title="Reset physics to default"
              aria-label="Reset physics to default"
            >
              <ArrowCounterClockwise weight="bold" className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4 text-xs font-mono">
            {/* Surface Theme */}
            <div className="flex items-center justify-between">
              <span className="text-zinc-600 dark:text-zinc-400">Surface Mode</span>
              <button
                onClick={onToggleTheme}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 hover:border-teal-500/40 transition-colors"
              >
                {theme === 'dark' ? (
                  <>
                    <Moon weight="duotone" className="w-3.5 h-3.5 text-teal-400" />
                    <span>Obsidian Dark</span>
                  </>
                ) : (
                  <>
                    <Sun weight="duotone" className="w-3.5 h-3.5 text-teal-600" />
                    <span>Alabaster Light</span>
                  </>
                )}
              </button>
            </div>

            {/* Mouse Physics */}
            <div>
              <label className="block text-zinc-600 dark:text-zinc-400 mb-2">Cursor Field</label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-zinc-200/60 dark:bg-zinc-900/80 rounded-xl border border-zinc-300/80 dark:border-zinc-800">
                {['repel', 'attract', 'float'].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setConfig({ ...config, interactionMode: mode })}
                    className={`py-1.5 text-[11px] capitalize rounded-lg transition-all ${
                      config.interactionMode === mode
                        ? 'bg-teal-500/15 text-teal-700 dark:text-teal-300 font-semibold border border-teal-500/30'
                        : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Velocity */}
            <div>
              <div className="flex justify-between mb-1.5 tabular-nums">
                <span className="text-zinc-600 dark:text-zinc-400">Shard Velocity</span>
                <span className="text-teal-600 dark:text-teal-400 font-semibold">{config.speed.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="2.5"
                step="0.1"
                value={config.speed}
                onChange={(e) => setConfig({ ...config, speed: parseFloat(e.target.value) })}
                className="w-full h-1.5 bg-zinc-300 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
              />
            </div>

            {/* Shard Density */}
            <div>
              <div className="flex justify-between mb-1.5 tabular-nums">
                <span className="text-zinc-600 dark:text-zinc-400">Shard Density</span>
                <span className="text-teal-600 dark:text-teal-400 font-semibold">{config.shardCount}</span>
              </div>
              <input
                type="range"
                min="12"
                max="55"
                step="4"
                value={config.shardCount}
                onChange={(e) => setConfig({ ...config, shardCount: parseInt(e.target.value, 10) })}
                className="w-full h-1.5 bg-zinc-300 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
              />
            </div>

            {/* Grain Texture */}
            <div className="flex items-center justify-between pt-2 border-t border-zinc-200 dark:border-zinc-800">
              <span className="text-zinc-600 dark:text-zinc-400">Optical Grain</span>
              <button
                onClick={() => setConfig({ ...config, grain: !config.grain })}
                className={`px-3 py-1 rounded-lg text-[11px] font-medium transition-all ${
                  config.grain
                    ? 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30'
                    : 'bg-zinc-200 dark:bg-zinc-900 text-zinc-500 border border-zinc-300 dark:border-zinc-800'
                }`}
              >
                {config.grain ? 'Active' : 'Off'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
