import { ALL_CATEGORIES, CATEGORY_META } from '../types/news';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  keywords: string;
}

export const SITE_URL = 'https://www.buzyindia.com';

export const PUBLICATION_INFO = {
  name: 'BuzyIndia',
  tagline: 'Daily News, Markets, Politics, World, Sports, Lifestyle, Food, Health, Travel & Blog',
  email: 'editorial@buzyindia.com',
  website: 'www.buzyindia.com',
  edition: 'India Edition',
};

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: 'BuzyIndia – Daily News, Markets, Lifestyle, Food, Health, Travel & Blog',
    description:
      'BuzyIndia delivers daily current affairs, financial markets, Indian politics, world dispatches, sports, lifestyle, entertainment, food, health, travel, and editorial blogging.',
    keywords:
      'BuzyIndia, daily news India, financial news, political news, world news, sports, lifestyle, entertainment, food, health, travel, editorial blog',
  },
  '/studio': {
    path: '/studio',
    title: 'Newsroom Studio – Publish & Manage Stories | BuzyIndia',
    description: 'Editorial publishing dashboard for drafting, editing, and publishing daily news and blog articles on BuzyIndia.',
    keywords: 'BuzyIndia newsroom, publish blog, editorial CMS',
  },
  '/saved': {
    path: '/saved',
    title: 'Saved Reading List | BuzyIndia',
    description: 'Your personal reading list of bookmarked news reports and blog essays on BuzyIndia.',
    keywords: 'saved articles, reading list, BuzyIndia',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy | BuzyIndia',
    description: 'How BuzyIndia handles cookies, analytics, newsletter subscriptions, and optional Google Sign-In data.',
    keywords: 'BuzyIndia privacy policy, data protection, cookies',
  },
  '/terms-of-service': {
    path: '/terms-of-service',
    title: 'Terms of Service | BuzyIndia',
    description: 'Terms of use, editorial disclaimers, intellectual property, and acceptable use policies for BuzyIndia.',
    keywords: 'BuzyIndia terms of service, terms and conditions',
  },
};

for (const cat of ALL_CATEGORIES) {
  const meta = CATEGORY_META[cat];
  ROUTE_SEO[`/category/${cat}`] = {
    path: `/category/${cat}`,
    title: `${meta.label} – Latest Stories & Analysis | BuzyIndia`,
    description: meta.description,
    keywords: `${meta.label}, ${meta.shortLabel} news India, BuzyIndia ${meta.shortLabel}, daily journal`,
  };
}

export const ALL_SEO_ROUTES = Object.values(ROUTE_SEO).filter(
  (r) => r.path !== '/studio' && r.path !== '/saved'
);
