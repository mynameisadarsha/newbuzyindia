export type ArticleCategory =
  | 'current'
  | 'financial'
  | 'politics'
  | 'world'
  | 'sports'
  | 'lifestyle'
  | 'entertainment'
  | 'food'
  | 'health'
  | 'travel'
  | 'blog';

export type ArticleStatus = 'draft' | 'published';

export interface ArticleRecord {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: ArticleCategory;
  coverImage: string;
  coverCaption: string;
  authorName: string;
  authorRole: string;
  authorId: string;
  readTimeMinutes: number;
  status: ArticleStatus;
  isTrending: boolean;
  isFeatured: boolean;
  publishedDateLabel: string;
  createdAtMs: number;
  updatedAtMs: number;
  isSeedPreview?: boolean;
}

export interface ArticleComment {
  id: string;
  articleId: string;
  authorId: string;
  authorName: string;
  body: string;
  createdAtMs: number;
}

export interface BookmarkItem {
  userId: string;
  articleId: string;
  slug: string;
  title: string;
  category: ArticleCategory;
  createdAtMs: number;
}

export interface SubscriberItem {
  id: string;
  email: string;
  createdAtMs: number;
}

export interface CategoryMeta {
  id: ArticleCategory;
  label: string;
  shortLabel: string;
  headline: string;
  description: string;
  accentHex: string;
  accentTextClass: string;
}

export const ALL_CATEGORIES: ArticleCategory[] = [
  'current',
  'financial',
  'politics',
  'world',
  'sports',
  'lifestyle',
  'entertainment',
  'food',
  'health',
  'travel',
  'blog',
];

export const CATEGORY_META: Record<ArticleCategory, CategoryMeta> = {
  current: {
    id: 'current',
    label: 'Current Affairs',
    shortLabel: 'Current',
    headline: 'Current News & Daily India Desk',
    description: 'Essential domestic developments across governance, infrastructure, technology, and civic life.',
    accentHex: '#1E3A8A',
    accentTextClass: 'text-[#1E3A8A]',
  },
  financial: {
    id: 'financial',
    label: 'Financial News',
    shortLabel: 'Financial',
    headline: 'Financial News, Markets & Economy',
    description: 'Tracking equity indices, RBI policy decisions, GDP data, exports, and personal finance briefings.',
    accentHex: '#14532D',
    accentTextClass: 'text-[#14532D]',
  },
  politics: {
    id: 'politics',
    label: 'Political News',
    shortLabel: 'Politics',
    headline: 'Political News, Policy & Governance',
    description: 'Balanced coverage of Parliament, state legislation, federal debates, and public policy reforms.',
    accentHex: '#7C2D12',
    accentTextClass: 'text-[#7C2D12]',
  },
  world: {
    id: 'world',
    label: 'World News',
    shortLabel: 'World',
    headline: 'World News & Global Diplomacy',
    description: 'International summits, trade agreements, security alliances, and major global developments.',
    accentHex: '#1E3A8A',
    accentTextClass: 'text-[#1E3A8A]',
  },
  sports: {
    id: 'sports',
    label: 'Sports',
    shortLabel: 'Sports',
    headline: 'Sports Reports, Scores & Analysis',
    description: 'Cricket, football, tournament previews, and domestic league updates from across India and the world.',
    accentHex: '#14532D',
    accentTextClass: 'text-[#14532D]',
  },
  lifestyle: {
    id: 'lifestyle',
    label: 'Lifestyle',
    shortLabel: 'Lifestyle',
    headline: 'Lifestyle, Design & Modern Living',
    description: 'Thoughtful stories on quiet luxury, urban habits, home design, fashion shifts, and contemporary culture.',
    accentHex: '#78350F',
    accentTextClass: 'text-[#78350F]',
  },
  entertainment: {
    id: 'entertainment',
    label: 'Entertainment',
    shortLabel: 'Entertainment',
    headline: 'Entertainment, Cinema & Streaming',
    description: 'Indian and global film dispatches, OTT series coverage, festival picks, and cultural commentary.',
    accentHex: '#881337',
    accentTextClass: 'text-[#881337]',
  },
  food: {
    id: 'food',
    label: 'Food',
    shortLabel: 'Food',
    headline: 'Food, Kitchens & Culinary Culture',
    description: 'Hyper-regional Indian cuisines, dining trends, seasonal ingredients, and everyday culinary guides.',
    accentHex: '#9A3412',
    accentTextClass: 'text-[#9A3412]',
  },
  health: {
    id: 'health',
    label: 'Health',
    shortLabel: 'Health',
    headline: 'Health, Medicine & Preventive Wellness',
    description: 'Evidence-based medical breakthroughs, nutrition research, mental well-being, and longevity reporting.',
    accentHex: '#0F766E',
    accentTextClass: 'text-[#0F766E]',
  },
  travel: {
    id: 'travel',
    label: 'Travel',
    shortLabel: 'Travel',
    headline: 'Travel, Destinations & Slow Journeys',
    description: 'Scenic Indian getaways, culinary road trips, heritage trails, and practical planning notebooks.',
    accentHex: '#1D4ED8',
    accentTextClass: 'text-[#1D4ED8]',
  },
  blog: {
    id: 'blog',
    label: 'Blog & Opinion',
    shortLabel: 'Blog',
    headline: 'Editorial Blog, Essays & Commentary',
    description: 'Original perspectives, daily explainers, technology notebooks, and thoughtful long-form blogging.',
    accentHex: '#52524E',
    accentTextClass: 'text-[#52524E]',
  },
};

// Synchronized verbatim with firebase-blueprint.json
export const FIELD_LIMITS = {
  SLUG_MIN: 3,
  SLUG_MAX: 140,
  SLUG_PATTERN: /^[a-z0-9-]+$/,
  TITLE_MIN: 5,
  TITLE_MAX: 160,
  EXCERPT_MIN: 10,
  EXCERPT_MAX: 360,
  CONTENT_MIN: 20,
  CONTENT_MAX: 40000,
  IMAGE_MAX: 600,
  CAPTION_MAX: 240,
  AUTHOR_MIN: 2,
  AUTHOR_MAX: 80,
  ROLE_MAX: 80,
  DATE_LABEL_MIN: 4,
  DATE_LABEL_MAX: 40,
  COMMENT_MIN: 2,
  COMMENT_MAX: 1200,
  EMAIL_MIN: 5,
  EMAIL_MAX: 160,
  EMAIL_PATTERN: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
} as const;

export const ADMIN_EMAIL = 'mynameisadarsha@gmail.com';
export const EDITION_VERSION = '2027-01-02-v8';
