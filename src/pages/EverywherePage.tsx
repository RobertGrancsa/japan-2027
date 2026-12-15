import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Heart,
  Users,
  Coins,
  Maximize2,
  MapPin,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { EVERYWHERE_EXPERIENCES } from '../data/everywhere';
import { IMAGES } from '../data/images';
import { useShortlist } from '../context/ShortlistContext';
import { SmartImage } from '../components/SmartImage';
import type { LightboxData } from '../components/PhotoLightbox';
import type { BadgeType } from '../types';

interface EverywherePageProps {
  onInspectPhoto: (data: LightboxData) => void;
}

const SPRING = { type: 'spring' as const, stiffness: 260, damping: 30, mass: 0.9 };

type EvFilter = 'All' | BadgeType;

const FILTERS: EvFilter[] = [
  'All',
  'Core Itinerary',
  'Group-of-8 Tip',
  'May 2027 Event',
  'Alternative / Bonus',
];

export const EverywherePage: React.FC<EverywherePageProps> = ({ onInspectPhoto }) => {
  const { isSaved, toggleItem } = useShortlist();
  const [filter, setFilter] = useState<EvFilter>('All');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const filtered =
    filter === 'All'
      ? EVERYWHERE_EXPERIENCES
      : EVERYWHERE_EXPERIENCES.filter((e) => e.badge === filter);

  return (
    <div className="min-h-screen bg-[#0b0c10] text-[#f6f3ed] pb-24">
      {/* FULL-SCREEN HERO */}
      <section className="relative h-[74vh] min-h-[480px] max-h-[780px] w-full overflow-hidden flex items-end">
        <motion.div
          layoutId="everywhere-bg"
          transition={SPRING}
          className="absolute inset-0 w-full h-full"
        >
          <SmartImage
            src={IMAGES['hero-everywhere']}
            alt="Shinkansen passing Mount Fuji"
            kanjiFallback="日本全国"
            loading="eager"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-[#0b0c10]/55 to-black/55" />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 right-6 sm:right-12 font-kanji text-6xl sm:text-8xl font-bold text-white/10 select-none"
          style={{ writingMode: 'vertical-rl' }}
        >
          日本全国
        </div>

        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-8 pb-12 sm:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl space-y-4"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#d4a373] text-[#0b0c10] text-xs font-bold uppercase tracking-widest">
              <Compass className="w-3.5 h-3.5" />
              Universal Japan Rituals · 12 Classic Experiences
            </span>

            <div className="flex items-baseline gap-4 flex-wrap">
              <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#f6f3ed] leading-[0.98]">
                Everywhere in Japan
              </h1>
              <span className="font-kanji text-2xl sm:text-3xl text-white/45">
                日本全国
              </span>
            </div>

            <p className="text-base sm:text-lg text-[#f6f3ed]/85 leading-relaxed max-w-2xl">
              You don’t need a specific city pin for Japan’s best memories. From sleeping on
              tatami mats and steaming onsen soaks to private karaoke rooms, midnight konbini
              raids, and collecting calligraphy temple stamps — weave these 12 universal rituals
              into any stop from Fukuoka to Tokyo.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTENT */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-10 mt-4">
        {/* Editorial Warm Paper Cheat Sheet */}
        <section className="rounded-3xl bg-[#f6f3ed] text-[#0b0c10] p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#e63946]">
                The Group of 8 Cheat Sheet
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl mt-0.5">
                Four Golden Habits That Make the Entire Trip Effortless
              </h2>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#0b0c10] text-[#f6f3ed]">
              May 6–23, 2027
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-[#0b0c10]/[0.05]">
              <p className="font-display font-bold text-sm text-[#e63946]">
                01 · Pod vs. Private Room
              </p>
              <p className="text-xs text-[#0b0c10]/80 mt-1.5 leading-relaxed">
                Split into 2–4 person pods for tiny ramen/yatai/Golden Gai counters; book private
                koshitsu rooms when all 8 feast together.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#0b0c10]/[0.05]">
              <p className="font-display font-bold text-sm text-[#3d5a80]">
                02 · Forward Big Bags
              </p>
              <p className="text-xs text-[#0b0c10]/80 mt-1.5 leading-relaxed">
                Ship big suitcases hotel-to-hotel via takkyubin (especially Kyoto → Tokyo) so
                everyone hits Mt. Fuji with just a daypack.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#0b0c10]/[0.05]">
              <p className="font-display font-bold text-sm text-[#0b0c10]">
                03 · Onsen &amp; Tattoos
              </p>
              <p className="text-xs text-[#0b0c10]/80 mt-1.5 leading-relaxed">
                Wash seated BEFORE entering hot tubs, go fully nude, and book private kashikiri
                ryokan baths so tattooed travelers soak carefree.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#0b0c10]/[0.05]">
              <p className="font-display font-bold text-sm text-[#0b0c10]">
                04 · Carry Passport &amp; Coins
              </p>
              <p className="text-xs text-[#0b0c10]/80 mt-1.5 leading-relaxed">
                Physical passport required for 10% tax-free shopping; keep ¥100–¥500 coins handy
                for shrines, goshuin stamps, lockers &amp; arcades.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  active
                    ? 'text-white'
                    : 'text-[#f6f3ed]/65 hover:text-white bg-white/[0.04] hover:bg-white/[0.08]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="everywhere-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#e63946]"
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            );
          })}
        </div>

        {/* 12 Universal Experiences Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((exp) => {
              const saved = isSaved(exp.id);
              return (
                <motion.article
                  key={exp.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32 }}
                  className="group rounded-2xl overflow-hidden bg-[#12141c] border border-white/10 hover:border-white/25 transition-colors flex flex-col shadow-xl"
                >
                  {/* Image */}
                  <div
                    onClick={() =>
                      onInspectPhoto({
                        id: exp.id,
                        src: exp.image,
                        title: exp.title,
                        subtitle: `${exp.kanji} • Everywhere in Japan`,
                        caption: exp.summary,
                        locationName: 'Everywhere in Japan',
                        locationId: 'everywhere',
                        isCore: exp.badge === 'Core Itinerary',
                      })
                    }
                    className="relative aspect-[16/9] w-full overflow-hidden cursor-zoom-in"
                  >
                    <SmartImage
                      src={exp.image}
                      alt={exp.title}
                      kanjiFallback={exp.kanji}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#12141c] via-black/20 to-black/45" />

                    {/* Top-Left Number & Badge */}
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md font-mono text-xs font-bold text-[#d4a373] border border-white/15">
                        {exp.number}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#e63946] text-white">
                        {exp.badge === 'May 2027 Event' && <Sparkles className="w-2.5 h-2.5" />}
                        {exp.badge}
                      </span>
                    </div>

                    {/* Heart Button */}
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleItem({
                          id: exp.id,
                          title: exp.title,
                          locationId: 'everywhere',
                          locationName: 'Everywhere in Japan',
                          isCore: exp.badge === 'Core Itinerary',
                        });
                      }}
                      aria-label={saved ? `Remove ${exp.title}` : `Save ${exp.title}`}
                      className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                        saved
                          ? 'bg-[#e63946] border-[#e63946] text-white shadow-lg'
                          : 'bg-black/55 border-white/20 text-white/85 hover:bg-black/80 backdrop-blur-md'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${saved ? 'fill-white' : ''}`} />
                    </motion.button>

                    {/* Kanji & Expand */}
                    <span className="absolute bottom-3 left-4 font-kanji text-xl text-white/55">
                      {exp.kanji}
                    </span>
                    <span className="absolute bottom-3 right-3.5 p-1.5 rounded-lg bg-black/55 backdrop-blur-md text-white/75 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex-1 flex flex-col p-6 space-y-4">
                    <div>
                      <h3 className="font-display font-extrabold text-xl text-[#f6f3ed]">
                        {exp.title}
                      </h3>
                      <p className="text-sm text-[#f6f3ed]/80 mt-2 leading-relaxed">
                        {exp.summary}
                      </p>
                    </div>

                    <div className="text-xs text-[#f6f3ed]/70 leading-relaxed pt-2 border-t border-white/8">
                      <span className="font-semibold text-[#f6f3ed]">What to expect: </span>
                      {exp.whatToExpect}
                    </div>

                    {/* Group of 8 Tip */}
                    <div className="p-3.5 rounded-xl bg-[#3d5a80]/18 border border-[#3d5a80]/35 flex items-start gap-2.5">
                      <Users className="w-4 h-4 text-[#d4a373] shrink-0 mt-0.5" />
                      <div className="text-xs text-[#f6f3ed]/88 leading-relaxed">
                        <span className="font-bold text-[#d4a373] uppercase tracking-wider text-[10px] block mb-0.5">
                          Group-of-8 Tip
                        </span>
                        {exp.groupOf8Tip}
                      </div>
                    </div>

                    {/* Footer: Cost + Best Stops */}
                    <div className="mt-auto pt-3 border-t border-white/8 space-y-2.5">
                      <div className="flex items-center gap-1.5 text-xs text-white/65">
                        <Coins className="w-3.5 h-3.5 text-[#d4a373] shrink-0" />
                        <span>{exp.roughCost}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-white/45 font-semibold mr-1">
                          <MapPin className="w-3 h-3 text-[#e63946]" />
                          Best Stops:
                        </span>
                        {exp.bestStops.map((stop) => (
                          <span
                            key={stop}
                            className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.06] border border-white/10 text-[#f6f3ed]/85"
                          >
                            {stop}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Back to Showcase CTA */}
        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/8 hover:bg-white/15 text-sm font-display font-bold text-[#f6f3ed] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to All 6 Destinations
          </Link>
          <Link
            to="/city/fukuoka"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#e63946] hover:bg-[#d62f3c] text-sm font-display font-bold text-white transition-colors"
          >
            Start Route at Stop 01: Fukuoka →
          </Link>
        </div>
      </div>
    </div>
  );
};
