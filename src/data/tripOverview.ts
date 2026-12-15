export interface RouteLeg {
  stopNumber: string;
  cityId: string;
  city: string;
  kanji: string;
  dates: string;
  nights: string;
  transitToNext?: string;
  highlight: string;
}

export const TRIP_META = {
  title: 'JAPAN 2027',
  subtitle: 'West-to-East Field Guide for 8 Travelers',
  dates: 'Thu, May 6 – Sun, May 23, 2027',
  nightsTogether: '17 Nights Together',
  groupSize: 'The Group (8 Travelers)',
  arrivalNote:
    'Bucharest group departs Mon, May 3 and lands Wed, May 5 (final day of Golden Week — 1 extra recovery night in Fukuoka). Zurich group departs Wed, May 5 and lands Thu, May 6 (first post-Golden Week day).',
  returnNote:
    'Both groups fly home from Tokyo Narita (NRT) on Sun, May 23, 2027 (early morning airport departure for the Zurich group, making Sat, May 22 the final full sightseeing day).',
};

export const ROUTE_LEGS: RouteLeg[] = [
  {
    stopNumber: '01',
    cityId: 'fukuoka',
    city: 'Fukuoka',
    kanji: '福岡',
    dates: 'May 6–8',
    nights: '2N',
    transitToNext: 'Sanyo Shinkansen ~1h 05m (Hakata → Hiroshima)',
    highlight: 'Yatai river stalls, Nanzo-in Buddha & Kyushu ease-in',
  },
  {
    stopNumber: '02',
    cityId: 'hiroshima',
    city: 'Hiroshima & Miyajima',
    kanji: '広島・宮島',
    dates: 'May 8–10',
    nights: '2N',
    transitToNext: 'Shinkansen ~1h 00m to Himeji stopover → ~30m to Shin-Osaka',
    highlight: 'Peace Memorial, floating torii tide shift & okonomiyaki',
  },
  {
    stopNumber: '03',
    cityId: 'osaka',
    city: 'Osaka + Himeji',
    kanji: '大阪・姫路',
    dates: 'May 10–13',
    nights: '3N',
    transitToNext: 'JR Special Rapid ~30m (Osaka → Kyoto)',
    highlight: 'Himeji Castle en route, Dotonbori neon & street food',
  },
  {
    stopNumber: '04',
    cityId: 'kyoto',
    city: 'Kyoto + Nara',
    kanji: '京都・奈良',
    dates: 'May 13–17',
    nights: '4N',
    transitToNext: 'Shinkansen ~2h 00m (Kyoto → Odawara/Mishima) • Forward suitcases to Tokyo',
    highlight: 'Aoi Matsuri (May 15), shrines, Nara deer & wooden lanes',
  },
  {
    stopNumber: '05',
    cityId: 'fuji',
    city: 'Mt. Fuji Area',
    kanji: '富士山エリア',
    dates: 'May 17–18',
    nights: '1N',
    transitToNext: 'Romancecar / Express Bus / Shinkansen ~1h 30m–2h 00m to Tokyo',
    highlight: 'Weekday tatami ryokan, hot springs & kaiseki breather',
  },
  {
    stopNumber: '06',
    cityId: 'tokyo',
    city: 'Tokyo',
    kanji: '東京',
    dates: 'May 18–23',
    nights: '5N',
    highlight: 'May Grand Sumo, neon districts & endless side quests',
  },
];

export const GROUP_LOGISTICS = [
  {
    label: 'Shinkansen West-to-East',
    detail:
      'Linear west-to-east routing with zero backtracking. Point-to-point tickets via SmartEX beat the national JR Pass in value and let us reserve oversized luggage seats when needed.',
  },
  {
    label: 'Takkyubin Luggage Forwarding',
    detail:
      'Ship big suitcases hotel-to-hotel (especially Kyoto → Tokyo on May 17) for ~¥2,000–¥2,500 per bag so all 8 travelers breeze into the Mt. Fuji ryokan with just a daypack.',
  },
  {
    label: 'Group-of-8 Dining Playbook',
    detail:
      'Split into nimble pods of 2–4 for tiny ramen bars, yatai stalls, and Golden Gai alleys; reserve private koshitsu rooms ahead of time for big group izakaya and chanko-nabe feasts.',
  },
  {
    label: 'Non-Negotiable Must-Dos',
    detail:
      'At least 1 night sleeping on tatami & futon in a traditional ryokan (ideal on our weekday Mt. Fuji night or in a Kyoto machiya) plus plenty of unhurried Tokyo side quests.',
  },
];

export interface FujiComparisonMetric {
  criterion: string;
  hakone: string;
  kawaguchiko: string;
  winner?: 'hakone' | 'kawaguchiko' | 'tie';
}

export const FUJI_COMPARISON: FujiComparisonMetric[] = [
  {
    criterion: 'Transit from Kyoto (May 17)',
    hakone:
      'Fast & direct: ~2h Hikari Shinkansen from Kyoto straight to Odawara, then 15m onto the Hakone Tozan line. Effortless for a group of 8.',
    kawaguchiko:
      'Longer transfer: ~2h Shinkansen to Mishima, then a ~90m pre-booked express bus up to Kawaguchiko Station (extra transfer step).',
    winner: 'hakone',
  },
  {
    criterion: 'Mt. Fuji Views (Clear Day)',
    hakone:
      'Framing over Lake Ashi, the red torii gate, and volcanic Owakudani ridges — slightly farther away, dramatic in layered landscape shots.',
    kawaguchiko:
      'Towering, dead-center, postcard-giant Fuji right across the lake and behind Chureito Pagoda. Unbeatable proximity when skies clear.',
    winner: 'kawaguchiko',
  },
  {
    criterion: 'Onsen & Ryokan Vibe',
    hakone:
      'One of Japan’s historic hot-spring towns: forested hillside ryokans, sulfuric volcanic baths, and plentiful private kashikiri baths for tattooed travelers.',
    kawaguchiko:
      'Modern lakeside ryokans with Fuji-facing rooftop baths; fewer classic forested hot-spring alleys, and top lakeside rooms book out fast for 8.',
    winner: 'hakone',
  },
  {
    criterion: 'Cloud-Day Backup Value',
    hakone:
      'Massive edge! Even if Fuji hides in May clouds, the Hakone Round Course (switchback train, ropeway, volcanic vents, pirate ship), Open-Air Museum, Pola Museum, and Amazake Chaya make a full A+ day.',
    kawaguchiko:
      'More Fuji-dependent. Great backups exist (Shibazakura moss flowers, Kubota Kimono Museum, Fuji-Q coasters), though the main draw is the peak itself.',
    winner: 'hakone',
  },
  {
    criterion: 'Transit into Tokyo (May 18)',
    hakone:
      '~85m scenic Odakyu Romancecar straight into Shinjuku, or 35m Shinkansen from Odawara to Tokyo Station.',
    kawaguchiko:
      '~2h Fuji Excursion direct express train or highway bus straight into Shinjuku (reserve seats early for 8).',
    winner: 'tie',
  },
];
