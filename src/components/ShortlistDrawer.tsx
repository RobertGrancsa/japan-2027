import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, X, Copy, Check, Trash2, MapPin } from 'lucide-react';
import { useShortlist } from '../context/ShortlistContext';

export const ShortlistDrawer: React.FC = () => {
  const {
    items,
    removeItem,
    clearAll,
    formatForChat,
    drawerOpen,
    setDrawerOpen,
  } = useShortlist();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [drawerOpen, setDrawerOpen]);

  const handleCopy = async () => {
    const text = formatForChat();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  // Group items by locationId
  const grouped = items.reduce<Record<string, { label: string; list: typeof items }>>(
    (acc, item) => {
      if (!acc[item.locationId]) {
        acc[item.locationId] = { label: item.locationName, list: [] };
      }
      acc[item.locationId].list.push(item);
      return acc;
    },
    {}
  );

  return (
    <>
      {/* Floating Pill Button (always handy across pages) */}
      <motion.button
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setDrawerOpen(true)}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#e63946] hover:bg-[#d62f3c] text-white font-display font-bold text-sm shadow-2xl shadow-black/60 border border-white/20 cursor-pointer"
        aria-label={`Open My Picks shortlist (${items.length} saved)`}
      >
        <Heart className={`w-4 h-4 ${items.length > 0 ? 'fill-white' : ''}`} />
        <span>My Picks ({items.length})</span>
      </motion.button>

      {/* Slide-over Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="shortlist-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-[95] bg-black/75 backdrop-blur-md flex justify-end"
          >
            <motion.aside
              key="shortlist-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md h-full bg-[#0e1017] border-l border-white/12 flex flex-col shadow-2xl"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-[#0b0c10]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#e63946] font-semibold">
                    Personal Vote Builder
                  </p>
                  <h2 className="font-display font-extrabold text-xl text-[#f6f3ed]">
                    My Must-Do Shortlist ({items.length})
                  </h2>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close shortlist"
                  className="p-2 rounded-full bg-white/8 hover:bg-white/16 text-white/80 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-6 py-5">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                      <Heart className="w-6 h-6 text-[#e63946]/70" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#f6f3ed]">
                      No picks saved yet
                    </h3>
                    <p className="text-sm text-[#f6f3ed]/60 mt-2 leading-relaxed">
                      Tap the heart icon on any highlight, alternative side quest, or
                      Japan-wide ritual across all 6 stops to build your personal vote list
                      for the group chat.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {Object.entries(grouped).map(([locId, group]) => (
                      <div key={locId}>
                        <div className="flex items-center justify-between mb-2.5">
                          <Link
                            to={locId === 'everywhere' ? '/everywhere' : `/city/${locId}`}
                            onClick={() => setDrawerOpen(false)}
                            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#d4a373] hover:text-white font-semibold"
                          >
                            <MapPin className="w-3.5 h-3.5" />
                            {group.label}
                          </Link>
                          <span className="text-[11px] font-mono text-white/40">
                            {group.list.length}
                          </span>
                        </div>
                        <div className="space-y-2">
                          {group.list.map((pick) => (
                            <div
                              key={pick.id}
                              className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/8"
                            >
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-[#f6f3ed] truncate">
                                  {pick.title}
                                </p>
                                <span
                                  className={`text-[10px] uppercase tracking-wider font-semibold ${
                                    pick.isCore ? 'text-[#e63946]' : 'text-[#d4a373]'
                                  }`}
                                >
                                  {pick.isCore ? 'Core Itinerary' : 'Bonus / Side Quest'}
                                </span>
                              </div>
                              <button
                                onClick={() => removeItem(pick.id)}
                                aria-label={`Remove ${pick.title}`}
                                className="p-1.5 rounded-lg text-white/40 hover:text-[#e63946] hover:bg-white/6 transition-colors shrink-0 cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              {items.length > 0 && (
                <div className="p-5 border-t border-white/10 bg-[#0b0c10] space-y-2.5">
                  <button
                    onClick={handleCopy}
                    className={`w-full py-3 px-4 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      copied
                        ? 'bg-emerald-500 text-black'
                        : 'bg-[#e63946] hover:bg-[#d62f3c] text-white'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copied! Paste into WhatsApp / Sheet
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy My Votes for Group Chat / Sheet
                      </>
                    )}
                  </button>
                  <button
                    onClick={clearAll}
                    className="w-full py-2 px-3 rounded-xl text-xs font-medium text-white/50 hover:text-white/90 hover:bg-white/5 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear Shortlist
                  </button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
