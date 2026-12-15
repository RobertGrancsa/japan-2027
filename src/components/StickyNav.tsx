import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Heart, Route } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { useShortlist } from '../context/ShortlistContext';

interface StickyNavProps {
  onOpenRouteOverview: () => void;
}

const SPRING = { type: 'spring' as const, stiffness: 280, damping: 30, mass: 0.85 };

export const StickyNav: React.FC<StickyNavProps> = ({ onOpenRouteOverview }) => {
  const location = useLocation();
  const { items, setDrawerOpen } = useShortlist();
  const isEverywhere = location.pathname === '/everywhere';

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -24, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 right-0 z-50 glass-nav"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Home Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
          aria-label="Return to Japan 2027 Home Showcase"
        >
          <motion.div
            layoutId="brand-mark"
            transition={SPRING}
            className="flex items-center gap-2"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#e63946] group-hover:scale-125 transition-transform" />
            <span className="font-display font-extrabold tracking-tight text-sm sm:text-base text-[#f6f3ed]">
              JAPAN <span className="text-[#e63946]">27</span>
            </span>
          </motion.div>
        </Link>

        {/* Scrollable 6 Cities Strip */}
        <nav
          aria-label="Destinations"
          className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar py-1 flex-1 justify-start lg:justify-center"
        >
          {DESTINATIONS.map((dest) => {
            const active = location.pathname === `/city/${dest.id}`;
            return (
              <Link
                key={dest.id}
                to={`/city/${dest.id}`}
                className={`relative px-2.5 sm:px-3.5 py-2 rounded-lg shrink-0 flex items-center gap-1.5 transition-colors ${
                  active
                    ? 'text-[#f6f3ed]'
                    : 'text-[#f6f3ed]/60 hover:text-[#f6f3ed]/95 hover:bg-white/5'
                }`}
              >
                <motion.span
                  layoutId={`dest-num-${dest.id}`}
                  transition={SPRING}
                  className={`text-[10px] font-mono tracking-wider ${
                    active ? 'text-[#e63946] font-bold' : 'text-white/35'
                  }`}
                >
                  {dest.stopNumber}
                </motion.span>
                <motion.span
                  layoutId={`dest-title-${dest.id}`}
                  transition={SPRING}
                  className="font-display font-bold text-xs sm:text-sm tracking-tight whitespace-nowrap"
                >
                  {dest.shortName}
                </motion.span>
                {active && (
                  <motion.span
                    layoutId="active-nav-underline"
                    transition={SPRING}
                    className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] bg-[#e63946] rounded-full"
                  />
                )}
              </Link>
            );
          })}

          {/* Separator */}
          <span className="w-px h-4 bg-white/12 mx-1 shrink-0" />

          {/* Japan-Wide Link */}
          <Link
            to="/everywhere"
            className={`relative px-2.5 sm:px-3.5 py-2 rounded-lg shrink-0 flex items-center gap-1.5 transition-colors ${
              isEverywhere
                ? 'text-[#f6f3ed]'
                : 'text-[#d4a373]/85 hover:text-[#f6f3ed] hover:bg-white/5'
            }`}
          >
            <motion.span
              layoutId="everywhere-link"
              transition={SPRING}
              className="inline-flex items-center gap-1.5 font-display font-bold text-xs sm:text-sm whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 text-[#d4a373]" />
              <span>Japan-Wide</span>
            </motion.span>
            {isEverywhere && (
              <motion.span
                layoutId="active-nav-underline"
                transition={SPRING}
                className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] bg-[#d4a373] rounded-full"
              />
            )}
          </Link>
        </nav>

        {/* Right Controls: Route Overview + My Picks */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenRouteOverview}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#f6f3ed]/80 bg-white/6 hover:bg-white/14 border border-white/10 transition-colors cursor-pointer"
            title="Trip Timeline & Route Overview"
          >
            <Route className="w-3.5 h-3.5 text-[#e63946]" />
            <span>Route</span>
          </button>

          <button
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#e63946] hover:bg-[#d62f3c] text-white transition-all shadow-lg shadow-[#e63946]/25 cursor-pointer"
          >
            <Heart className={`w-3.5 h-3.5 ${items.length > 0 ? 'fill-white' : ''}`} />
            <span className="hidden xs:inline">Picks</span>
            <span className="px-1.5 py-0.2 bg-black/25 rounded-full text-[11px] font-mono">
              {items.length}
            </span>
          </button>
        </div>
      </div>
    </motion.header>
  );
};
