import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, MapPin } from 'lucide-react';
import { useShortlist } from '../context/ShortlistContext';

export interface LightboxData {
  id?: string;
  src: string;
  title: string;
  subtitle?: string;
  caption?: string;
  locationName?: string;
  locationId?: string;
  isCore?: boolean;
}

interface PhotoLightboxProps {
  photo: LightboxData | null;
  onClose: () => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({ photo, onClose }) => {
  const { isSaved, toggleItem } = useShortlist();

  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [photo, onClose]);

  const saved = photo?.id ? isSaved(photo.id) : false;

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            key="lightbox-panel"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90vh] flex flex-col bg-[#11131a] border border-white/12 rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#0b0c10]/80">
              <div className="flex items-center gap-2.5 min-w-0">
                {photo.locationName && (
                  <span className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-[#e63946] font-semibold shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                    {photo.locationName}
                  </span>
                )}
                <span className="text-white/30">•</span>
                <h3 className="font-display font-bold text-sm sm:text-base text-[#f6f3ed] truncate">
                  {photo.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {photo.id && photo.locationId && photo.locationName && (
                  <button
                    onClick={() =>
                      toggleItem({
                        id: photo.id!,
                        title: photo.title,
                        locationId: photo.locationId!,
                        locationName: photo.locationName!,
                        isCore: photo.isCore,
                      })
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      saved
                        ? 'bg-[#e63946] text-white'
                        : 'bg-white/8 text-white/80 hover:bg-white/15'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-white' : ''}`} />
                    {saved ? 'In My Picks' : 'Save Pick'}
                  </button>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close lightbox"
                  className="p-2 rounded-full bg-white/8 hover:bg-white/18 text-white/80 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Image Container */}
            <div className="relative flex-1 min-h-0 bg-black flex items-center justify-center overflow-hidden">
              <img
                src={photo.src}
                alt={photo.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[68vh] w-auto h-auto object-contain"
              />
            </div>

            {/* Caption Footer */}
            {(photo.caption || photo.subtitle) && (
              <div className="px-6 py-4 bg-[#0d0f15] border-t border-white/10">
                {photo.subtitle && (
                  <p className="text-xs uppercase tracking-widest text-[#d4a373] mb-1">
                    {photo.subtitle}
                  </p>
                )}
                {photo.caption && (
                  <p className="text-sm text-[#f6f3ed]/85 leading-relaxed">
                    {photo.caption}
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
