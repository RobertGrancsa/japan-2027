import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Train, Plane, Luggage, Users, ArrowRight, Sparkles } from 'lucide-react';
import { ROUTE_LEGS, TRIP_META, GROUP_LOGISTICS } from '../data/tripOverview';

interface RouteDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const RouteDrawer: React.FC<RouteDrawerProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="route-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-black/78 backdrop-blur-md flex justify-end"
        >
          <motion.aside
            key="route-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl h-full bg-[#0e1017] border-l border-white/10 flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-[#0b0c10]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#e63946] font-semibold">
                  {TRIP_META.dates} • {TRIP_META.nightsTogether}
                </p>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#f6f3ed] mt-0.5">
                  Trip Timeline & Route Overview
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close route overview"
                className="p-2 rounded-full bg-white/8 hover:bg-white/16 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
              {/* Arrival & Return Strip */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#d4a373] font-semibold mb-1.5">
                    <Plane className="w-3.5 h-3.5" />
                    Arrival Window (West)
                  </div>
                  <p className="text-xs sm:text-sm text-[#f6f3ed]/80 leading-relaxed">
                    {TRIP_META.arrivalNote}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#e63946] font-semibold mb-1.5">
                    <Plane className="w-3.5 h-3.5 rotate-45" />
                    Return Departure (East)
                  </div>
                  <p className="text-xs sm:text-sm text-[#f6f3ed]/80 leading-relaxed">
                    {TRIP_META.returnNote}
                  </p>
                </div>
              </div>

              {/* West-to-East Timeline */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-bold text-sm uppercase tracking-[0.18em] text-[#f6f3ed]/70">
                    West → East Shinkansen Spine
                  </h3>
                  <span className="text-xs text-[#f6f3ed]/50">Zero backtracking</span>
                </div>

                <div className="relative pl-6 border-l border-white/15 space-y-5">
                  {ROUTE_LEGS.map((leg) => (
                    <div key={leg.cityId} className="relative">
                      <span className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#e63946] ring-4 ring-[#0e1017]" />
                      <Link
                        to={`/city/${leg.cityId}`}
                        onClick={onClose}
                        className="block p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/8 hover:border-[#e63946]/45 transition-all group"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs text-[#e63946] font-bold">
                                {leg.stopNumber}
                              </span>
                              <span className="font-display font-bold text-base sm:text-lg text-[#f6f3ed] group-hover:text-white">
                                {leg.city}
                              </span>
                              <span className="font-kanji text-xs text-white/35">
                                {leg.kanji}
                              </span>
                            </div>
                            <p className="text-xs text-[#f6f3ed]/65 mt-1">{leg.highlight}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold bg-white/10 text-[#f6f3ed]">
                              {leg.nights}
                            </span>
                            <p className="text-[11px] text-white/50 mt-1">{leg.dates}</p>
                          </div>
                        </div>

                        {leg.transitToNext && (
                          <div className="mt-3 pt-2.5 border-t border-white/8 flex items-center gap-2 text-[11px] text-[#d4a373]">
                            <Train className="w-3.5 h-3.5 shrink-0" />
                            <span>{leg.transitToNext}</span>
                          </div>
                        )}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Group-of-8 Logistics */}
              <div>
                <h3 className="font-display font-bold text-sm uppercase tracking-[0.18em] text-[#f6f3ed]/70 mb-3.5">
                  Group-of-8 Playbook
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {GROUP_LOGISTICS.map((item, idx) => {
                    const Icon = [Train, Luggage, Users, Sparkles][idx] || Sparkles;
                    return (
                      <div
                        key={item.label}
                        className="p-4 rounded-xl bg-[#151822] border border-white/8"
                      >
                        <div className="flex items-center gap-2 text-xs font-bold text-[#f6f3ed] mb-1.5">
                          <Icon className="w-4 h-4 text-[#e63946]" />
                          {item.label}
                        </div>
                        <p className="text-xs text-[#f6f3ed]/70 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Link to Everywhere in Japan */}
              <Link
                to="/everywhere"
                onClick={onClose}
                className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-[#e63946]/20 via-[#3d5a80]/20 to-transparent border border-[#e63946]/30 hover:border-[#e63946]/60 transition-colors"
              >
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#d4a373] font-semibold">
                    Universal Rituals
                  </p>
                  <p className="font-display font-bold text-base text-[#f6f3ed]">
                    Explore “Everywhere in Japan” (12 Classic Experiences)
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-[#e63946] shrink-0" />
              </Link>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
