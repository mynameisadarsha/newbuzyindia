export const NEWS_MEDIA = {
  leadSummit: '/images/lead-summit.jpg',
  financialMarkets: '/images/financial-markets.jpg',
  indiaParliament: '/images/india-parliament.jpg',
  sportsStadium: '/images/sports-stadium.jpg',
  techEconomy: '/images/tech-economy.jpg',
  editorialBlog: '/images/editorial-blog.jpg',
  lifestyleLiving: '/images/lifestyle-living.jpg',
  entertainmentCinema: '/images/entertainment-cinema.jpg',
  foodCulinary: '/images/food-culinary.jpg',
  healthWellness: '/images/health-wellness.jpg',
  travelScenic: '/images/travel-scenic.jpg',
  kabiniSafari: '/images/kabini-safari.jpg',
} as const;

export const MEDIA_PRESETS: { id: string; label: string; src: string }[] = [
  { id: 'kabini', label: 'Kabini Backwaters', src: NEWS_MEDIA.kabiniSafari },
  { id: 'summit', label: 'World Summit', src: NEWS_MEDIA.leadSummit },
  { id: 'markets', label: 'Financial Markets', src: NEWS_MEDIA.financialMarkets },
  { id: 'parliament', label: 'Parliament & Policy', src: NEWS_MEDIA.indiaParliament },
  { id: 'stadium', label: 'Cricket Stadium', src: NEWS_MEDIA.sportsStadium },
  { id: 'urban', label: 'City & Economy', src: NEWS_MEDIA.techEconomy },
  { id: 'desk', label: 'Editorial Desk', src: NEWS_MEDIA.editorialBlog },
  { id: 'lifestyle', label: 'Lifestyle & Home', src: NEWS_MEDIA.lifestyleLiving },
  { id: 'entertainment', label: 'Cinema & Arts', src: NEWS_MEDIA.entertainmentCinema },
  { id: 'food', label: 'Regional Dining', src: NEWS_MEDIA.foodCulinary },
  { id: 'health', label: 'Health & Wellness', src: NEWS_MEDIA.healthWellness },
  { id: 'travel', label: 'Western Ghats', src: NEWS_MEDIA.travelScenic },
];

const LEGACY_FILENAME_MAP: { match: string; path: string }[] = [
  { match: 'news_lead_global_summit', path: NEWS_MEDIA.leadSummit },
  { match: 'news_financial_markets', path: NEWS_MEDIA.financialMarkets },
  { match: 'news_india_parliament', path: NEWS_MEDIA.indiaParliament },
  { match: 'news_sports_stadium', path: NEWS_MEDIA.sportsStadium },
  { match: 'news_tech_economy', path: NEWS_MEDIA.techEconomy },
  { match: 'news_editorial_blog', path: NEWS_MEDIA.editorialBlog },
  { match: 'news_lifestyle_living', path: NEWS_MEDIA.lifestyleLiving },
  { match: 'news_entertainment_cinema', path: NEWS_MEDIA.entertainmentCinema },
  { match: 'news_food_culinary', path: NEWS_MEDIA.foodCulinary },
  { match: 'news_health_wellness', path: NEWS_MEDIA.healthWellness },
  { match: 'news_travel_scenic', path: NEWS_MEDIA.travelScenic },
  { match: 'news_kabini_safari', path: NEWS_MEDIA.kabiniSafari },
];

/**
 * Resolves cover image URLs reliably across dev and production.
 * Maps legacy Vite dev paths (/src/assets/images/news_*) stored in Firestore
 * to permanent public asset paths (/images/*.jpg).
 */
export function resolveCoverImage(src?: string): string {
  const clean = (src || '').trim();
  if (!clean) return '';
  if (clean.startsWith('https://')) return clean;

  const legacyMatch = LEGACY_FILENAME_MAP.find((entry) => clean.includes(entry.match));
  if (legacyMatch) return legacyMatch.path;

  return clean;
}

export function toAbsoluteImageUrl(src: string | undefined, siteUrl: string): string {
  const resolved = resolveCoverImage(src);
  if (!resolved) return '';
  if (resolved.startsWith('https://')) return resolved;
  if (resolved.startsWith('/')) return `${siteUrl}${resolved}`;
  return resolved;
}
