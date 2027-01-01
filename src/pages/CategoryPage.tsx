import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import ArticleCard, { ArticleImage } from '../components/ArticleCard';
import FinanceMarketsSection from '../components/FinanceMarketsSection';
import NewsletterBar from '../components/NewsletterBar';
import { SEED_ARTICLES } from '../data/seedArticles';
import { fetchPublishedArticles, mergeWithSeedArticles } from '../lib/newsService';
import {
  ALL_CATEGORIES,
  CATEGORY_META,
  type ArticleCategory,
  type ArticleRecord,
} from '../types/news';

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const isValidCat = ALL_CATEGORIES.includes(category as ArticleCategory);
  const catKey = (isValidCat ? category : 'current') as ArticleCategory;
  const meta = CATEGORY_META[catKey];

  const [articles, setArticles] = useState<ArticleRecord[]>(() =>
    SEED_ARTICLES.filter((a) => a.category === catKey)
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isValidCat) return;
    let mounted = true;
    setLoading(true);
    setArticles(SEED_ARTICLES.filter((a) => a.category === catKey));
    fetchPublishedArticles(catKey, 40)
      .then((docs) => {
        if (!mounted) return;
        setArticles(mergeWithSeedArticles(docs, catKey));
      })
      .catch(() => {
        if (mounted) {
          setArticles(SEED_ARTICLES.filter((a) => a.category === catKey));
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [catKey, isValidCat]);

  if (!isValidCat) {
    return <Navigate to="/" replace />;
  }

  const lead = articles[0];
  const rest = articles.slice(1);

  return (
    <>
      <SeoHead path={`/category/${catKey}`} />

      <section className="bg-white border-b border-[#e5e2dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-2 text-xs text-[#6f6b64] mb-4">
            <Link to="/" className="hover:text-[#141413]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className={`font-semibold ${meta.accentTextClass}`}>{meta.label}</span>
          </div>

          <h1
            className="font-serif font-bold tracking-tight text-[#141413] mb-3"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', textWrap: 'balance' }}
          >
            {meta.headline}
          </h1>
          <p className="text-base text-[#52524e] max-w-2xl leading-relaxed">
            {meta.description}
          </p>

          {/* Other section navigation */}
          <div className="flex flex-wrap items-center gap-4 mt-8 pt-5 border-t border-[#e5e2dc] text-xs font-medium">
            {ALL_CATEGORIES.map((c) => (
              <Link
                key={c}
                to={`/category/${c}`}
                className={`whitespace-nowrap transition-colors ${
                  c === catKey
                    ? 'text-[#141413] font-bold underline underline-offset-4 decoration-[#1e3a8a]'
                    : 'text-[#6f6b64] hover:text-[#141413]'
                }`}
              >
                {CATEGORY_META[c].label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {catKey === 'financial' && <FinanceMarketsSection />}

      <section className="py-12 lg:py-16 bg-[#faf9f6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && articles.length === 0 ? (
            <div className="py-16 text-center text-sm text-[#6f6b64]">Loading stories...</div>
          ) : articles.length === 0 ? (
            <div className="bg-white border border-[#e5e2dc] rounded-lg p-12 text-center">
              <p className="font-serif text-xl font-bold text-[#141413] mb-2">
                No stories published in {meta.label} yet
              </p>
              <p className="text-sm text-[#52524e] mb-6">
                Open the Newsroom Studio to publish the first report in this desk.
              </p>
              <Link
                to="/studio"
                className="inline-flex px-5 py-2.5 bg-[#1e3a8a] text-white text-sm font-semibold rounded-md"
              >
                Go to Newsroom Studio
              </Link>
            </div>
          ) : (
            <div className="space-y-12">
              {lead && (
                <Link
                  to={`/article/${lead.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#e5e2dc] rounded-lg overflow-hidden hover:border-[#c8c3b8] transition-colors"
                >
                  <div className="lg:col-span-7">
                    <ArticleImage
                      src={lead.coverImage}
                      alt={lead.title}
                      aspectClass="aspect-[16/9]"
                      className="lg:h-full"
                    />
                  </div>
                  <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-xs text-[#6f6b64] mb-3">
                      <span className={`font-semibold ${meta.accentTextClass}`}>{meta.label}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{lead.publishedDateLabel}</span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141413] group-hover:text-[#1e3a8a] transition-colors leading-snug mb-3">
                      {lead.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#52524e] leading-relaxed mb-5">
                      {lead.excerpt}
                    </p>
                    <div className="text-xs text-[#6f6b64]">
                      <span className="font-mono tabular-nums">{lead.readTimeMinutes} min read</span>
                    </div>
                  </div>
                </Link>
              )}

              {rest.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rest.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <NewsletterBar />
    </>
  );
}
