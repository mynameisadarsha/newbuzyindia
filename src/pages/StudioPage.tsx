import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, LogOut, Pencil, Plus, Trash2 } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useAuth } from '../contexts/AuthContext';
import { MEDIA_PRESETS, resolveCoverImage } from '../assets/media';
import { SEED_ARTICLES } from '../data/seedArticles';
import {
  createArticle,
  deleteArticle,
  deleteSubscriber,
  estimateReadTime,
  fetchAllArticlesForAdmin,
  fetchNewsroomCounts,
  fetchSubscribersForAdmin,
  formatTodayLabel,
  getEditionSyncedStatus,
  slugify,
  syncLatestLiveEdition,
  toggleArticleFlags,
  toggleArticleStatus,
  updateArticle,
  type ArticleInputPayload,
} from '../lib/newsService';
import {
  ALL_CATEGORIES,
  CATEGORY_META,
  type ArticleCategory,
  type ArticleRecord,
  type ArticleStatus,
  type SubscriberItem,
} from '../types/news';

type StudioTab = 'articles' | 'composer' | 'subscribers';

function createEmptyForm(): ArticleInputPayload {
  return {
    slug: '',
    title: '',
    excerpt: '',
    content: '',
    category: 'current',
    coverImage: MEDIA_PRESETS[0].src,
    coverCaption: '',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'Staff Correspondent',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: formatTodayLabel(),
  };
}

export default function StudioPage() {
  const { user, authReady, isAdmin, authError, signIn, logout } = useAuth();
  const [tab, setTab] = useState<StudioTab>('articles');
  const [articles, setArticles] = useState<ArticleRecord[]>([]);
  const [subscribers, setSubscribers] = useState<SubscriberItem[]>([]);
  const [counts, setCounts] = useState({ published: 0, drafts: 0, subscribers: 0 });
  const [editionSynced, setEditionSynced] = useState(true);
  const [loading, setLoading] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Composer state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ArticleInputPayload>(createEmptyForm);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [previewFailed, setPreviewFailed] = useState(false);

  const loadNewsroomData = useCallback(async () => {
    setLoading(true);
    setErrorMessage('');
    try {
      const [list, countStats, synced] = await Promise.all([
        fetchAllArticlesForAdmin(80),
        fetchNewsroomCounts(),
        getEditionSyncedStatus(),
      ]);
      setArticles(list);
      setCounts(countStats);
      setEditionSynced(synced);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to load newsroom data.');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadSubscribers = useCallback(async () => {
    try {
      const subs = await fetchSubscribersForAdmin();
      setSubscribers(subs);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to load subscribers.');
    }
  }, []);

  useEffect(() => {
    if (authReady && isAdmin) {
      loadNewsroomData();
    }
  }, [authReady, isAdmin, loadNewsroomData]);

  useEffect(() => {
    if (authReady && isAdmin && tab === 'subscribers') {
      loadSubscribers();
    }
  }, [authReady, isAdmin, tab, loadSubscribers]);

  const handleStartNew = () => {
    setEditingId(null);
    setSlugTouched(false);
    setForm(createEmptyForm());
    setPreviewFailed(false);
    setErrorMessage('');
    setStatusMessage('');
    setTab('composer');
  };

  const handleStartEdit = (article: ArticleRecord) => {
    setEditingId(article.id);
    setSlugTouched(true);
    setForm({
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      content: article.content,
      category: article.category,
      coverImage: resolveCoverImage(article.coverImage),
      coverCaption: article.coverCaption,
      authorName: article.authorName,
      authorRole: article.authorRole,
      readTimeMinutes: article.readTimeMinutes,
      status: article.status,
      isTrending: article.isTrending,
      isFeatured: article.isFeatured,
      publishedDateLabel: article.publishedDateLabel,
    });
    setPreviewFailed(false);
    setErrorMessage('');
    setStatusMessage('');
    setTab('composer');
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMessage('');
    setStatusMessage('');

    const payload: ArticleInputPayload = {
      ...form,
      readTimeMinutes: estimateReadTime(form.content),
    };

    try {
      if (editingId) {
        await updateArticle(editingId, payload);
        setStatusMessage('Article updated.');
      } else {
        await createArticle(payload);
        setStatusMessage('Article saved.');
      }
      await loadNewsroomData();
      setEditingId(null);
      setTab('articles');
    } catch (err) {
      const raw = err instanceof Error ? err.message : 'Unable to save article.';
      try {
        const parsed = JSON.parse(raw);
        setErrorMessage(parsed.error || raw);
      } catch {
        setErrorMessage(raw);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSyncEdition = async () => {
    setSeeding(true);
    setErrorMessage('');
    setStatusMessage('');
    try {
      const count = await syncLatestLiveEdition();
      setStatusMessage(`Synced all ${count} latest stories across 11 desks and cleaned up legacy entries.`);
      await loadNewsroomData();
    } catch (err) {
      const raw = err instanceof Error ? err.message : 'Failed to sync the latest edition.';
      try {
        const parsed = JSON.parse(raw);
        setErrorMessage(parsed.error || raw);
      } catch {
        setErrorMessage(raw);
      }
    } finally {
      setSeeding(false);
    }
  };

  const handleToggleStatus = async (article: ArticleRecord) => {
    const next: ArticleStatus = article.status === 'published' ? 'draft' : 'published';
    try {
      await toggleArticleStatus(article.id, next);
      await loadNewsroomData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to update status.');
    }
  };

  const handleToggleTrending = async (article: ArticleRecord) => {
    try {
      await toggleArticleFlags(article.id, !article.isTrending, article.isFeatured);
      await loadNewsroomData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to update flag.');
    }
  };

  const handleToggleFeatured = async (article: ArticleRecord) => {
    try {
      await toggleArticleFlags(article.id, article.isTrending, !article.isFeatured);
      await loadNewsroomData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to update featured status.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteArticle(id);
      setConfirmDeleteId(null);
      setStatusMessage('Article deleted.');
      await loadNewsroomData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to delete article.');
    }
  };

  const handleDeleteSubscriber = async (id: string) => {
    try {
      await deleteSubscriber(id);
      setSubscribers((prev) => prev.filter((s) => s.id !== id));
      setCounts((prev) => ({ ...prev, subscribers: Math.max(0, prev.subscribers - 1) }));
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to remove subscriber.');
    }
  };

  if (!authReady) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center text-sm text-[#6f6b64]">
        Initializing newsroom...
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <SeoHead path="/studio" />
        <section className="max-w-xl mx-auto px-4 py-20">
          <div className="bg-white border border-[#e5e2dc] rounded-lg p-10 text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-[#6f6b64] mb-2">
              BuzyIndia Editorial
            </p>
            <h1 className="font-serif text-3xl font-bold text-[#141413] mb-3">
              Newsroom Studio
            </h1>
            <p className="text-sm text-[#52524e] leading-relaxed mb-7">
              Sign in with your verified Google editor account to write, edit, publish across all 11 desks, and manage morning briefing subscribers.
            </p>
            {authError && (
              <p role="alert" className="text-xs text-[#b91c1c] mb-4">{authError}</p>
            )}
            <button
              type="button"
              onClick={signIn}
              className="px-6 py-3 bg-[#1e3a8a] hover:bg-[#172e6d] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
            >
              Sign In with Google
            </button>
          </div>
        </section>
      </>
    );
  }

  if (!isAdmin) {
    return (
      <>
        <SeoHead path="/studio" />
        <section className="max-w-xl mx-auto px-4 py-20">
          <div className="bg-white border border-[#e5e2dc] rounded-lg p-10 text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-[#b91c1c] mb-2">
              Editor Access Required
            </p>
            <h1 className="font-serif text-2xl font-bold text-[#141413] mb-3">
              Signed in as {user.email}
            </h1>
            <p className="text-sm text-[#52524e] leading-relaxed mb-7">
              This account is enabled for saved reading lists. Editorial publishing is restricted to BuzyIndia editors.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/saved"
                className="px-5 py-2.5 bg-[#1e3a8a] text-white text-sm font-semibold rounded-md"
              >
                Open Reading List
              </Link>
              <button
                type="button"
                onClick={logout}
                className="px-5 py-2.5 border border-[#d6d2c9] text-sm font-semibold text-[#141413] rounded-md cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead path="/studio" />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[75vh]">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#141413] mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#6f6b64] mb-1">
              Editorial Publishing Console
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#141413]">
              BuzyIndia Newsroom
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleStartNew}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1e3a8a] hover:bg-[#172e6d] text-white text-sm font-semibold rounded-md whitespace-nowrap cursor-pointer"
            >
              <Plus size={16} />
              New Article
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#d6d2c9] bg-white hover:bg-[#f4f2ec] text-sm font-medium text-[#141413] rounded-md whitespace-nowrap cursor-pointer"
            >
              <LogOut size={15} />
              Sign Out
            </button>
          </div>
        </div>

        {/* KPI Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#e5e2dc] rounded-lg bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#e5e2dc] mb-8">
          <div className="p-5">
            <p className="text-xs text-[#6f6b64] mb-1">Published Stories</p>
            <p className="font-mono text-2xl font-semibold text-[#141413] tabular-nums">{counts.published}</p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#6f6b64] mb-1">Saved Drafts</p>
            <p className="font-mono text-2xl font-semibold text-[#141413] tabular-nums">{counts.drafts}</p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#6f6b64] mb-1">Newsletter Subscribers</p>
            <p className="font-mono text-2xl font-semibold text-[#141413] tabular-nums">{counts.subscribers}</p>
          </div>
        </div>

        {/* Latest Edition Sync Banner */}
        {!loading && !editionSynced && (
          <div className="mb-8 bg-white border border-[#1e3a8a]/30 rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-lg font-bold text-[#141413] mb-1">
                Sync Latest {SEED_ARTICLES.length}-Story Edition into Firestore
              </h2>
              <p className="text-sm text-[#52524e]">
                Publishes the latest December 31, 2026 stories alongside your archive across all 11 desks (Current Affairs, Financial, Politics, World, Sports, Lifestyle, Entertainment, Food, Health, Travel, and Blog).
              </p>
            </div>
            <button
              type="button"
              onClick={handleSyncEdition}
              disabled={seeding}
              className="px-5 py-2.5 bg-[#141413] hover:bg-[#292524] disabled:opacity-60 text-white text-sm font-semibold rounded-md whitespace-nowrap cursor-pointer shrink-0"
            >
              {seeding ? 'Syncing...' : `Sync Latest ${SEED_ARTICLES.length}-Story Edition`}
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="inline-flex items-center gap-1 p-1 bg-[#edeae3] rounded-lg mb-6">
          <button
            type="button"
            onClick={() => setTab('articles')}
            className={`px-4 py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors whitespace-nowrap ${
              tab === 'articles' ? 'bg-white text-[#141413] shadow-sm' : 'text-[#52524e] hover:text-[#141413]'
            }`}
          >
            All Articles
          </button>
          <button
            type="button"
            onClick={() => setTab('composer')}
            className={`px-4 py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors whitespace-nowrap ${
              tab === 'composer' ? 'bg-white text-[#141413] shadow-sm' : 'text-[#52524e] hover:text-[#141413]'
            }`}
          >
            {editingId ? 'Edit Article' : 'Compose'}
          </button>
          <button
            type="button"
            onClick={() => setTab('subscribers')}
            className={`px-4 py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors whitespace-nowrap ${
              tab === 'subscribers' ? 'bg-white text-[#141413] shadow-sm' : 'text-[#52524e] hover:text-[#141413]'
            }`}
          >
            Subscribers
          </button>
        </div>

        {statusMessage && (
          <div role="status" className="mb-6 p-3.5 rounded-md bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-900">
            {statusMessage}
          </div>
        )}
        {errorMessage && (
          <div role="alert" className="mb-6 p-3.5 rounded-md bg-red-50 border border-red-200 text-xs font-medium text-[#b91c1c]">
            {errorMessage}
          </div>
        )}

        {/* Tab: Articles Management Table */}
        {tab === 'articles' && (
          <div className="bg-white border border-[#e5e2dc] rounded-lg overflow-hidden">
            {loading ? (
              <div className="p-10 text-center text-sm text-[#6f6b64]">Loading articles...</div>
            ) : articles.length === 0 ? (
              <div className="p-12 text-center">
                <p className="font-serif text-xl font-bold text-[#141413] mb-2">No database articles yet</p>
                <p className="text-sm text-[#52524e] mb-5">
                  Compose your first story or sync the latest {SEED_ARTICLES.length}-story edition above.
                </p>
                <button
                  type="button"
                  onClick={handleStartNew}
                  className="px-5 py-2.5 bg-[#1e3a8a] text-white text-sm font-semibold rounded-md cursor-pointer"
                >
                  Write First Story
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#faf9f6] border-b border-[#e5e2dc] text-xs uppercase tracking-wider text-[#6f6b64]">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Headline</th>
                      <th className="py-3 px-4 font-semibold">Desk</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold">Placement</th>
                      <th className="py-3 px-4 font-semibold">Date</th>
                      <th className="py-3 px-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e2dc]">
                    {articles.map((art) => (
                      <tr key={art.id} className="hover:bg-[#faf9f6]/60">
                        <td className="py-3.5 px-4 max-w-sm">
                          <div className="flex items-center gap-3">
                            <img
                              src={resolveCoverImage(art.coverImage) || MEDIA_PRESETS[0].src}
                              alt=""
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                e.currentTarget.style.visibility = 'hidden';
                              }}
                              className="w-14 h-10 object-cover rounded border border-[#e5e2dc] bg-[#edeae3] shrink-0"
                            />
                            <div className="min-w-0">
                              <Link
                                to={`/article/${art.slug}`}
                                className="font-serif font-semibold text-[#141413] hover:text-[#1e3a8a] inline-flex items-center gap-1.5"
                              >
                                <span className="line-clamp-1">{art.title}</span>
                                <ExternalLink size={12} className="shrink-0 text-[#6f6b64]" />
                              </Link>
                              <p className="text-xs text-[#6f6b64] truncate mt-0.5">
                                {art.publishedDateLabel}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap text-xs font-medium">
                          <span className={CATEGORY_META[art.category].accentTextClass}>
                            {CATEGORY_META[art.category].shortLabel}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(art)}
                            className={`text-xs font-semibold underline underline-offset-4 cursor-pointer ${
                              art.status === 'published' ? 'text-[#14532d]' : 'text-[#78350f]'
                            }`}
                          >
                            {art.status === 'published' ? 'Published' : 'Draft'}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap text-xs space-x-3">
                          <button
                            type="button"
                            onClick={() => handleToggleTrending(art)}
                            className={`cursor-pointer ${
                              art.isTrending ? 'font-bold text-[#1e3a8a]' : 'text-[#6f6b64] hover:text-[#141413]'
                            }`}
                          >
                            {art.isTrending ? 'Trending: On' : 'Trending'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleFeatured(art)}
                            className={`cursor-pointer ${
                              art.isFeatured ? 'font-bold text-[#1e3a8a]' : 'text-[#6f6b64] hover:text-[#141413]'
                            }`}
                          >
                            {art.isFeatured ? 'Lead: On' : 'Set Lead'}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap font-mono text-xs text-[#52524e] tabular-nums">
                          {art.publishedDateLabel}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap text-right">
                          {confirmDeleteId === art.id ? (
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleDelete(art.id)}
                                className="px-2.5 py-1 text-xs font-semibold bg-[#b91c1c] text-white rounded cursor-pointer"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2.5 py-1 text-xs font-medium text-[#52524e] border border-[#d6d2c9] rounded cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => handleStartEdit(art)}
                                className="text-xs font-semibold text-[#1e3a8a] hover:underline inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Pencil size={13} />
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(art.id)}
                                className="text-xs font-medium text-[#6f6b64] hover:text-[#b91c1c] inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Trash2 size={13} />
                                Delete
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab: Composer */}
        {tab === 'composer' && (
          <form onSubmit={handleSave} className="bg-white border border-[#e5e2dc] rounded-lg p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[#e5e2dc] pb-4">
              <h2 className="font-serif text-2xl font-bold text-[#141413]">
                {editingId ? 'Edit Story' : 'Write New News Report or Blog Post'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setTab('articles');
                  }}
                  className="text-xs font-semibold text-[#6f6b64] hover:text-[#141413] cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 space-y-5">
                <div>
                  <label htmlFor="art-title" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Headline *
                  </label>
                  <input
                    id="art-title"
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => {
                      const nextTitle = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        title: nextTitle,
                        slug: slugTouched ? prev.slug : slugify(nextTitle),
                      }));
                    }}
                    placeholder="Write a crisp, factual headline..."
                    className="w-full px-4 py-3 border border-[#d6d2c9] rounded-md text-base font-serif text-[#141413] focus:outline-none focus:border-[#1e3a8a]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="art-slug" className="block text-xs font-semibold text-[#141413] mb-1.5">
                      URL Slug *
                    </label>
                    <input
                      id="art-slug"
                      type="text"
                      required
                      value={form.slug}
                      onChange={(e) => {
                        setSlugTouched(true);
                        setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }));
                      }}
                      placeholder="headline-url-slug"
                      className="w-full px-3.5 py-2.5 border border-[#d6d2c9] rounded-md font-mono text-xs text-[#141413] focus:outline-none focus:border-[#1e3a8a]"
                    />
                  </div>
                  <div>
                    <label htmlFor="art-category" className="block text-xs font-semibold text-[#141413] mb-1.5">
                      Section Desk *
                    </label>
                    <select
                      id="art-category"
                      value={form.category}
                      onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value as ArticleCategory }))}
                      className="w-full px-3.5 py-2.5 border border-[#d6d2c9] rounded-md text-sm bg-white text-[#141413] focus:outline-none focus:border-[#1e3a8a]"
                    >
                      {ALL_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {CATEGORY_META[c].label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="art-excerpt" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Summary Deck (used on cards &amp; SEO description) *
                  </label>
                  <textarea
                    id="art-excerpt"
                    rows={2}
                    required
                    value={form.excerpt}
                    onChange={(e) => setForm((prev) => ({ ...prev, excerpt: e.target.value }))}
                    placeholder="One or two crisp sentences summarizing the key story..."
                    className="w-full px-4 py-2.5 border border-[#d6d2c9] rounded-md text-sm text-[#141413] focus:outline-none focus:border-[#1e3a8a]"
                  />
                </div>

                <div>
                  <label htmlFor="art-content" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Full Article Body (separate paragraphs with a blank line) *
                  </label>
                  <textarea
                    id="art-content"
                    rows={12}
                    required
                    value={form.content}
                    onChange={(e) => setForm((prev) => ({ ...prev, content: e.target.value }))}
                    placeholder="Write the full report or blog essay here..."
                    className="w-full px-4 py-3 border border-[#d6d2c9] rounded-md text-sm leading-relaxed text-[#141413] focus:outline-none focus:border-[#1e3a8a]"
                  />
                  <p className="text-xs text-[#6f6b64] mt-1 font-mono">
                    Est. read time: {estimateReadTime(form.content)} min
                  </p>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-5">
                <div className="bg-[#faf9f6] border border-[#e5e2dc] rounded-lg p-5 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#141413]">
                    Publication Controls
                  </h3>

                  <div>
                    <label htmlFor="art-status" className="block text-xs font-semibold text-[#141413] mb-1">
                      Status
                    </label>
                    <select
                      id="art-status"
                      value={form.status}
                      onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as ArticleStatus }))}
                      className="w-full px-3 py-2 border border-[#d6d2c9] rounded-md text-sm bg-white"
                    >
                      <option value="published">Published (Live)</option>
                      <option value="draft">Draft (Private)</option>
                    </select>
                  </div>

                  <div className="space-y-2 pt-1">
                    <label className="flex items-center gap-2.5 text-sm text-[#141413] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.isTrending}
                        onChange={(e) => setForm((prev) => ({ ...prev, isTrending: e.target.checked }))}
                        className="rounded border-[#d6d2c9]"
                      />
                      Show in Top Headlines Strip
                    </label>
                    <label className="flex items-center gap-2.5 text-sm text-[#141413] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.isFeatured}
                        onChange={(e) => setForm((prev) => ({ ...prev, isFeatured: e.target.checked }))}
                        className="rounded border-[#d6d2c9]"
                      />
                      Feature as Lead Story
                    </label>
                  </div>

                  <div>
                    <label htmlFor="art-date" className="block text-xs font-semibold text-[#141413] mb-1">
                      Display Date
                    </label>
                    <input
                      id="art-date"
                      type="text"
                      value={form.publishedDateLabel}
                      onChange={(e) => setForm((prev) => ({ ...prev, publishedDateLabel: e.target.value }))}
                      className="w-full px-3 py-2 border border-[#d6d2c9] rounded-md text-xs font-mono bg-white"
                    />
                  </div>
                </div>

                <div className="bg-[#faf9f6] border border-[#e5e2dc] rounded-lg p-5 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#141413]">
                    Byline &amp; Cover Photo
                  </h3>

                  <div>
                    <label htmlFor="art-author" className="block text-xs font-semibold text-[#141413] mb-1">
                      Author Name *
                    </label>
                    <input
                      id="art-author"
                      type="text"
                      required
                      value={form.authorName}
                      onChange={(e) => setForm((prev) => ({ ...prev, authorName: e.target.value }))}
                      className="w-full px-3 py-2 border border-[#d6d2c9] rounded-md text-sm bg-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="art-role" className="block text-xs font-semibold text-[#141413] mb-1">
                      Desk / Role
                    </label>
                    <input
                      id="art-role"
                      type="text"
                      value={form.authorRole}
                      onChange={(e) => setForm((prev) => ({ ...prev, authorRole: e.target.value }))}
                      className="w-full px-3 py-2 border border-[#d6d2c9] rounded-md text-sm bg-white"
                    />
                  </div>

                  {/* Live Cover Photo Preview */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-semibold text-[#141413]">Cover Photo Preview</span>
                      {form.coverImage && (
                        <button
                          type="button"
                          onClick={() => {
                            setForm((prev) => ({ ...prev, coverImage: '' }));
                            setPreviewFailed(false);
                          }}
                          className="text-[11px] font-medium text-[#b91c1c] hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <div className="aspect-[16/9] rounded-md overflow-hidden border border-[#d6d2c9] bg-[#edeae3] flex items-center justify-center">
                      {form.coverImage && !previewFailed ? (
                        <img
                          src={resolveCoverImage(form.coverImage)}
                          alt="Cover preview"
                          referrerPolicy="no-referrer"
                          onError={() => setPreviewFailed(true)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <p className="text-xs text-[#6f6b64] px-4 text-center">
                          {previewFailed
                            ? 'Image URL could not load. Use a direct https:// image link or pick a photo below.'
                            : 'No cover photo selected'}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Visual Photo Gallery Picker */}
                  <div>
                    <p className="text-xs font-semibold text-[#141413] mb-2">
                      Choose from Photo Library
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {MEDIA_PRESETS.map((p) => {
                        const isSelected = resolveCoverImage(form.coverImage) === p.src;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              setForm((prev) => ({ ...prev, coverImage: p.src }));
                              setPreviewFailed(false);
                            }}
                            title={p.label}
                            className={`group relative rounded overflow-hidden border-2 transition-all cursor-pointer text-left ${
                              isSelected
                                ? 'border-[#1e3a8a] ring-2 ring-[#1e3a8a]/20'
                                : 'border-[#e5e2dc] hover:border-[#8a867e]'
                            }`}
                          >
                            <img
                              src={p.src}
                              alt={p.label}
                              className="w-full h-14 object-cover"
                            />
                            <span className="block px-1 py-0.5 text-[10px] leading-tight text-[#141413] bg-white truncate">
                              {p.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="art-image-url" className="block text-xs font-semibold text-[#141413] mb-1">
                      Or Paste Custom Image URL (HTTPS)
                    </label>
                    <input
                      id="art-image-url"
                      type="text"
                      value={form.coverImage}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, coverImage: e.target.value }));
                        setPreviewFailed(false);
                      }}
                      placeholder="https://example.com/photo.jpg"
                      className="w-full px-3 py-2 border border-[#d6d2c9] rounded-md text-xs font-mono bg-white"
                    />
                    <p className="text-[11px] text-[#6f6b64] mt-1">
                      Paste a direct image link ending in .jpg, .png, or .webp, or click any photo above.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="art-caption" className="block text-xs font-semibold text-[#141413] mb-1">
                      Photo Caption
                    </label>
                    <input
                      id="art-caption"
                      type="text"
                      value={form.coverCaption}
                      onChange={(e) => setForm((prev) => ({ ...prev, coverCaption: e.target.value }))}
                      placeholder="Short editorial caption..."
                      className="w-full px-3 py-2 border border-[#d6d2c9] rounded-md text-xs bg-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-3 bg-[#1e3a8a] hover:bg-[#172e6d] disabled:opacity-60 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
                >
                  {saving ? 'Saving...' : editingId ? 'Update Article' : form.status === 'published' ? 'Publish Article' : 'Save Draft'}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Tab: Subscribers */}
        {tab === 'subscribers' && (
          <div className="bg-white border border-[#e5e2dc] rounded-lg overflow-hidden">
            <div className="p-5 border-b border-[#e5e2dc] flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-[#141413]">
                Morning Briefing Subscribers
              </h2>
              <span className="font-mono text-xs text-[#6f6b64] tabular-nums">
                {subscribers.length} shown
              </span>
            </div>
            {subscribers.length === 0 ? (
              <div className="p-10 text-center text-sm text-[#6f6b64]">
                No subscribers yet. Readers can subscribe from the footer briefing bar.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#faf9f6] border-b border-[#e5e2dc] text-xs uppercase tracking-wider text-[#6f6b64]">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Email</th>
                      <th className="py-3 px-4 font-semibold">Joined</th>
                      <th className="py-3 px-4 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e2dc]">
                    {subscribers.map((sub) => (
                      <tr key={sub.id}>
                        <td className="py-3 px-4 font-mono text-xs text-[#141413]">{sub.email}</td>
                        <td className="py-3 px-4 font-mono text-xs text-[#6f6b64] tabular-nums">
                          {new Date(sub.createdAtMs).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteSubscriber(sub.id)}
                            className="text-xs text-[#6f6b64] hover:text-[#b91c1c] cursor-pointer"
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </section>
    </>
  );
}
