import type { UniversalExperience } from '../types';
import { IMAGES } from './images';

export const EVERYWHERE_EXPERIENCES: UniversalExperience[] = [
  {
    id: 'ev-ryokan',
    number: '01',
    title: 'Traditional Tatami & Futon Stay (Ryokan / Machiya)',
    kanji: '旅館・畳',
    image: IMAGES['ev-ryokan'],
    summary:
      'Fulfilling the group’s non-negotiable “sleep on the floor” dream: woven tatami mats, plush rolled-out futons, sliding shoji screens, yukata robes, and multi-course seasonal kaiseki dining.',
    whatToExpect:
      'Check in mid-afternoon (around 15:00) to soak in the hot spring before dinner is served in-room or in a private dining hall. Staff lay out thick futons while you eat.',
    roughCost: '¥18,000–¥38,000 / person (incl. kaiseki dinner & Japanese breakfast)',
    groupOf8Tip:
      'Book 2–4 adjacent Japanese-style rooms 5–6 months ahead on our weekday Mt. Fuji night (Mon, May 17) — weekday rates drop dramatically compared to weekends, or rent a pair of Kyoto machiya townhouses.',
    bestStops: ['Mt. Fuji Area', 'Kyoto', 'Miyajima'],
    badge: 'Core Itinerary',
  },
  {
    id: 'ev-onsen',
    number: '02',
    title: 'Onsen & Sento (Hot Springs & Public Baths)',
    kanji: '温泉・銭湯',
    image: IMAGES['ev-onsen'],
    summary:
      'Steaming mineral-rich geothermal baths (onsen) and neighborhood bathhouses (sento) — the ultimate cure after 20,000-step temple and city days.',
    whatToExpect:
      'Baths are gender-separated and fully nude (no swimsuits). Scrub thoroughly seated on the low shower stools BEFORE entering the hot water, keep your small modesty towel out of the tub, and tie back long hair.',
    roughCost: '¥500–¥1,500 (public sento / day onsen) • Included at ryokans',
    groupOf8Tip:
      'Tattoo workaround: many traditional public baths still restrict visible ink. Book a ryokan with reservable private baths (kashikiri-buro) or in-room open-air tubs so everyone in the group of 8 can soak stress-free — or use waterproof skin-tone cover stickers for small pieces.',
    bestStops: ['Mt. Fuji Area', 'Osaka (Spa World)', 'Kyoto', 'Tokyo'],
    badge: 'Group-of-8 Tip',
  },
  {
    id: 'ev-karaoke',
    number: '03',
    title: 'Late-Night Private Karaoke Nights',
    kanji: 'カラオケ',
    image: IMAGES['ev-karaoke'],
    summary:
      'Soundproof private party rooms stocked with tambourines, English & Japanese song libraries, touch-screen tablets, and buzzer-delivered drinks and fried snacks.',
    whatToExpect:
      'Chains like Big Echo, KaraokeKan, and Jankara run until 5:00 AM. Pick a 2-hour nomihodai (all-you-can-drink) package with highballs, lemon sours, and soft drinks.',
    roughCost: '¥1,800–¥3,500 / person for 2 hours with all-you-can-drink',
    groupOf8Tip:
      'Zero splitting required! Karaoke boxes actually shine for groups of 8 — ask for a “party room” or large booth so everyone fits comfortably around one table.',
    bestStops: ['Osaka', 'Tokyo (Shinjuku / Shibuya)', 'Fukuoka'],
    badge: 'Group-of-8 Tip',
  },
  {
    id: 'ev-izakaya',
    number: '04',
    title: 'Izakaya Hopping & Yokocho Alleys',
    kanji: '居酒屋・横丁',
    image: IMAGES['ev-izakaya'],
    summary:
      'Lantern-lit drinking alleys, smoky yakitori charcoal grills, ice-cold draft beer, and shared plates of karaage, gyoza, sashimi, and grilled skewers.',
    whatToExpect:
      'Expect a small table charge / appetizer (otoshi, ~¥300–¥500). Order in waves rather than all at once, and say “Sumimasen!” (or tap the table tablet) whenever glasses run low.',
    roughCost: '¥2,500–¥4,500 / person with drinks',
    groupOf8Tip:
      'Tiny yokocho counters (Omoide Yokocho, Golden Gai, Fukuoka yatai) only seat 6–10 people total — split into agile pods of 2–4 for alley crawls, and reserve a private koshitsu room (or horigotatsu sunken table) for all-8 group feasts.',
    bestStops: ['Fukuoka', 'Osaka', 'Kyoto (Pontocho)', 'Tokyo'],
    badge: 'Group-of-8 Tip',
  },
  {
    id: 'ev-konbini',
    number: '05',
    title: 'Konbini & Depachika Food Culture',
    kanji: 'コンビニ・デパ地下',
    image: IMAGES['ev-konbini'],
    summary:
      '7-Eleven, Lawson, and FamilyMart elevate convenience snacks into an art form — paired with dazzling basement department-store food halls (depachika).',
    whatToExpect:
      'Grab crisp-seaweed tuna-mayo onigiri, fluffy egg-salad sandos, Famichiki fried chicken, iced coffee, and seasonal fruit smoothies at 7 AM, or hit depachika basements after 19:00 for discounted wagyu bentos and patisserie desserts.',
    roughCost: '¥400–¥1,200 (konbini run) • ¥1,500–¥3,000 (depachika feast)',
    groupOf8Tip:
      'Make a tradition of a late-night “konbini tasting table” back at the hotel lounge or on the Kamo River steps — each person grabs 2 mystery snacks to share across all 8.',
    bestStops: ['Every Single City'],
    badge: 'Core Itinerary',
  },
  {
    id: 'ev-ramen',
    number: '06',
    title: 'Ramen, Conveyor Sushi, Yakiniku & Vending Hunts',
    kanji: 'ラーメン・寿司・焼肉',
    image: IMAGES['ev-ramen'],
    summary:
      'From rich Hakata tonkotsu broth and touch-screen kaitenzushi trains to DIY tabletop wagyu yakiniku grills and eccentric hot-corn-soup vending machines.',
    whatToExpect:
      'Many ramen shops use a ticket machine (kenbaiki) at the entrance: insert cash or tap IC card, press your bowl + extra ajitama egg, and hand the stub to the chef. Slurping is polite and cools the noodles.',
    roughCost: '¥900–¥1,400 (ramen) • ¥1,500–¥2,500 (conveyor sushi) • ¥4,000+ (yakiniku)',
    groupOf8Tip:
      'At counter-only ramen shops, expect to sit staggered as seats open (split 4 + 4). For tabletop yakiniku (like Gyukaku or local spots), reserve two adjacent 4-top grill tables for the whole crew.',
    bestStops: ['Fukuoka (Tonkotsu)', 'Osaka', 'Tokyo'],
    badge: 'Core Itinerary',
  },
  {
    id: 'ev-arcades',
    number: '07',
    title: 'Arcades, Crane Games, Gachapon & Purikura',
    kanji: 'ゲームセンター',
    image: IMAGES['ev-arcades'],
    summary:
      'Multi-story neon sensory playgrounds (GiGO, Taito Station, Round1) packed with rhythm games, Mario Kart racing rigs, impossible-looking UFO catchers, and walls of ¥300 capsule toys.',
    whatToExpect:
      'Bring ¥100 coins (change machines are everywhere). Arcade staff will gladly reposition a plushie in a crane machine if you ask nicely after a few tries! Purikura photo booths auto-edit everyone’s eyes to anime proportions.',
    roughCost: '¥500–¥2,000 / evening',
    groupOf8Tip:
      'Epic post-dinner group ritual: run a 4v4 Mario Kart Arcade GP tournament, crowd all 8 people into a Purikura booth for a chaotic souvenir sticker sheet, or do a ¥500 gachapon gift swap.',
    bestStops: ['Tokyo (Akihabara / Shinjuku)', 'Osaka (Den-Den Town / Namba)', 'Fukuoka'],
    badge: 'Alternative / Bonus',
  },
  {
    id: 'ev-goshuin',
    number: '08',
    title: 'Goshuincho (Temple & Shrine Stamp Book)',
    kanji: '御朱印帳',
    image: IMAGES['ev-goshuin'],
    summary:
      'Buy a fabric-bound accordion book at your very first shrine in Fukuoka and collect hand-brushed black ink calligraphy and vermilion seals all the way to Tokyo.',
    whatToExpect:
      'Visit the temple or shrine office (juyosho) AFTER praying. Hand over your open book politely with ¥300–¥500 in coins. Never use a goshuincho for train-station rubber stamps (keep a separate notebook for eki stamps!).',
    roughCost: '¥1,500–¥2,500 (book) + ¥300–¥500 per calligraphy seal',
    groupOf8Tip:
      'Start on Day 1 at Kushida Shrine or Dazaifu Tenmangu in Fukuoka. By Tokyo, every traveler goes home with a one-of-a-kind, date-stamped visual diary of the exact route.',
    bestStops: ['Fukuoka', 'Miyajima', 'Kyoto & Nara', 'Tokyo'],
    badge: 'Alternative / Bonus',
  },
  {
    id: 'ev-workshops',
    number: '09',
    title: 'Hands-On Cultural Workshops',
    kanji: '文化体験',
    image: IMAGES['ev-workshops'],
    summary:
      'Step off the sightseeing trail for 90 minutes to whisk ceremonial matcha, forge or engrave a kitchen knife, roll sushi, try indigo dyeing, or taste artisanal sake flights.',
    whatToExpect:
      'English-friendly studio hosts walk you through centuries-old techniques in intimate small groups — and you usually eat, drink, or pack home what you make.',
    roughCost: '¥4,000–¥12,000 / person depending on craft',
    groupOf8Tip:
      'With 8 travelers, you often qualify to book a PRIVATE session for the exact same per-person price! Lock in slots 4–8 weeks before May.',
    bestStops: ['Kyoto', 'Osaka', 'Tokyo', 'Hakone (Yosegi Marquetry)'],
    badge: 'Alternative / Bonus',
  },
  {
    id: 'ev-baseball',
    number: '10',
    title: 'Japanese Pro Baseball (NPB in May)',
    kanji: 'プロ野球',
    image: IMAGES['ev-baseball'],
    summary:
      'Forget quiet innings: NPB games feel like a European football ultra section crossed with a street-food festival, complete with brass bands, synchronized player chants, and beer-keg vendors running the stairs.',
    whatToExpect:
      'May is right in the heart of the regular season! Games last ~3 hours; grab bento boxes and draft beer poured straight from backpack kegs right at your seat.',
    roughCost: '¥2,500–¥6,000 / ticket',
    groupOf8Tip:
      'Our route hits FOUR iconic NPB homes: SoftBank Hawks (Fukuoka), Hiroshima Carp (arguably Japan’s loudest stadium), Hanshin Tigers/Orix Buffaloes (Osaka), and Giants/Swallows (Tokyo). Pick one evening when the schedule aligns and buy 8 outfield cheering-section seats together.',
    bestStops: ['Hiroshima (Mazda Stadium)', 'Fukuoka', 'Osaka', 'Tokyo'],
    badge: 'May 2027 Event',
  },
  {
    id: 'ev-shopping',
    number: '11',
    title: 'Tax-Free Shopping, Don Quijote & Thrift Hunting',
    kanji: '免税・ドンキ',
    image: IMAGES['ev-shopping'],
    summary:
      'Sensory-overload midnight runs through Don Quijote (KitKats, skincare, quirky gadgets), Uniqlo/GU basics, Japanese denim, vintage Tokyo thrift racks, and chef knives.',
    whatToExpect:
      'Spend ¥5,000+ at participating stores for 10% tax-free shopping — you MUST carry your physical passport (photos don’t count). Consumables get sealed in tamper-evident bags until you leave Japan.',
    roughCost: 'Varies wildly (budget an extra duffel bag!)',
    groupOf8Tip:
      'Hold off on bulky hauls until our final 5 nights in Tokyo (or ship a full box/suitcase forward) so you aren’t hauling 10 bags of matcha KitKats across Shinkansen platforms.',
    bestStops: ['Tokyo (Shibuya / Ginza / Shimokitazawa)', 'Osaka', 'Fukuoka (Tenjin)'],
    badge: 'Group-of-8 Tip',
  },
  {
    id: 'ev-shinkansen',
    number: '12',
    title: 'Shinkansen Bento (Ekiben) & Luggage Forwarding',
    kanji: '駅弁・宅急便',
    image: IMAGES['ev-shinkansen'],
    summary:
      'Turn every bullet-train transfer into a highlight: regional station bento boxes, cold Kirin beers, 300 km/h countryside views, and hands-free hotel-to-hotel luggage delivery.',
    whatToExpect:
      'Arrive at major stations 20 minutes early to raid the ekiben hall (some bentos even have a pull-string self-heating beef tray!). Sit on the right-hand side (seats D/E) traveling east toward Tokyo for Mt. Fuji glimpses.',
    roughCost: '¥1,100–¥1,800 (ekiben) • ¥2,000–¥2,500 (takkyubin bag)',
    groupOf8Tip:
      'Use Yamato Transport (“Black Cat”) via hotel front desks to forward large bags from Kyoto → Tokyo on May 17 morning. Everyone boards the train to Mt. Fuji with just an overnight backpack — zero oversized-luggage stress for 8.',
    bestStops: ['Hakata → Hiroshima', 'Hiroshima → Osaka', 'Kyoto → Mt. Fuji → Tokyo'],
    badge: 'Core Itinerary',
  },
];
