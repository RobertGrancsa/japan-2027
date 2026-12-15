import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  Route,
  ChevronUp,
  ChevronDown,
  Train,
  Sparkles,
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { TRIP_META, ROUTE_LEGS } from '../data/tripOverview';
import { IMAGES } from '../data/images';
import { SmartImage } from '../components/SmartImage';

interface HomePageProps {
  onOpenRouteOverview: () => void;
}

const SPRING = { type: 'spring' as const, stiffness: 260, damping: 30, mass: 0.9 };

export const HomePage: React.FC<HomePageProps> = ({ onOpenRouteOverview }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [stripOpen, setStripOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen lg:h-screen lg:overflow-hidden bg-[#0b0c10] text-[#f6f3ed] flex flex-col">
      {/* Top Floating Editorial Header */}
      <header className="relative lg:absolute top-0 left-0 right-0 z-30 px-4 sm:px-7 py-4 flex items-center justify-between bg-gradient-to-b from-black/85 via-black/45 to-transparent">
        <div className="flex items-center gap-3.5">
          <motion.div
            layoutId="brand-mark"
            transition={SPRING}
            className="flex items-center gap-2.5"
          >
            <span className="w-3 h-3 rounded-full bg-[#e63946] shadow-[0_0_16px_rgba(230,57,70,0.85)]" />
            <span className="font-display font-extrabold tracking-tight text-lg sm:text-xl text-[#f6f3ed]">
              JAPAN <span className="text-[#e63946]">27</span>
            </span>
          </motion.div>
          <span className="hidden md:inline-block h-4 w-px bg-white/20" />
          <div className="hidden md:flex items-center gap-2 text-xs text-[#f6f3ed]/75 tracking-wide">
            <span className="font-semibold text-[#f6f3ed]">{TRIP_META.dates}</span>
            <span className="text-white/35">•</span>
            <span>17 Nights · 8 Travelers · West → East</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setStripOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/15 text-[#f6f3ed] transition-colors cursor-pointer"
          >
            <Route className="w-3.5 h-3.5 text-[#e63946]" />
            <span className="hidden sm:inline">Trip Timeline</span>
            <span className="sm:hidden">Route</span>
            {stripOpen ? (
              <ChevronDown className="w-3.5 h-3.5 text-white/60" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5 text-white/60" />
            )}
          </button>

          <Link
            to="/everywhere"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#d4a373]/18 hover:bg-[#d4a373]/30 backdrop-blur-md border border-[#d4a373]/35 text-[#f6f3ed] transition-colors"
          >
            <Compass className="w-3.5 h-3.5 text-[#d4a373]" />
            <span>Everywhere in Japan</span>
          </Link>
        </div>
      </header>

      {/* Mobile Trip Intro Banner */}
      <div className="lg:hidden px-4 pb-3 pt-1">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#e63946] font-semibold">
          {TRIP_META.dates} • {TRIP_META.nightsTogether}
        </p>
        <h1 className="font-display font-extrabold text-2xl tracking-tight text-[#f6f3ed] mt-0.5">
          Six Stops Across Japan
        </h1>
        <p className="text-xs text-[#f6f3ed]/65 mt-1">
          Tap any destination to explore highlights, bonus side quests & vote for your favorites.
        </p>
      </div>

      {/* Main 6-Stop Full-Screen Accordion Showcase */}
      <main
        className="flex-1 flex flex-col lg:flex-row w-full lg:h-full gap-2.5 lg:gap-0 px-3 lg:px-0 pb-4 lg:pb-0"
        onMouseLeave={() => setHoveredId(null)}
      >
        {DESTINATIONS.map((dest) => {
          const isHovered = hoveredId === dest.id;
          const someoneHovered = hoveredId !== null;
          const desktopFlex = isHovered
            ? 'lg:flex-[2.25]'
            : someoneHovered
              ? 'lg:flex-[0.82]'
              : 'lg:flex-1';

          return (
            <div
              key={dest.id}
              onMouseEnter={() => setHoveredId(dest.id)}
              onClick={() => navigate(`/city/${dest.id}`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate(`/city/${dest.id}`);
                }
              }}
              aria-label={`Explore ${dest.stopNumber} ${dest.name} (${dest.dates})`}
              className={`group relative overflow-hidden cursor-pointer select-none rounded-2xl lg:rounded-none h-[230px] sm:h-[260px] lg:h-full transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${desktopFlex} lg:border-r lg:border-white/10 last:border-r-0`}
            >
              {/* Shared-Element Background Photo */}
              <motion.div
                layoutId={`dest-bg-${dest.id}`}
                transition={SPRING}
                className="absolute inset-0 w-full h-full"
              >
                <SmartImage
                  src={dest.heroImage}
                  alt={dest.name}
                  kanjiFallback={dest.kanji}
                  loading="eager"
                  className="w-full h-full"
                  imgClassName={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                    isHovered ? 'scale-[1.07]' : 'scale-100 group-hover:scale-105'
                  }`}
                />
                {/* Editorial Contrast Gradient */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isHovered
                      ? 'bg-gradient-to-t from-[#0b0c10]/95 via-[#0b0c10]/35 to-black/40'
                      : 'bg-gradient-to-t from-[#0b0c10]/95 via-[#0b0c10]/55 to-black/55'
                  }`}
                />
              </motion.div>

              {/* Vertical Kanji Watermark */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-14 lg:top-24 right-4 font-kanji text-5xl sm:text-6xl lg:text-7xl font-bold tracking-widest transition-all duration-500 select-none ${
                  isHovered ? 'text-white/22 translate-y-0' : 'text-white/10 lg:translate-y-2'
                }`}
                style={{ writingMode: 'vertical-rl' }}
              >
                {dest.kanji}
              </div>

              {/* Stop Badge Top-Left (Mobile & Desktop) */}
              <div className="relative z-10 h-full flex flex-col justify-between p-5 lg:p-6 lg:pt-24 lg:pb-24">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2">
                    <motion.span
                      layoutId={`dest-num-${dest.id}`}
                      transition={SPRING}
                      className="font-mono text-xs sm:text-sm font-bold tracking-widest text-[#e63946] bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15"
                    >
                      {dest.stopNumber}
                    </motion.span>
                    <span className="text-[11px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-[#f6f3ed]/90">
                      {dest.nights}
                    </span>
                  </div>

                  {dest.may2027Anchor && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#e63946] text-white shadow-lg">
                      <Sparkles className="w-3 h-3" />
                      May Event
                    </span>
                  )}
                </div>

                {/* Bottom City Info */}
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d4a373]">
                    {dest.vibeTag}
                  </p>

                  <div className="flex items-baseline gap-2 flex-wrap">
                    <motion.span
                      layoutId={`dest-title-${dest.id}`}
                      transition={SPRING}
                      className={`font-display font-extrabold leading-tight tracking-tight text-[#f6f3ed] transition-[font-size] duration-300 ${
                        isHovered
                          ? 'text-2xl sm:text-3xl lg:text-2xl xl:text-3xl'
                          : 'text-2xl sm:text-3xl lg:text-[1.1rem] xl:text-[1.3rem] 2xl:text-[1.55rem]'
                      }`}
                    >
                      {dest.shortName}
                    </motion.span>
                    <span className="font-kanji text-xs sm:text-sm text-white/55">
                      {dest.kanji}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#f6f3ed]/80 font-medium">
                    {dest.dates}
                  </p>

                  {/* Expanded editorial teaser on desktop hover */}
                  <div
                    className={`hidden lg:block overflow-hidden transition-all duration-400 ${
                      isHovered ? 'max-h-32 opacity-100 pt-2' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-xs text-[#f6f3ed]/75 leading-relaxed line-clamp-2 mb-3">
                      {dest.tagline}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-white bg-[#e63946] px-3.5 py-1.5 rounded-full">
                      Explore {dest.activities.length} Ideas
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Mobile action cue */}
                  <div className="lg:hidden pt-1 flex items-center justify-between text-xs text-white/75">
                    <span>{dest.activities.length} highlights & options</span>
                    <span className="inline-flex items-center gap-1 text-[#e63946] font-semibold">
                      Explore <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </main>

      {/* Bottom Floating Portal Bar: Everywhere in Japan + Collapsible Route Strip */}
      <div className="relative lg:absolute bottom-0 left-0 right-0 z-30 px-3 sm:px-6 pb-20 lg:pb-3.5 pt-2 pointer-events-none">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-2.5 pointer-events-auto">
          {/* Collapsible Compact Route Timeline Strip */}
          <AnimatePresence>
            {stripOpen && (
              <motion.div
                initial={{ opacity: 0, y: 18, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: 14, height: 0 }}
                transition={{ duration: 0.28 }}
                className="overflow-hidden rounded-2xl glass-card shadow-2xl"
              >
                <div className="p-4 sm:p-5 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Train className="w-4 h-4 text-[#e63946]" />
                      <span className="font-display font-bold text-sm text-[#f6f3ed]">
                        May 6–23, 2027 Shinkansen Flow
                      </span>
                      <span className="text-xs text-white/50 hidden sm:inline">
                        (Bucharest lands May 5 • Zurich lands May 6 • Both fly out NRT May 23)
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setStripOpen(false);
                        onOpenRouteOverview();
                      }}
                      className="text-xs font-semibold text-[#d4a373] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      Full Logistics & Takkyubin Guide
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                    {ROUTE_LEGS.map((leg) => (
                      <Link
                        key={leg.cityId}
                        to={`/city/${leg.cityId}`}
                        className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/8 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-bold text-[#e63946]">
                            {leg.stopNumber}
                          </span>
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white/10 text-white/85">
                            {leg.nights}
                          </span>
                        </div>
                        <p className="font-display font-bold text-xs text-[#f6f3ed] mt-1 truncate">
                          {leg.city}
                        </p>
                        <p className="text-[10px] text-white/55 mt-0.5">{leg.dates}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Dock Row: Everywhere in Japan Portal Banner */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <Link
              to="/everywhere"
              className="group relative overflow-hidden flex-1 sm:max-w-xl rounded-2xl border border-white/15 bg-[#12141b]/88 backdrop-blur-xl px-4 py-3 flex items-center justify-between gap-4 hover:border-[#d4a373]/65 transition-all shadow-xl"
            >
              <motion.div
                layoutId="everywhere-bg"
                transition={SPRING}
                className="absolute inset-0 opacity-28 group-hover:opacity-40 transition-opacity pointer-events-none"
              >
                <img
                  src={IMAGES['hero-everywhere']}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0b0c10] via-[#0b0c10]/70 to-transparent" />
              </motion.div>

              <div className="relative z-10 flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#d4a373]/20 border border-[#d4a373]/40 flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4 text-[#d4a373]" />
                </div>
                <div className="min-w-0">
                  <motion.span
                    layoutId="everywhere-link"
                    transition={SPRING}
                    className="block font-display font-bold text-sm text-[#f6f3ed] truncate"
                  >
                    Anywhere in Japan — 12 Universal Experiences
                  </motion.span>
                  <p className="text-[11px] text-[#f6f3ed]/65 truncate">
                    Tatami ryokans, onsen etiquette, karaoke, konbini runs, goshuincho & NPB baseball
                  </p>
                </div>
              </div>

              <span className="relative z-10 inline-flex items-center gap-1 text-xs font-display font-bold text-[#d4a373] group-hover:translate-x-0.5 transition-transform shrink-0">
                Open
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>

            <button
              onClick={onOpenRouteOverview}
              className="sm:w-auto px-4 py-3 rounded-2xl bg-[#12141b]/88 backdrop-blur-xl border border-white/12 hover:border-[#e63946]/50 text-xs font-semibold text-[#f6f3ed]/85 hover:text-white inline-flex items-center justify-center gap-2 transition-colors cursor-pointer mr-0 sm:mr-36"
            >
              <Route className="w-4 h-4 text-[#e63946]" />
              <span>Group-of-8 Logistics & Full Timeline</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
