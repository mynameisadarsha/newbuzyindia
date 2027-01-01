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

interface SitemapArticle {
  slug: string;
  lastmod?: string;
}

const SITE_URL = 'https://www.buzyindia.com';
const PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'gen-lang-client-0572065067';
const DATABASE_ID =
  process.env.FIREBASE_DATABASE_ID || 'ai-studio-buzyindiabusines-34fa05a8-5f89-4963-90e6-a957cfbb4cc5';

const CATEGORIES = [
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

const VALID_CATEGORIES = new Set(CATEGORIES);
const SLUG_PATTERN = /^[a-z0-9-]+$/;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toIsoDate(raw?: string): string | undefined {
  if (!raw) return undefined;
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString();
}

async function fetchPublishedArticles(): Promise<SitemapArticle[]> {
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
            { fieldPath: 'category' },
            { fieldPath: 'updatedAt' },
            { fieldPath: 'createdAt' },
          ],
        },
        limit: 1000,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Firestore query failed with status ${response.status}`);
  }

  const rows = (await response.json()) as FirestoreRunQueryRow[];
  const bySlug = new Map<string, SitemapArticle>();

  for (const row of rows) {
    const fields = row.document?.fields;
    if (!fields) continue;

    const slug = fields.slug?.stringValue?.trim();
    const category = fields.category?.stringValue?.trim();
    if (!slug || !SLUG_PATTERN.test(slug) || !category || !VALID_CATEGORIES.has(category)) {
      continue;
    }

    const lastmod =
      toIsoDate(fields.updatedAt?.timestampValue) || toIsoDate(fields.createdAt?.timestampValue);

    const existing = bySlug.get(slug);
    if (!existing || (lastmod && (!existing.lastmod || lastmod > existing.lastmod))) {
      bySlug.set(slug, { slug, lastmod });
    }
  }

  return Array.from(bySlug.values()).sort((a, b) =>
    (b.lastmod || '').localeCompare(a.lastmod || '')
  );
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    res.status(405).send('Method Not Allowed');
    return;
  }

  let articles: SitemapArticle[] = [];
  try {
    articles = await fetchPublishedArticles();
  } catch {
    articles = [];
  }

  const latestMod = articles.find((a) => a.lastmod)?.lastmod || new Date().toISOString();

  const urls: string[] = [
    [
      '  <url>',
      `    <loc>${escapeXml(`${SITE_URL}/`)}</loc>`,
      `    <lastmod>${latestMod}</lastmod>`,
      '    <changefreq>hourly</changefreq>',
      '    <priority>1.0</priority>',
      '  </url>',
    ].join('\n'),
  ];

  for (const cat of CATEGORIES) {
    urls.push(
      [
        '  <url>',
        `    <loc>${escapeXml(`${SITE_URL}/category/${cat}`)}</loc>`,
        `    <lastmod>${latestMod}</lastmod>`,
        '    <changefreq>daily</changefreq>',
        '    <priority>0.9</priority>',
        '  </url>',
      ].join('\n')
    );
  }

  for (const article of articles) {
    const lines = [
      '  <url>',
      `    <loc>${escapeXml(`${SITE_URL}/article/${article.slug}`)}</loc>`,
    ];
    if (article.lastmod) {
      lines.push(`    <lastmod>${article.lastmod}</lastmod>`);
    }
    lines.push('    <changefreq>weekly</changefreq>');
    lines.push('    <priority>0.8</priority>');
    lines.push('  </url>');
    urls.push(lines.join('\n'));
  }

  urls.push(
    [
      '  <url>',
      `    <loc>${escapeXml(`${SITE_URL}/india-trends`)}</loc>`,
      `    <lastmod>${latestMod}</lastmod>`,
      '    <changefreq>weekly</changefreq>',
      '    <priority>0.9</priority>',
      '  </url>',
    ].join('\n')
  );

  for (const legalPath of ['/privacy-policy', '/terms-of-service']) {
    urls.push(
      [
        '  <url>',
        `    <loc>${escapeXml(`${SITE_URL}${legalPath}`)}</loc>`,
        '    <changefreq>monthly</changefreq>',
        '    <priority>0.3</priority>',
        '  </url>',
      ].join('\n')
    );
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.status(200).send(req.method === 'HEAD' ? '' : xml);
}
