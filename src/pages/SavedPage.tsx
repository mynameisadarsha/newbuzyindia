import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useAuth } from '../contexts/AuthContext';
import { fetchUserBookmarks, removeBookmark } from '../lib/newsService';
import { CATEGORY_META, type BookmarkItem } from '../types/news';

export default function SavedPage() {
  const { user, authReady, signIn } = useAuth();
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authReady || !user) {
      setBookmarks([]);
      return;
    }
    let mounted = true;
    setLoading(true);
    fetchUserBookmarks(user.uid)
      .then((items) => {
        if (mounted) setBookmarks(items);
      })
      .catch(() => {
        if (mounted) setBookmarks([]);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [authReady, user]);

  const handleRemove = async (articleId: string) => {
    if (!user) return;
    await removeBookmark(user.uid, articleId);
    setBookmarks((prev) => prev.filter((b) => b.articleId !== articleId));
  };

  return (
    <>
      <SeoHead path="/saved" />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 min-h-[60vh]">
        <div className="border-b border-[#141413] pb-5 mb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#6f6b64] mb-1">
            Reader Library
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#141413]">
            Saved Reading List
          </h1>
        </div>

        {!authReady ? (
          <p className="text-sm text-[#6f6b64]">Checking account...</p>
        ) : !user ? (
          <div className="bg-white border border-[#e5e2dc] rounded-lg p-10 text-center">
            <h2 className="font-serif text-xl font-bold text-[#141413] mb-2">
              Sign in to access your saved articles
            </h2>
            <p className="text-sm text-[#52524e] mb-6 max-w-md mx-auto">
              Bookmark news reports and essays from any device with your Google account.
            </p>
            <button
              type="button"
              onClick={signIn}
              className="px-6 py-2.5 bg-[#1e3a8a] text-white text-sm font-semibold rounded-md cursor-pointer"
            >
              Sign In with Google
            </button>
          </div>
        ) : loading ? (
          <p className="text-sm text-[#6f6b64]">Loading your reading list...</p>
        ) : bookmarks.length === 0 ? (
          <div className="bg-white border border-[#e5e2dc] rounded-lg p-10 text-center">
            <p className="font-serif text-xl font-bold text-[#141413] mb-2">
              Your reading list is empty
            </p>
            <p className="text-sm text-[#52524e] mb-6">
              Click Save on any report or blog essay to keep it here for later.
            </p>
            <Link
              to="/"
              className="inline-flex px-5 py-2.5 bg-[#1e3a8a] text-white text-sm font-semibold rounded-md"
            >
              Browse Front Page
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-[#e5e2dc] rounded-lg divide-y divide-[#e5e2dc]">
            {bookmarks.map((item) => (
              <div key={item.articleId} className="p-5 flex items-center justify-between gap-4">
                <Link to={`/article/${item.slug}`} className="group min-w-0">
                  <p className={`text-xs font-semibold mb-1 ${CATEGORY_META[item.category].accentTextClass}`}>
                    {CATEGORY_META[item.category].label}
                  </p>
                  <h2 className="font-serif text-lg font-bold text-[#141413] group-hover:text-[#1e3a8a] truncate">
                    {item.title}
                  </h2>
                </Link>
                <button
                  type="button"
                  onClick={() => handleRemove(item.articleId)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#6f6b64] hover:text-[#b91c1c] border border-[#e5e2dc] rounded-md shrink-0 cursor-pointer"
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
