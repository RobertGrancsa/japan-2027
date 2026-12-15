export type ActivityCategory =
  | 'Landmarks & Culture'
  | 'Food & Nightlife'
  | 'Day Trips & Nature'
  | 'Side Quests & Alternatives';

export type FilterTab = 'All' | 'Core Picks' | ActivityCategory;

export type BadgeType =
  | 'Core Itinerary'
  | 'Alternative / Bonus'
  | 'May 2027 Event'
  | 'Group-of-8 Tip';

export type FujiArea = 'both' | 'hakone' | 'kawaguchiko';

export interface Activity {
  id: string;
  title: string;
  japaneseName?: string;
  cityId: string;
  isCore: boolean;
  category: ActivityCategory;
  badges: BadgeType[];
  image: string;
  imageCaption?: string;
  summary: string;
  expect: string;
  practicalNote?: string;
  cost?: string;
  duration?: string;
  fujiArea?: FujiArea;
}

export interface RealityBar {
  walking: string;
  crowds: string;
  weather: string;
  groupTips: string[];
}

export interface MayAnchor {
  title: string;
  dates: string;
  note: string;
}

export interface Destination {
  id: string;
  stopNumber: string;
  name: string;
  shortName: string;
  kanji: string;
  dates: string;
  nights: string;
  vibeTag: string;
  accentColor: string;
  heroImage: string;
  heroCaption: string;
  transitIn: string;
  tagline: string;
  may2027Anchor?: MayAnchor;
  realityBar: RealityBar;
  activities: Activity[];
}

export interface UniversalExperience {
  id: string;
  number: string;
  title: string;
  kanji: string;
  image: string;
  summary: string;
  whatToExpect: string;
  roughCost: string;
  groupOf8Tip: string;
  bestStops: string[];
  badge: BadgeType;
}

export interface ShortlistItem {
  id: string;
  title: string;
  locationName: string;
  locationId: string;
  isCore?: boolean;
}
