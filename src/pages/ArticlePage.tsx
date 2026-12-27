import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Check, Link2 } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import ArticleCard, { ArticleImage } from '../components/ArticleCard';
import NewsletterBar from '../components/NewsletterBar';
import { useAuth } from '../contexts/AuthContext';
import { SEED_ARTICLES } from '../data/seedArticles';
import {
  fetchArticleBySlug,
  fetchPublishedArticles,
  fetchUserBookmarks,
  mergeWithSeedArticles,
  removeBookmark,
  saveBookmark,
} from '../lib/newsService';
import { CATEGORY_META, type ArticleRecord } from '../types/news';

export default function ArticlePage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { user, authReady, isAdmin, signIn } = useAuth();

  const [article, setArticle] = useState<ArticleRecord | null>(null);
  const [related, setRelated] = useState<ArticleRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  // Bookmark state
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [bookmarkBusy, setBookmarkBusy] = useState(false);
  const [bookmarkNotice, setBookmarkNotice] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setArticle(null);

    async function load() {
      let found: ArticleRecord | null = null;
      try {
        found = await fetchArticleBySlug(slug, isAdmin);
      } catch {
        found = null;
      }

      if (!found) {
        found = SEED_ARTICLES.find((s) => s.slug === slug) || null;
      }

      if (!mounted) return;
      setArticle(found);

      if (found) {
        try {
          const allPub = await fetchPublishedArticles(undefined, 20);
          const pool = mergeWithSeedArticles(allPub);
          setRelated(pool.filter((p) => p.slug !== found!.slug).slice(0, 4));
        } catch {
          setRelated(SEED_ARTICLES.filter((p) => p.slug !== found!.slug).slice(0, 4));
        }
      }

      if (mounted) setLoading(false);
    }

    if (authReady) {
      load();
    }
    return () => {
      mounted = false;
    };
  }, [slug, isAdmin, authReady]);

  useEffect(() => {
    if (!authReady || !user || !article) {
      setIsBookmarked(false);
      return;
    }
    let mounted = true;
    fetchUserBookmarks(user.uid)
      .then((list) => {
        if (mounted) setIsBookmarked(list.some((b) => b.articleId === article.id));
      })
      .catch(() => {
        if (mounted) setIsBookmarked(false);
      });
    return () => {
      mounted = false;
    };
  }, [authReady, user, article]);

  const handleToggleBookmark = async () => {
    if (!article) return;
    setBookmarkNotice('');
    if (!user) {
      await signIn();
      return;
    }
    setBookmarkBusy(true);
    try {
      if (isBookmarked) {
        await removeBookmark(user.uid, article.id);
        setIsBookmarked(false);
        setBookmarkNotice('Removed from reading list.');
      } else {
        await saveBookmark(article);
        setIsBookmarked(true);
        setBookmarkNotice('Saved to reading list.');
      }
    } catch (err) {
      setBookmarkNotice(err instanceof Error ? err.message : 'Unable to update bookmark.');
    } finally {
      setBookmarkBusy(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center text-sm text-[#6f6b64]">
        Loading article...
      </div>
    );
  }

  if (!article) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#141413] mb-3">Story not found</h1>
        <p className="text-sm text-[#52524e] mb-6">
          This article may have been moved, unpublished, or removed.
        </p>
        <Link
          to="/"
          className="inline-flex px-5 py-2.5 bg-[#1e3a8a] text-white text-sm font-semibold rounded-md"
        >
          Back to Front Page
        </Link>
      </div>
    );
  }

  const catMeta = CATEGORY_META[article.category];
  const paragraphs = article.content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <>
      <SeoHead
        path={`/article/${article.slug}`}
        title={`${article.title} | BuzyIndia`}
        description={article.excerpt}
        article={article}
      />

      {/* Reading Depth Bar */}
      <div className="fixed top-16 left-0 right-0 h-[2px] bg-transparent z-40 pointer-events-none">
        <div
          className="h-full bg-[#1e3a8a] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <article className="bg-[#faf9f6] border-b border-[#e5e2dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-[#6f6b64] mb-6">
            <Link to="/" className="hover:text-[#141413]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/category/${article.category}`} className={`font-semibold ${catMeta.accentTextClass} hover:underline`}>
              {catMeta.label}
            </Link>
            {article.status === 'draft' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[#b91c1c] font-semibold">Draft Preview</span>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Main Reading Column */}
            <div className="lg:col-span-8">
              <header className="mb-8">
                <h1
                  className="font-serif font-bold tracking-tight text-[#141413] leading-[1.1] mb-4"
                  style={{ fontSize: 'clamp(2rem, 3.8vw, 3.2rem)', textWrap: 'balance' }}
                >
                  {article.title}
                </h1>
                <p className="text-lg text-[#52524e] leading-relaxed mb-6">
                  {article.excerpt}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[#e5e2dc] text-xs sm:text-sm">
                  <div className="flex flex-wrap items-center gap-2 text-[#52524e]">
                    <span className="font-mono tabular-nums">{article.publishedDateLabel}</span>
                    <span aria-hidden="true" className="text-[#c8c3b8]">·</span>
                    <span className="font-mono tabular-nums">{article.readTimeMinutes} min read</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleBookmark}
                      disabled={bookmarkBusy}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-[#d6d2c9] bg-white text-[#141413] hover:border-[#1e3a8a] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isBookmarked ? <BookmarkCheck size={14} className="text-[#1e3a8a]" /> : <Bookmark size={14} />}
                      {isBookmarked ? 'Saved' : 'Save'}
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-[#d6d2c9] bg-white text-[#141413] hover:border-[#1e3a8a] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copied ? <Check size={14} className="text-[#14532d]" /> : <Link2 size={14} />}
                      {copied ? 'Copied' : 'Share'}
                    </button>
                  </div>
                </div>
                {bookmarkNotice && (
                  <p className="text-xs text-[#1e3a8a] mt-2">{bookmarkNotice}</p>
                )}
              </header>

              {/* Lead Image with Figure Caption */}
              <figure className="mb-10">
                <ArticleImage
                  src={article.coverImage}
                  alt={article.title}
                  aspectClass="aspect-[16/9]"
                  className="rounded-lg border border-[#e5e2dc]"
                />
                {article.coverCaption && (
                  <figcaption className="font-serif italic text-xs text-[#6f6b64] mt-2.5">
                    {article.coverCaption}
                  </figcaption>
                )}
              </figure>

              {/* Prose Body */}
              <div className="max-w-2xl space-y-6 text-[17px] leading-[1.8] text-[#1f1f1d]">
                {paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:mt-1 first-letter:text-[#141413]'
                        : ''
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Right Margin Rail */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 border-t lg:border-t-0 lg:border-l border-[#e5e2dc] pt-8 lg:pt-0 lg:pl-8">
              <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-[#141413] pb-3 border-b border-[#141413] mb-1">
                More from BuzyIndia
              </h2>
              <div className="divide-y divide-[#e5e2dc]">
                {related.map((item) => (
                  <ArticleCard key={item.id} article={item} variant="compact" />
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-[#e5e2dc]">
                <Link
                  to={`/category/${article.category}`}
                  className="text-xs font-semibold text-[#1e3a8a] hover:underline underline-offset-4"
                >
                  Browse all {catMeta.label} →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <NewsletterBar />
    </>
  );
}
