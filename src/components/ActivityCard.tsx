import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Maximize2, Clock, Coins, Info, Sparkles, Users } from 'lucide-react';
import type { Activity, BadgeType } from '../types';
import { useShortlist } from '../context/ShortlistContext';
import { SmartImage } from './SmartImage';
import type { LightboxData } from './PhotoLightbox';

interface ActivityCardProps {
  activity: Activity;
  locationName: string;
  onInspectPhoto: (data: LightboxData) => void;
}

const badgeStyles: Record<BadgeType, string> = {
  'Core Itinerary': 'bg-[#e63946] text-white border-[#e63946]',
  'May 2027 Event': 'bg-[#d4a373] text-[#0b0c10] border-[#d4a373]',
  'Group-of-8 Tip': 'bg-[#3d5a80] text-[#f6f3ed] border-[#5779a6]',
  'Alternative / Bonus': 'bg-black/60 text-[#f6f3ed]/90 border-white/20 backdrop-blur-md',
};

export const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  locationName,
  onInspectPhoto,
}) => {
  const { isSaved, toggleItem } = useShortlist();
  const saved = isSaved(activity.id);

  const handleToggleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleItem({
      id: activity.id,
      title: activity.title,
      locationId: activity.cityId,
      locationName,
      isCore: activity.isCore,
    });
  };

  const openLightbox = () => {
    onInspectPhoto({
      id: activity.id,
      src: activity.image,
      title: activity.title,
      subtitle: activity.japaneseName
        ? `${activity.japaneseName} • ${activity.category}`
        : activity.category,
      caption: activity.summary,
      locationName,
      locationId: activity.cityId,
      isCore: activity.isCore,
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.32, ease: 'easeOut' }}
      className="group flex flex-col rounded-2xl overflow-hidden bg-[#12141c] border border-white/10 hover:border-white/25 transition-colors shadow-xl"
    >
      {/* Photo Header */}
      <div
        onClick={openLightbox}
        className="relative aspect-[16/10] w-full overflow-hidden cursor-zoom-in"
      >
        <SmartImage
          src={activity.image}
          alt={activity.title}
          kanjiFallback={activity.japaneseName?.slice(0, 2) || '日本'}
          className="w-full h-full"
          imgClassName="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12141c] via-transparent to-black/45 opacity-90" />

        {/* Badges Top-Left */}
        <div className="absolute top-3 left-3 right-14 flex flex-wrap gap-1.5">
          {activity.badges.map((badge) => (
            <span
              key={badge}
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${badgeStyles[badge]}`}
            >
              {badge === 'May 2027 Event' && <Sparkles className="w-2.5 h-2.5" />}
              {badge === 'Group-of-8 Tip' && <Users className="w-2.5 h-2.5" />}
              {badge}
            </span>
          ))}
          {activity.fujiArea && activity.fujiArea !== 'both' && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 text-[#0b0c10]">
              {activity.fujiArea === 'hakone' ? 'Hakone' : 'Kawaguchiko'}
            </span>
          )}
        </div>

        {/* Save / Heart Button Top-Right */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={handleToggleSave}
          aria-label={saved ? `Remove ${activity.title} from shortlist` : `Save ${activity.title} to shortlist`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
            saved
              ? 'bg-[#e63946] border-[#e63946] text-white shadow-lg shadow-[#e63946]/40'
              : 'bg-black/55 border-white/20 text-white/85 hover:bg-black/80 hover:text-white backdrop-blur-md'
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-white' : ''}`} />
        </motion.button>

        {/* Expand Photo Cue Bottom-Right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            openLightbox();
          }}
          aria-label={`Inspect photo of ${activity.title}`}
          className="absolute bottom-3 right-3 p-1.5 rounded-lg bg-black/55 backdrop-blur-md text-white/75 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>

        {/* Category Label Bottom-Left */}
        <span className="absolute bottom-2.5 left-3.5 text-[10px] uppercase tracking-[0.18em] text-[#d4a373] font-semibold">
          {activity.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex-1 flex flex-col p-5 space-y-3">
        <div>
          <h3 className="font-display font-bold text-lg leading-snug text-[#f6f3ed] group-hover:text-white">
            {activity.title}
          </h3>
          {activity.japaneseName && (
            <p className="font-kanji text-xs text-white/40 mt-0.5">
              {activity.japaneseName}
            </p>
          )}
        </div>

        <p className="text-sm text-[#f6f3ed]/80 leading-relaxed">{activity.summary}</p>

        <div className="pt-1 text-xs text-[#f6f3ed]/65 leading-relaxed border-t border-white/8">
          <span className="font-semibold text-[#f6f3ed]/90">What to expect: </span>
          {activity.expect}
        </div>

        {activity.practicalNote && (
          <div className="p-3 rounded-xl bg-[#e63946]/10 border border-[#e63946]/25 flex items-start gap-2">
            <Info className="w-3.5 h-3.5 text-[#e63946] shrink-0 mt-0.5" />
            <p className="text-xs text-[#f6f3ed]/90 leading-relaxed">
              {activity.practicalNote}
            </p>
          </div>
        )}

        {/* Footer Metadata */}
        {(activity.cost || activity.duration) && (
          <div className="mt-auto pt-3 border-t border-white/8 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/55">
            {activity.duration && (
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#d4a373]" />
                {activity.duration}
              </span>
            )}
            {activity.cost && (
              <span className="inline-flex items-center gap-1">
                <Coins className="w-3 h-3 text-[#d4a373]" />
                {activity.cost}
              </span>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
};
