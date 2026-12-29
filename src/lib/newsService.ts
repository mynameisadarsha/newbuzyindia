import {
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import {
  ALL_CATEGORIES,
  EDITION_VERSION,
  FIELD_LIMITS,
  type ArticleCategory,
  type ArticleComment,
  type ArticleRecord,
  type ArticleStatus,
  type BookmarkItem,
  type SubscriberItem,
} from '../types/news';
import { LEGACY_SEED_IDS, SEED_ARTICLES } from '../data/seedArticles';

function toMillis(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (typeof val === 'number') return val;
  return Date.now();
}

export function slugify(input: string): string {
  const clean = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return clean.slice(0, FIELD_LIMITS.SLUG_MAX);
}

export function formatTodayLabel(): string {
  return new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function estimateReadTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.min(60, Math.ceil(words / 190)));
}

function isValidCategoryValue(val: unknown): val is ArticleCategory {
  return typeof val === 'string' && ALL_CATEGORIES.includes(val as ArticleCategory);
}

function mapDocToArticle(id: string, data: Record<string, unknown>): ArticleRecord | null {
  if (!isValidCategoryValue(data.category)) {
    return null;
  }
  return {
    id,
    slug: String(data.slug || id),
    title: String(data.title || ''),
    excerpt: String(data.excerpt || ''),
    content: String(data.content || ''),
    category: data.category,
    coverImage: String(data.coverImage || ''),
    coverCaption: String(data.coverCaption || ''),
    authorName: String(data.authorName || 'BuzyIndia Desk'),
    authorRole: String(data.authorRole || ''),
    authorId: String(data.authorId || ''),
    readTimeMinutes: Number(data.readTimeMinutes || 3),
    status: (data.status as ArticleStatus) || 'published',
    isTrending: Boolean(data.isTrending),
    isFeatured: Boolean(data.isFeatured),
    publishedDateLabel: String(data.publishedDateLabel || ''),
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

export function mergeWithSeedArticles(liveDocs: ArticleRecord[], category?: ArticleCategory): ArticleRecord[] {
  const liveSlugs = new Set(liveDocs.map((d) => d.slug));
  const seedPool = SEED_ARTICLES.filter((s) => !liveSlugs.has(s.slug));
  const combined = [...liveDocs, ...seedPool].sort((a, b) => b.createdAtMs - a.createdAtMs);
  if (category) {
    return combined.filter((a) => a.category === category);
  }
  return combined;
}

export async function fetchPublishedArticles(
  category?: ArticleCategory,
  maxItems = 50
): Promise<ArticleRecord[]> {
  const path = 'articles';
  try {
    const constraints = [where('status', '==', 'published')];
    if (category) {
      constraints.push(where('category', '==', category));
    }
    const q = query(collection(db, path), ...constraints, limit(maxItems));
    const snap = await getDocs(q);
    const items = snap.docs
      .map((d) => mapDocToArticle(d.id, d.data() as Record<string, unknown>))
      .filter((item): item is ArticleRecord => item !== null);
    return items.sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllArticlesForAdmin(maxItems = 80): Promise<ArticleRecord[]> {
  const path = 'articles';
  try {
    const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapDocToArticle(d.id, d.data() as Record<string, unknown>))
      .filter((item): item is ArticleRecord => item !== null);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchArticleBySlug(
  slug: string,
  includeDraft = false
): Promise<ArticleRecord | null> {
  const path = 'articles';
  try {
    const constraints = [where('slug', '==', slug)];
    if (!includeDraft) {
      constraints.push(where('status', '==', 'published'));
    }
    const q = query(collection(db, path), ...constraints, limit(1));
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const d = snap.docs[0];
    return mapDocToArticle(d.id, d.data() as Record<string, unknown>);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export interface ArticleInputPayload {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: ArticleCategory;
  coverImage: string;
  coverCaption: string;
  authorName: string;
  authorRole: string;
  readTimeMinutes: number;
  status: ArticleStatus;
  isTrending: boolean;
  isFeatured: boolean;
  publishedDateLabel: string;
}

export function validateArticlePayload(input: ArticleInputPayload): string | null {
  const slug = input.slug.trim();
  if (slug.length < FIELD_LIMITS.SLUG_MIN || slug.length > FIELD_LIMITS.SLUG_MAX || !FIELD_LIMITS.SLUG_PATTERN.test(slug)) {
    return 'Slug must be 3–140 lowercase letters, numbers, or hyphens.';
  }
  const title = input.title.trim();
  if (title.length < FIELD_LIMITS.TITLE_MIN || title.length > FIELD_LIMITS.TITLE_MAX) {
    return 'Headline must be between 5 and 160 characters.';
  }
  const excerpt = input.excerpt.trim();
  if (excerpt.length < FIELD_LIMITS.EXCERPT_MIN || excerpt.length > FIELD_LIMITS.EXCERPT_MAX) {
    return 'Summary deck must be between 10 and 360 characters.';
  }
  const content = input.content.trim();
  if (content.length < FIELD_LIMITS.CONTENT_MIN || content.length > FIELD_LIMITS.CONTENT_MAX) {
    return 'Article body must be between 20 and 40,000 characters.';
  }
  const cover = input.coverImage.trim();
  if (cover.length > FIELD_LIMITS.IMAGE_MAX) {
    return 'Cover image URL must be 600 characters or fewer.';
  }
  if (cover && !cover.startsWith('https://') && !(cover.startsWith('/') && !cover.startsWith('//'))) {
    return 'Cover image must be a valid https:// URL or bundled local asset path.';
  }
  const author = input.authorName.trim();
  if (author.length < FIELD_LIMITS.AUTHOR_MIN || author.length > FIELD_LIMITS.AUTHOR_MAX) {
    return 'Author name must be between 2 and 80 characters.';
  }
  return null;
}

export async function createArticle(input: ArticleInputPayload): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('You must sign in as an editor to publish.');
  const validationError = validateArticlePayload(input);
  if (validationError) throw new Error(validationError);

  const safeSlug = input.slug.trim();
  const id = `${safeSlug.slice(0, 72)}-${Date.now().toString(36)}`.replace(/[^a-zA-Z0-9_-]/g, '');
  const path = `articles/${id}`;

  try {
    await setDoc(doc(db, 'articles', id), {
      slug: safeSlug,
      title: input.title.trim().slice(0, FIELD_LIMITS.TITLE_MAX),
      excerpt: input.excerpt.trim().slice(0, FIELD_LIMITS.EXCERPT_MAX),
      content: input.content.trim().slice(0, FIELD_LIMITS.CONTENT_MAX),
      category: input.category,
      coverImage: input.coverImage.trim().slice(0, FIELD_LIMITS.IMAGE_MAX),
      coverCaption: input.coverCaption.trim().slice(0, FIELD_LIMITS.CAPTION_MAX),
      authorName: input.authorName.trim().slice(0, FIELD_LIMITS.AUTHOR_MAX),
      authorRole: input.authorRole.trim().slice(0, FIELD_LIMITS.ROLE_MAX),
      authorId: uid,
      readTimeMinutes: Math.max(1, Math.min(60, Math.round(input.readTimeMinutes || 3))),
      status: input.status,
      isTrending: Boolean(input.isTrending),
      isFeatured: Boolean(input.isFeatured),
      publishedDateLabel: (input.publishedDateLabel.trim() || formatTodayLabel()).slice(0, FIELD_LIMITS.DATE_LABEL_MAX),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateArticle(id: string, input: ArticleInputPayload): Promise<void> {
  const validationError = validateArticlePayload(input);
  if (validationError) throw new Error(validationError);

  const path = `articles/${id}`;
  try {
    await updateDoc(doc(db, 'articles', id), {
      slug: input.slug.trim().slice(0, FIELD_LIMITS.SLUG_MAX),
      title: input.title.trim().slice(0, FIELD_LIMITS.TITLE_MAX),
      excerpt: input.excerpt.trim().slice(0, FIELD_LIMITS.EXCERPT_MAX),
      content: input.content.trim().slice(0, FIELD_LIMITS.CONTENT_MAX),
      category: input.category,
      coverImage: input.coverImage.trim().slice(0, FIELD_LIMITS.IMAGE_MAX),
      coverCaption: input.coverCaption.trim().slice(0, FIELD_LIMITS.CAPTION_MAX),
      authorName: input.authorName.trim().slice(0, FIELD_LIMITS.AUTHOR_MAX),
      authorRole: input.authorRole.trim().slice(0, FIELD_LIMITS.ROLE_MAX),
      readTimeMinutes: Math.max(1, Math.min(60, Math.round(input.readTimeMinutes || 3))),
      status: input.status,
      isTrending: Boolean(input.isTrending),
      isFeatured: Boolean(input.isFeatured),
      publishedDateLabel: (input.publishedDateLabel.trim() || formatTodayLabel()).slice(0, FIELD_LIMITS.DATE_LABEL_MAX),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function toggleArticleStatus(id: string, nextStatus: ArticleStatus): Promise<void> {
  const path = `articles/${id}`;
  try {
    await updateDoc(doc(db, 'articles', id), {
      status: nextStatus,
      publishedDateLabel: formatTodayLabel(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function toggleArticleFlags(
  id: string,
  isTrending: boolean,
  isFeatured: boolean
): Promise<void> {
  const path = `articles/${id}`;
  try {
    await updateDoc(doc(db, 'articles', id), {
      isTrending,
      isFeatured,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteArticle(id: string): Promise<void> {
  const path = `articles/${id}`;
  try {
    await deleteDoc(doc(db, 'articles', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function getEditionSyncedStatus(): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, 'meta', 'newsroom'));
    return snap.exists() && snap.data()?.editionVersion === EDITION_VERSION;
  } catch {
    return false;
  }
}

export async function syncLatestLiveEdition(): Promise<number> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin sign-in required.');
  const path = 'articles';
  try {
    // Load existing article IDs once so updates preserve immutable createdAt & authorId fields
    const existingSnap = await getDocs(collection(db, 'articles'));
    const existingIds = new Set(existingSnap.docs.map((d) => d.id));

    const batch = writeBatch(db);
    // Clean up legacy v1 breaking-news seed docs if they exist
    for (const legacyId of LEGACY_SEED_IDS) {
      if (existingIds.has(legacyId)) {
        batch.delete(doc(db, 'articles', legacyId));
      }
    }
    // Create missing articles or update existing ones across all 11 desks
    for (const item of SEED_ARTICLES) {
      const ref = doc(db, 'articles', item.id);
      if (existingIds.has(item.id)) {
        batch.update(ref, {
          slug: item.slug,
          title: item.title,
          excerpt: item.excerpt,
          content: item.content,
          category: item.category,
          coverImage: item.coverImage,
          coverCaption: item.coverCaption,
          authorName: item.authorName,
          authorRole: item.authorRole,
          readTimeMinutes: item.readTimeMinutes,
          status: item.status,
          isTrending: item.isTrending,
          isFeatured: item.isFeatured,
          publishedDateLabel: item.publishedDateLabel,
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(ref, {
          slug: item.slug,
          title: item.title,
          excerpt: item.excerpt,
          content: item.content,
          category: item.category,
          coverImage: item.coverImage,
          coverCaption: item.coverCaption,
          authorName: item.authorName,
          authorRole: item.authorRole,
          authorId: uid,
          readTimeMinutes: item.readTimeMinutes,
          status: item.status,
          isTrending: item.isTrending,
          isFeatured: item.isFeatured,
          publishedDateLabel: item.publishedDateLabel,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
    batch.set(doc(db, 'meta', 'newsroom'), {
      starterSeeded: true,
      editionVersion: EDITION_VERSION,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
    return SEED_ARTICLES.length;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchNewsroomCounts(): Promise<{
  published: number;
  drafts: number;
  subscribers: number;
}> {
  try {
    const [pubSnap, draftSnap, subSnap] = await Promise.all([
      getCountFromServer(query(collection(db, 'articles'), where('status', '==', 'published'))),
      getCountFromServer(query(collection(db, 'articles'), where('status', '==', 'draft'))),
      getCountFromServer(collection(db, 'newsletter_subscribers')),
    ]);
    return {
      published: pubSnap.data().count,
      drafts: draftSnap.data().count,
      subscribers: subSnap.data().count,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'articles');
  }
}

// Comments
export async function fetchArticleComments(articleId: string): Promise<ArticleComment[]> {
  const path = `articles/${articleId}/comments`;
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        id: d.id,
        articleId: String(data.articleId || articleId),
        authorId: String(data.authorId || ''),
        authorName: String(data.authorName || 'Reader'),
        body: String(data.body || ''),
        createdAtMs: toMillis(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function postArticleComment(articleId: string, body: string): Promise<string> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Please sign in with a verified Google account to comment.');
  }
  const clean = body.trim();
  if (clean.length < FIELD_LIMITS.COMMENT_MIN || clean.length > FIELD_LIMITS.COMMENT_MAX) {
    throw new Error('Comment must be between 2 and 1,200 characters.');
  }
  const id = `c-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const path = `articles/${articleId}/comments/${id}`;
  try {
    await setDoc(doc(db, 'articles', articleId, 'comments', id), {
      articleId,
      authorId: user.uid,
      authorName: (user.displayName || 'Reader').slice(0, FIELD_LIMITS.AUTHOR_MAX),
      body: clean,
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteArticleComment(articleId: string, commentId: string): Promise<void> {
  const path = `articles/${articleId}/comments/${commentId}`;
  try {
    await deleteDoc(doc(db, 'articles', articleId, 'comments', commentId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Bookmarks
export async function fetchUserBookmarks(userId: string): Promise<BookmarkItem[]> {
  const path = `users/${userId}/bookmarks`;
  try {
    const q = query(collection(db, path), where('userId', '==', userId), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data() as Record<string, unknown>;
        const cat = isValidCategoryValue(data.category) ? data.category : 'current';
        return {
          userId: String(data.userId || userId),
          articleId: String(data.articleId || d.id),
          slug: String(data.slug || ''),
          title: String(data.title || ''),
          category: cat,
          createdAtMs: toMillis(data.createdAt),
        };
      })
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveBookmark(article: ArticleRecord): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Please sign in with Google to save articles.');
  }
  const path = `users/${user.uid}/bookmarks/${article.id}`;
  try {
    await setDoc(doc(db, 'users', user.uid, 'bookmarks', article.id), {
      userId: user.uid,
      articleId: article.id,
      slug: article.slug.slice(0, FIELD_LIMITS.SLUG_MAX),
      title: article.title.slice(0, FIELD_LIMITS.TITLE_MAX),
      category: article.category,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeBookmark(userId: string, articleId: string): Promise<void> {
  const path = `users/${userId}/bookmarks/${articleId}`;
  try {
    await deleteDoc(doc(db, 'users', userId, 'bookmarks', articleId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Newsletter
export async function subscribeNewsletter(email: string): Promise<void> {
  const clean = email.trim().toLowerCase();
  if (
    clean.length < FIELD_LIMITS.EMAIL_MIN ||
    clean.length > FIELD_LIMITS.EMAIL_MAX ||
    !FIELD_LIMITS.EMAIL_PATTERN.test(clean)
  ) {
    throw new Error('Please enter a valid email address.');
  }
  const id = `sub-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const path = `newsletter_subscribers/${id}`;
  try {
    await setDoc(doc(db, 'newsletter_subscribers', id), {
      email: clean,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchSubscribersForAdmin(): Promise<SubscriberItem[]> {
  const path = 'newsletter_subscribers';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        id: d.id,
        email: String(data.email || ''),
        createdAtMs: toMillis(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteSubscriber(id: string): Promise<void> {
  const path = `newsletter_subscribers/${id}`;
  try {
    await deleteDoc(doc(db, 'newsletter_subscribers', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
