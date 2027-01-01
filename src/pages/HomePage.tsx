import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import TrendingStrip from '../components/TrendingStrip';
import ArticleCard, { ArticleImage } from '../components/ArticleCard';
import NewsletterBar from '../components/NewsletterBar';
import { SEED_ARTICLES } from '../data/seedArticles';
import { fetchPublishedArticles, mergeWithSeedArticles } from '../lib/newsService';
import {
  ALL_CATEGORIES,
  CATEGORY_META,
  type ArticleCategory,
  type ArticleRecord,
} from '../types/news';

function pickByCategories(pool: ArticleRecord[], categories: ArticleCategory[], excludeId?: string): ArticleRecord[] {
  const picked: ArticleRecord[] = [];
  const usedIds = new Set<string>(excludeId ? [excludeId] : []);
  for (const cat of categories) {
    const match = pool.find((a) => a.category === cat && !usedIds.has(a.id));
    if (match) {
      picked.push(match);
      usedIds.add(match.id);
    }
  }
  return picked;
}

export default function HomePage() {
  const [articles, setArticles] = useState<ArticleRecord[]>(SEED_ARTICLES);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let mounted = true;
    fetchPublishedArticles(undefined, 60)
      .then((docs) => {
        if (!mounted) return;
        setArticles(mergeWithSeedArticles(docs));
      })
      .catch(() => {
        if (mounted) setArticles(SEED_ARTICLES);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const leadStory = useMemo(() => {
    return articles.find((a) => a.isFeatured) || articles[0];
  }, [articles]);

  const latestWire = useMemo(() => {
    return articles.filter((a) => a.id !== leadStory?.id).slice(0, 5);
  }, [articles, leadStory]);

  const secondaryFeatures = useMemo(() => {
    const picked = pickByCategories(articles, ['financial', 'world', 'sports'], leadStory?.id);
    if (picked.length >= 3) return picked;
    const used = new Set([leadStory?.id, ...picked.map((p) => p.id)]);
    return [...picked, ...articles.filter((a) => !used.has(a.id))].slice(0, 3);
  }, [articles, leadStory]);

  const livingTrio = useMemo(() => {
    return pickByCategories(articles, ['lifestyle', 'food', 'travel'], leadStory?.id);
  }, [articles, leadStory]);

  const entertainmentStories = useMemo(() => {
    return articles.filter((a) => a.category === 'entertainment').slice(0, 2);
  }, [articles]);

  const healthStories = useMemo(() => {
    return articles.filter((a) => a.category === 'health').slice(0, 2);
  }, [articles]);

  const filteredFeed = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((item) => {
      const catMatch = selectedCategory === 'all' || item.category === selectedCategory;
      const searchMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [articles, selectedCategory, searchQuery]);

  const blogEssays = useMemo(() => {
    return articles.filter((a) => a.category === 'blog').slice(0, 3);
  }, [articles]);

  const todayFormatted = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <>
      <SeoHead path="/" />
      <TrendingStrip articles={articles} />

      {/* Editorial Date & Edition Line */}
      <div className="bg-[#faf9f6] border-b border-[#e5e2dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6f6b64]">
          <span className="font-mono">{todayFormatted}</span>
          <span>Current Affairs · Markets · Politics · World · Sports · Lifestyle · Entertainment · Food · Health · Travel · Blog</span>
        </div>
      </div>

      {/* Tier 1: Lead Story + Latest Wire Rail */}
      {leadStory && (
        <section className="bg-[#faf9f6] border-b border-[#e5e2dc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Dominant Lead Feature (8 cols) */}
              <div className="lg:col-span-8 flex flex-col">
                <Link to={`/article/${leadStory.slug}`} className="group flex flex-col h-full">
                  <ArticleImage
                    src={leadStory.coverImage}
                    alt={leadStory.title}
                    aspectClass="aspect-[16/9]"
                    className="rounded-lg border border-[#e5e2dc] mb-6"
                  />

                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6f6b64] mb-3">
                    <span className={`font-semibold ${CATEGORY_META[leadStory.category].accentTextClass}`}>
                      {CATEGORY_META[leadStory.category].label}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Lead Story</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{leadStory.publishedDateLabel}</span>
                  </div>

                  <h1
                    className="font-serif font-bold tracking-tight text-[#141413] group-hover:text-[#1e3a8a] transition-colors leading-[1.1] mb-4"
                    style={{ fontSize: 'clamp(2rem, 3.6vw, 3.15rem)', textWrap: 'balance' }}
                  >
                    {leadStory.title}
                  </h1>

                  <p className="text-base sm:text-lg text-[#52524e] leading-relaxed max-w-3xl mb-5">
                    {leadStory.excerpt}
                  </p>

                  <div className="mt-auto flex items-center gap-3 text-xs sm:text-sm text-[#6f6b64]">
                    <span className="font-mono tabular-nums">{leadStory.readTimeMinutes} min read</span>
                  </div>
                </Link>
              </div>

              {/* Latest Wire Sidebar (4 cols) */}
              <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#e5e2dc] pt-8 lg:pt-0 lg:pl-8 flex flex-col">
                <div className="flex items-baseline justify-between pb-3 border-b border-[#141413]">
                  <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-[#141413]">
                    Latest Wire
                  </h2>
                  <span className="font-mono text-[11px] text-[#6f6b64]">
                    {loading ? 'Syncing' : `${articles.length} stories`}
                  </span>
                </div>

                <div className="flex-1 divide-y divide-[#e5e2dc]">
                  {latestWire.map((item) => (
                    <ArticleCard key={item.id} article={item} variant="compact" />
                  ))}
                </div>

                <div className="pt-4 mt-4 border-t border-[#e5e2dc]">
                  <Link
                    to="/category/current"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e3a8a] hover:underline underline-offset-4"
                  >
                    View all current affairs
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      )}

      {/* Editorial Special Report Strip */}
      <section className="bg-[#f3f0e9] border-b border-[#e5e2dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#1e3a8a]">
              Special Annual Report · 2026–2027
            </p>
            <p className="font-serif text-lg font-bold text-[#141413]">
              Top Searches, Cricketers, Films, Zomato &amp; Swiggy Orders, Tourism, AI Jobs &amp; Real Estate
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0 text-xs font-semibold">
            <Link
              to="/category/financial"
              className="text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Nifty, Sensex &amp; Gold Returns →
            </Link>
            <Link
              to="/india-trends"
              className="px-4 py-2 bg-[#1e3a8a] text-white rounded-md hover:bg-[#172f70] transition-colors whitespace-nowrap"
            >
              Explore India Trends
            </Link>
          </div>
        </div>
      </section>

      {/* Tier 2: Top Headlines Trio (Financial, World, Sports) */}
      <section className="bg-white border-b border-[#e5e2dc] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-baseline justify-between mb-8 pb-3 border-b border-[#e5e2dc]">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141413]">
              Today’s Top Coverage
            </h2>
            <Link
              to="/category/financial"
              className="text-xs sm:text-sm font-semibold text-[#1e3a8a] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Markets &amp; Finance →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {secondaryFeatures.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Tier 3: Lifestyle, Food & Travel Spotlight */}
      {livingTrio.length > 0 && (
        <section className="bg-[#faf9f6] border-b border-[#e5e2dc] py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8 pb-3 border-b border-[#141413]">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#6f6b64] mb-1">
                  Living &amp; Leisure
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141413]">
                  Lifestyle, Food &amp; Travel
                </h2>
              </div>
              <div className="flex items-center gap-5 text-xs font-semibold">
                <Link to="/category/lifestyle" className="text-[#1e3a8a] hover:underline underline-offset-4 whitespace-nowrap">
                  Lifestyle
                </Link>
                <Link to="/category/food" className="text-[#1e3a8a] hover:underline underline-offset-4 whitespace-nowrap">
                  Food
                </Link>
                <Link to="/category/travel" className="text-[#1e3a8a] hover:underline underline-offset-4 whitespace-nowrap">
                  Travel →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {livingTrio.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tier 4: Entertainment & Health Split */}
      {(entertainmentStories.length > 0 || healthStories.length > 0) && (
        <section className="bg-white border-b border-[#e5e2dc] py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Entertainment */}
              <div>
                <div className="flex items-baseline justify-between pb-3 mb-6 border-b border-[#141413]">
                  <h2 className="font-serif text-2xl font-bold text-[#141413]">Entertainment</h2>
                  <Link
                    to="/category/entertainment"
                    className="text-xs font-semibold text-[#1e3a8a] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    More cinema &amp; culture →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {entertainmentStories.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              </div>

              {/* Health */}
              <div>
                <div className="flex items-baseline justify-between pb-3 mb-6 border-b border-[#141413]">
                  <h2 className="font-serif text-2xl font-bold text-[#141413]">Health &amp; Wellness</h2>
                  <Link
                    to="/category/health"
                    className="text-xs font-semibold text-[#1e3a8a] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    More health guides →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {healthStories.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tier 5: Interactive All-Desks Directory & Search */}
      <section id="explore" className="bg-[#faf9f6] border-b border-[#e5e2dc] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#6f6b64] mb-1.5">
                Browse All 11 Desks
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141413]">
                News, Living &amp; Daily Feed
              </h2>
            </div>

            <div className="relative w-full lg:w-72">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6f6b64]" />
              <label htmlFor="feed-search" className="sr-only">
                Search headlines
              </label>
              <input
                id="feed-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search headlines..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#d6d2c9] rounded-md text-sm text-[#141413] placeholder:text-[#8a867e] focus:outline-none focus:border-[#1e3a8a]"
              />
            </div>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#edeae3] rounded-lg mb-8 w-fit max-w-full">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-white text-[#141413] shadow-sm'
                  : 'text-[#52524e] hover:text-[#141413]'
              }`}
            >
              All Stories
            </button>
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-[#141413] shadow-sm'
                    : 'text-[#52524e] hover:text-[#141413]'
                }`}
              >
                {CATEGORY_META[cat].shortLabel}
              </button>
            ))}
          </div>

          {filteredFeed.length === 0 ? (
            <div className="bg-white border border-[#e5e2dc] rounded-lg p-12 text-center">
              <p className="font-serif text-xl font-semibold text-[#141413] mb-2">
                No matching stories found
              </p>
              <p className="text-sm text-[#52524e] mb-5">
                Try another keyword or clear your section filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-xs font-semibold bg-[#1e3a8a] text-white rounded-md cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFeed.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Editorial Blog & Opinion Spotlight */}
      {blogEssays.length > 0 && (
        <section className="bg-white py-14 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-baseline justify-between mb-8 pb-3 border-b border-[#141413]">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#78350f] mb-1">
                  Columns &amp; Notebooks
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141413]">
                  From the BuzyIndia Blog
                </h2>
              </div>
              <Link
                to="/category/blog"
                className="text-xs sm:text-sm font-semibold text-[#1e3a8a] hover:underline underline-offset-4 whitespace-nowrap"
              >
                Read all essays →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogEssays.map((essay) => (
                <article key={essay.id} className="border-t border-[#e5e2dc] pt-5 flex flex-col justify-between">
                  <Link to={`/article/${essay.slug}`} className="group block">
                    <p className="text-xs text-[#78350f] font-semibold font-mono mb-2">
                      {essay.publishedDateLabel}
                    </p>
                    <h3 className="font-serif text-xl font-bold leading-snug text-[#141413] group-hover:text-[#1e3a8a] transition-colors mb-2.5">
                      {essay.title}
                    </h3>
                    <p className="text-sm text-[#52524e] leading-relaxed mb-4">
                      {essay.excerpt}
                    </p>
                  </Link>
                  <span className="font-mono text-xs text-[#6f6b64]">
                    {essay.readTimeMinutes} min read
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterBar />
    </>
  );
}
