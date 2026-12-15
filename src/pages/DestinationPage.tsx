import React, { useMemo, useState, useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Train,
  Footprints,
  Users,
  CloudSun,
  Sparkles,
  Calendar,
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Compass,
  CheckCircle2,
} from 'lucide-react';
import { DESTINATIONS, getDestinationById } from '../data/destinations';
import type { FilterTab } from '../types';
import { SmartImage } from '../components/SmartImage';
import { ActivityCard } from '../components/ActivityCard';
import { FujiComparison, type FujiSelection } from '../components/FujiComparison';
import type { LightboxData } from '../components/PhotoLightbox';

interface DestinationPageProps {
  onInspectPhoto: (data: LightboxData) => void;
}

const FILTER_TABS: FilterTab[] = [
  'All',
  'Core Picks',
  'Landmarks & Culture',
  'Food & Nightlife',
  'Day Trips & Nature',
  'Side Quests & Alternatives',
];

const SPRING = { type: 'spring' as const, stiffness: 260, damping: 30, mass: 0.9 };

export const DestinationPage: React.FC<DestinationPageProps> = ({ onInspectPhoto }) => {
  const { id } = useParams<{ id: string }>();
  const dest = getDestinationById(id);

  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [fujiArea, setFujiArea] = useState<FujiSelection>('both');

  useEffect(() => {
    setActiveFilter('All');
    setFujiArea('both');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [id]);

  const currentIdx = DESTINATIONS.findIndex((d) => d.id === id);
  const prevDest = currentIdx > 0 ? DESTINATIONS[currentIdx - 1] : null;
  const nextDest =
    currentIdx >= 0 && currentIdx < DESTINATIONS.length - 1
      ? DESTINATIONS[currentIdx + 1]
      : null;

  const baseActivities = useMemo(() => {
    if (!dest) return [];
    if (dest.id !== 'fuji' || fujiArea === 'both') return dest.activities;
    return dest.activities.filter(
      (a) => a.fujiArea === 'both' || a.fujiArea === fujiArea
    );
  }, [dest, fujiArea]);

  const tabCounts = useMemo(() => {
    const counts: Record<FilterTab, number> = {
      All: baseActivities.length,
      'Core Picks': baseActivities.filter((a) => a.isCore).length,
      'Landmarks & Culture': baseActivities.filter(
        (a) => a.category === 'Landmarks & Culture'
      ).length,
      'Food & Nightlife': baseActivities.filter((a) => a.category === 'Food & Nightlife')
        .length,
      'Day Trips & Nature': baseActivities.filter(
        (a) => a.category === 'Day Trips & Nature'
      ).length,
      'Side Quests & Alternatives': baseActivities.filter(
        (a) => a.category === 'Side Quests & Alternatives'
      ).length,
    };
    return counts;
  }, [baseActivities]);

  const filteredActivities = useMemo(() => {
    if (activeFilter === 'All') return baseActivities;
    if (activeFilter === 'Core Picks') return baseActivities.filter((a) => a.isCore);
    return baseActivities.filter((a) => a.category === activeFilter);
  }, [baseActivities, activeFilter]);

  if (!dest) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-[#0b0c10] text-[#f6f3ed] pb-24">
      {/* FULL-SCREEN EDITORIAL HERO HEADER */}
      <section className="relative h-[82vh] min-h-[540px] max-h-[880px] w-full overflow-hidden flex items-end">
        {/* Shared-Element Hero Photo expanding from Home panel */}
        <motion.div
          key={`hero-bg-${dest.id}`}
          layoutId={`dest-bg-${dest.id}`}
          initial={{ opacity: 0.82 }}
          animate={{ opacity: 1 }}
          transition={SPRING}
          className="absolute inset-0 w-full h-full"
        >
          <SmartImage
            src={dest.heroImage}
            alt={dest.name}
            kanjiFallback={dest.kanji}
            loading="eager"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-[#0b0c10]/45 to-black/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0c10]/80 via-transparent to-transparent" />
        </motion.div>

        {/* Giant Editorial Kanji Watermark */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          aria-hidden="true"
          className="pointer-events-none absolute top-24 right-6 sm:right-12 font-kanji text-7xl sm:text-8xl lg:text-[9.5rem] font-bold text-white/10 select-none leading-none"
          style={{ writingMode: 'vertical-rl' }}
        >
          {dest.kanji}
        </motion.div>

        {/* Inspect Hero Photo Button */}
        <button
          onClick={() =>
            onInspectPhoto({
              src: dest.heroImage,
              title: `${dest.stopNumber} · ${dest.name}`,
              subtitle: `${dest.dates} • ${dest.nights}`,
              caption: dest.heroCaption,
              locationName: dest.shortName,
            })
          }
          aria-label="Inspect full-screen hero photograph"
          className="absolute top-22 right-4 sm:right-8 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-black/50 hover:bg-black/75 backdrop-blur-md border border-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">View Photo</span>
        </button>

        {/* Hero Typography & Meta */}
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-8 pb-12 sm:pb-16">
          <motion.div
            key={`hero-copy-${dest.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="max-w-3xl space-y-4"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-[#e63946] text-white font-mono text-xs font-bold tracking-widest">
                STOP {dest.stopNumber} / 06
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 backdrop-blur-md text-xs font-semibold text-[#f6f3ed]">
                <Calendar className="w-3.5 h-3.5 text-[#d4a373]" />
                {dest.dates} • {dest.nights}
              </span>
              <span className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-xs uppercase tracking-[0.16em] text-[#d4a373] font-semibold">
                {dest.vibeTag}
              </span>
            </div>

            <div className="flex items-baseline gap-4 flex-wrap">
              <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#f6f3ed] leading-[0.98]">
                {dest.name}
              </h1>
              <span className="font-kanji text-2xl sm:text-3xl text-white/50">
                {dest.kanji}
              </span>
            </div>

            <p className="text-base sm:text-lg text-[#f6f3ed]/85 leading-relaxed max-w-2xl">
              {dest.tagline}
            </p>

            <div className="pt-1 inline-flex items-center gap-2 text-xs sm:text-sm text-[#d4a373] bg-black/50 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
              <Train className="w-4 h-4 shrink-0" />
              <span>{dest.transitIn}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MAIN EDITORIAL CONTENT */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-12 mt-4">
        {/* MAY 2027 ANCHOR CALLOUT (Kyoto Aoi Matsuri / Tokyo Grand Sumo) */}
        {dest.may2027Anchor && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl p-6 sm:p-7 bg-gradient-to-r from-[#e63946]/22 via-[#e63946]/10 to-[#d4a373]/12 border border-[#e63946]/40 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e63946]">
                <Sparkles className="w-4 h-4" />
                May 2027 Anchor Event • {dest.may2027Anchor.dates}
              </div>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#f6f3ed]">
                {dest.may2027Anchor.title}
              </h2>
              <p className="text-sm text-[#f6f3ed]/85 leading-relaxed max-w-3xl">
                {dest.may2027Anchor.note}
              </p>
            </div>
          </motion.div>
        )}

        {/* "WHAT TO EXPECT" REALITY BAR (Editorial Warm Off-White Paper Surface) */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl bg-[#f6f3ed] text-[#0b0c10] p-6 sm:p-9 shadow-2xl"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#0b0c10]/12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#e63946]">
                Field Notes · Group of 8 Reality Check
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight mt-0.5">
                What to Expect in {dest.shortName}
              </h2>
            </div>
            <span className="font-kanji text-xl text-[#0b0c10]/25">{dest.kanji}</span>
          </div>

          {/* 3 Key Metrics */}
          <div className="grid sm:grid-cols-3 gap-4 py-6 border-b border-[#0b0c10]/12">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0b0c10] text-[#f6f3ed] flex items-center justify-center shrink-0">
                <Footprints className="w-5 h-5 text-[#e63946]" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider font-bold text-[#0b0c10]/55">
                  Walking Intensity
                </p>
                <p className="font-display font-bold text-sm sm:text-base mt-0.5">
                  {dest.realityBar.walking}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0b0c10] text-[#f6f3ed] flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-[#d4a373]" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider font-bold text-[#0b0c10]/55">
                  Crowd Level
                </p>
                <p className="font-display font-bold text-sm sm:text-base mt-0.5">
                  {dest.realityBar.crowds}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0b0c10] text-[#f6f3ed] flex items-center justify-center shrink-0">
                <CloudSun className="w-5 h-5 text-[#3d5a80]" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider font-bold text-[#0b0c10]/55">
                  May Weather
                </p>
                <p className="font-display font-bold text-sm sm:text-base mt-0.5">
                  {dest.realityBar.weather}
                </p>
              </div>
            </div>
          </div>

          {/* Group-of-8 Practical Heads-Ups */}
          <div className="pt-5 grid md:grid-cols-3 gap-4">
            {dest.realityBar.groupTips.map((tip, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#0b0c10]/[0.05] border border-[#0b0c10]/8 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-[#e63946] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-[13px] text-[#0b0c10]/85 leading-relaxed">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* MT. FUJI INTERACTIVE HAKONE VS. FUJIKAWAGUCHIKO COMPARISON */}
        {dest.id === 'fuji' && (
          <FujiComparison selected={fujiArea} onChange={setFujiArea} />
        )}

        {/* ACTIVITY CATALOG + STICKY CATEGORY FILTER BAR */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#e63946] font-semibold">
                Curated Catalog · Tap ♥ to Vote for Group Chat
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#f6f3ed] mt-1">
                Core Highlights &amp; Bonus Ideas
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#f6f3ed]/60">
              Showing <span className="font-bold text-[#f6f3ed]">{filteredActivities.length}</span> of{' '}
              {baseActivities.length} experiences
              {dest.id === 'fuji' && fujiArea !== 'both'
                ? ` (${fujiArea === 'hakone' ? 'Hakone' : 'Fujikawaguchiko'} filter active)`
                : ''}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="sticky top-16 z-30 -mx-4 sm:-mx-8 px-4 sm:px-8 py-3 bg-[#0b0c10]/88 backdrop-blur-lg border-y border-white/8">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {FILTER_TABS.map((tab) => {
                const count = tabCounts[tab];
                if (count === 0 && tab !== 'All') return null;
                const active = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                      active
                        ? 'text-white'
                        : 'text-[#f6f3ed]/65 hover:text-white bg-white/[0.04] hover:bg-white/[0.08]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="city-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#e63946]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{tab}</span>
                      <span
                        className={`text-[11px] font-mono px-1.5 py-0.2 rounded-full ${
                          active ? 'bg-black/25 text-white' : 'bg-white/10 text-white/60'
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Photo Cards Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredActivities.map((activity) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  locationName={dest.name}
                  onInspectPhoto={onInspectPhoto}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* WEST-TO-EAST PREV / NEXT STOP NAVIGATION */}
        <nav
          aria-label="Adjacent destinations"
          className="pt-8 border-t border-white/10 grid sm:grid-cols-2 gap-4"
        >
          {prevDest ? (
            <Link
              to={`/city/${prevDest.id}`}
              className="group p-6 rounded-2xl bg-[#12141c] hover:bg-[#171a24] border border-white/10 hover:border-white/25 transition-all flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-white/8 group-hover:bg-[#e63946] text-white flex items-center justify-center transition-colors shrink-0">
                  <ArrowLeft className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-white/45">
                    Previous Stop · {prevDest.stopNumber}
                  </p>
                  <p className="font-display font-bold text-lg sm:text-xl text-[#f6f3ed]">
                    {prevDest.name}
                  </p>
                  <p className="text-xs text-[#d4a373]">{prevDest.dates}</p>
                </div>
              </div>
              <span className="font-kanji text-2xl text-white/20">{prevDest.kanji}</span>
            </Link>
          ) : (
            <Link
              to="/"
              className="group p-6 rounded-2xl bg-[#12141c] hover:bg-[#171a24] border border-white/10 hover:border-white/25 transition-all flex items-center gap-4"
            >
              <span className="w-10 h-10 rounded-full bg-white/8 group-hover:bg-[#e63946] text-white flex items-center justify-center transition-colors shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-widest text-white/45">
                  Start of Route
                </p>
                <p className="font-display font-bold text-lg text-[#f6f3ed]">
                  Back to All 6 Stops
                </p>
              </div>
            </Link>
          )}

          {nextDest ? (
            <Link
              to={`/city/${nextDest.id}`}
              className="group p-6 rounded-2xl bg-[#12141c] hover:bg-[#171a24] border border-white/10 hover:border-[#e63946]/50 transition-all flex items-center justify-between gap-4 text-right"
            >
              <span className="font-kanji text-2xl text-white/20">{nextDest.kanji}</span>
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#e63946]">
                    Next Stop East · {nextDest.stopNumber}
                  </p>
                  <p className="font-display font-bold text-lg sm:text-xl text-[#f6f3ed]">
                    {nextDest.name}
                  </p>
                  <p className="text-xs text-[#d4a373]">{nextDest.dates}</p>
                </div>
                <span className="w-10 h-10 rounded-full bg-[#e63946] text-white flex items-center justify-center group-hover:translate-x-1 transition-transform shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ) : (
            <Link
              to="/everywhere"
              className="group p-6 rounded-2xl bg-gradient-to-r from-[#171a24] to-[#24161a] border border-[#d4a373]/35 hover:border-[#d4a373]/70 transition-all flex items-center justify-between gap-4 text-right"
            >
              <Compass className="w-8 h-8 text-[#d4a373]/50" />
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#d4a373]">
                    Bonus Guide
                  </p>
                  <p className="font-display font-bold text-lg sm:text-xl text-[#f6f3ed]">
                    Everywhere in Japan
                  </p>
                  <p className="text-xs text-white/60">12 Universal Experiences</p>
                </div>
                <span className="w-10 h-10 rounded-full bg-[#d4a373] text-[#0b0c10] flex items-center justify-center group-hover:translate-x-1 transition-transform shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
};
