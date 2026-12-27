type ApiRequest = {
  method?: string;
};

type ApiResponse = {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  send: (body: string) => void;
};

interface FirestoreValue {
  stringValue?: string;
  timestampValue?: string;
}

interface FirestoreRunQueryRow {
  document?: {
    fields?: Record<string, FirestoreValue | undefined>;
  };
}

interface NewsItem {
  slug: string;
  title: string;
  publishedAt: string;
}

const SITE_URL = 'https://www.buzyindia.com';
const PUBLICATION_NAME = 'BuzyIndia';
const PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'gen-lang-client-0572065067';
const DATABASE_ID =
  process.env.FIREBASE_DATABASE_ID || 'ai-studio-buzyindiabusines-34fa05a8-5f89-4963-90e6-a957cfbb4cc5';

const VALID_CATEGORIES = new Set([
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
]);
const SLUG_PATTERN = /^[a-z0-9-]+$/;
const FORTY_EIGHT_HOURS_MS = 48 * 60 * 60 * 1000;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function fetchRecentNewsArticles(): Promise<NewsItem[]> {
  const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    PROJECT_ID
  )}/databases/${encodeURIComponent(DATABASE_ID)}/documents:runQuery`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'articles' }],
        where: {
          fieldFilter: {
            field: { fieldPath: 'status' },
            op: 'EQUAL',
            value: { stringValue: 'published' },
          },
        },
        select: {
          fields: [
            { fieldPath: 'slug' },
            { fieldPath: 'title' },
            { fieldPath: 'category' },
            { fieldPath: 'createdAt' },
            { fieldPath: 'updatedAt' },
          ],
        },
        limit: 1000,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Firestore query failed with status ${response.status}`);
  }

  const cutoffMs = Date.now() - FORTY_EIGHT_HOURS_MS;
  const rows = (await response.json()) as FirestoreRunQueryRow[];
  const bySlug = new Map<string, NewsItem & { ms: number }>();

  for (const row of rows) {
    const fields = row.document?.fields;
    if (!fields) continue;

    const slug = fields.slug?.stringValue?.trim();
    const title = fields.title?.stringValue?.trim();
    const category = fields.category?.stringValue?.trim();
    const rawDate = fields.createdAt?.timestampValue || fields.updatedAt?.timestampValue;

    if (
      !slug ||
      !title ||
      !SLUG_PATTERN.test(slug) ||
      !category ||
      !VALID_CATEGORIES.has(category) ||
      !rawDate
    ) {
      continue;
    }

    const parsed = new Date(rawDate);
    if (Number.isNaN(parsed.getTime())) {
      continue;
    }

    const publishedAt = parsed.toISOString();
    const existing = bySlug.get(slug);
    if (!existing || publishedAt > existing.publishedAt) {
      bySlug.set(slug, { slug, title, publishedAt, ms: parsed.getTime() });
    }
  }

  const allSorted = Array.from(bySlug.values()).sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
  const recent = allSorted.filter((item) => item.ms >= cutoffMs);
  const selected = recent.length > 0 ? recent : allSorted.slice(0, 10);

  return selected.slice(0, 1000).map(({ slug, title, publishedAt }) => ({
    slug,
    title,
    publishedAt,
  }));
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    res.status(405).send('Method Not Allowed');
    return;
  }

  let items: NewsItem[] = [];
  try {
    items = await fetchRecentNewsArticles();
  } catch {
    items = [];
  }

  const urls = items.map((item) =>
    [
      '  <url>',
      `    <loc>${escapeXml(`${SITE_URL}/article/${item.slug}`)}</loc>`,
      '    <news:news>',
      '      <news:publication>',
      `        <news:name>${escapeXml(PUBLICATION_NAME)}</news:name>`,
      '        <news:language>en</news:language>',
      '      </news:publication>',
      `      <news:publication_date>${item.publishedAt}</news:publication_date>`,
      `      <news:title>${escapeXml(item.title)}</news:title>`,
      '    </news:news>',
      '  </url>',
    ].join('\n')
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.status(200).send(req.method === 'HEAD' ? '' : xml);
}
