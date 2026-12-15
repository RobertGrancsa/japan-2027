import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, CloudSun, Mountain, Sparkles } from 'lucide-react';
import { FUJI_COMPARISON } from '../data/tripOverview';

export type FujiSelection = 'both' | 'hakone' | 'kawaguchiko';

interface FujiComparisonProps {
  selected: FujiSelection;
  onChange: (val: FujiSelection) => void;
}

const TABS: { id: FujiSelection; label: string; sub: string }[] = [
  { id: 'both', label: 'Side-by-Side Comparison', sub: 'Show all 16 options' },
  { id: 'hakone', label: 'Focus: Hakone', sub: 'Onsen, Art & Round Course' },
  { id: 'kawaguchiko', label: 'Focus: Fujikawaguchiko', sub: 'Giant Fuji & Pagoda' },
];

export const FujiComparison: React.FC<FujiComparisonProps> = ({ selected, onChange }) => {
  return (
    <section className="rounded-3xl overflow-hidden bg-[#12141c] border border-white/12 shadow-2xl">
      {/* Header & Mode Switcher */}
      <div className="p-6 sm:p-8 border-b border-white/10 bg-gradient-to-r from-[#181c28] via-[#12141c] to-[#1b151a]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#d4a373] font-semibold mb-2">
              <Mountain className="w-4 h-4" />
              Stop 05 Decision Tool • Mon, May 17 (Weekday Night)
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#f6f3ed]">
              Hakone vs. Fujikawaguchiko
            </h2>
            <p className="text-sm text-[#f6f3ed]/70 mt-1.5 max-w-2xl">
              Compare both Mt. Fuji bases across transit from Kyoto, scenery, ryokan/onsen vibe,
              and May cloud-day resilience — and filter the cards below interactively.
            </p>
          </div>

          {/* Interactive Toggle Pills */}
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#0b0c10] border border-white/10">
            {TABS.map((tab) => {
              const active = selected === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onChange(tab.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-white/60 hover:text-white/90'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="fuji-toggle-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-[#e63946]"
                    />
                  )}
                  <span className="relative z-10 block font-display font-bold text-xs sm:text-sm">
                    {tab.label}
                  </span>
                  <span
                    className={`relative z-10 block text-[10px] ${
                      active ? 'text-white/85' : 'text-white/40'
                    }`}
                  >
                    {tab.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Comparison Matrix */}
      <div className="p-5 sm:p-8 space-y-3">
        {/* Column Headers (Desktop) */}
        <div className="hidden md:grid md:grid-cols-12 gap-4 px-4 pb-2 text-xs uppercase tracking-[0.18em] font-semibold text-white/45">
          <div className="col-span-3">Comparison Factor</div>
          <div
            className={`col-span-4.5 md:col-span-4 flex items-center gap-2 ${
              selected === 'kawaguchiko' ? 'opacity-40' : 'text-[#d4a373]'
            }`}
          >
            <CloudSun className="w-4 h-4" />
            Hakone (箱根)
          </div>
          <div
            className={`col-span-5 flex items-center gap-2 ${
              selected === 'hakone' ? 'opacity-40' : 'text-[#e63946]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Fujikawaguchiko (富士河口湖)
          </div>
        </div>

        {FUJI_COMPARISON.map((row) => (
          <div
            key={row.criterion}
            className="grid grid-cols-1 md:grid-cols-12 gap-3.5 md:gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/8"
          >
            <div className="md:col-span-3 flex items-center">
              <h3 className="font-display font-bold text-sm text-[#f6f3ed]">
                {row.criterion}
              </h3>
            </div>

            <div
              className={`md:col-span-4 p-3.5 rounded-xl transition-opacity border ${
                selected === 'kawaguchiko'
                  ? 'opacity-40 border-white/5 bg-black/20'
                  : row.winner === 'hakone'
                    ? 'bg-[#d4a373]/10 border-[#d4a373]/35'
                    : 'bg-white/[0.02] border-white/8'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="md:hidden text-[11px] uppercase tracking-wider font-bold text-[#d4a373]">
                  Hakone
                </span>
                {row.winner === 'hakone' && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#d4a373]">
                    <CheckCircle2 className="w-3 h-3" /> Edge: Hakone
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-[13px] text-[#f6f3ed]/85 leading-relaxed">
                {row.hakone}
              </p>
            </div>

            <div
              className={`md:col-span-5 p-3.5 rounded-xl transition-opacity border ${
                selected === 'hakone'
                  ? 'opacity-40 border-white/5 bg-black/20'
                  : row.winner === 'kawaguchiko'
                    ? 'bg-[#e63946]/10 border-[#e63946]/35'
                    : 'bg-white/[0.02] border-white/8'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="md:hidden text-[11px] uppercase tracking-wider font-bold text-[#e63946]">
                  Fujikawaguchiko
                </span>
                {row.winner === 'kawaguchiko' && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#e63946]">
                    <CheckCircle2 className="w-3 h-3" /> Edge: Kawaguchiko
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-[13px] text-[#f6f3ed]/85 leading-relaxed">
                {row.kawaguchiko}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
