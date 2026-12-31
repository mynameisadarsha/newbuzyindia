import { useEffect } from 'react';
import { toAbsoluteImageUrl } from '../assets/media';
import { PUBLICATION_INFO, ROUTE_SEO, SITE_URL } from '../data/seoRoutes';
import type { ArticleRecord } from '../types/news';

interface SeoHeadProps {
  path: string;
  title?: string;
  description?: string;
  article?: ArticleRecord;
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let link = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export default function SeoHead({ path, title, description, article }: SeoHeadProps) {
  useEffect(() => {
    const routeMeta = ROUTE_SEO[path] ?? ROUTE_SEO['/'];
    const finalTitle = title || routeMeta.title;
    const finalDesc = description || routeMeta.description;
    const canonicalUrl = `${SITE_URL}${path === '/' ? '' : path}`;

    document.title = finalTitle;
    upsertMeta('name', 'description', finalDesc);
    upsertMeta('property', 'og:type', article ? 'article' : 'website');
    upsertMeta('property', 'og:title', finalTitle);
    upsertMeta('property', 'og:description', finalDesc);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', PUBLICATION_INFO.name);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', finalTitle);
    upsertMeta('name', 'twitter:description', finalDesc);
    upsertLink('canonical', canonicalUrl);

    const articleImageUrl = article ? toAbsoluteImageUrl(article.coverImage, SITE_URL) : '';
    if (articleImageUrl) {
      upsertMeta('property', 'og:image', articleImageUrl);
      upsertMeta('name', 'twitter:image', articleImageUrl);
    }

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'NewsMediaOrganization',
        '@id': `${SITE_URL}/#organization`,
        name: PUBLICATION_INFO.name,
        url: SITE_URL,
        description: PUBLICATION_INFO.tagline,
      },
    ];

    if (article) {
      graph.push({
        '@type': 'NewsArticle',
        headline: article.title,
        description: article.excerpt,
        articleSection: article.category,
        ...(articleImageUrl ? { image: [articleImageUrl] } : {}),
        datePublished: new Date(article.createdAtMs).toISOString(),
        dateModified: new Date(article.updatedAtMs).toISOString(),
        author: {
          '@type': 'Person',
          name: article.authorName,
        },
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        isPartOf: {
          '@type': ['CreativeWork', 'Product'],
          name: PUBLICATION_INFO.name,
          productID: 'CAowkYDjCw:openaccess',
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
      });
    } else if (path.startsWith('/category/')) {
      graph.push({
        '@type': 'CollectionPage',
        name: finalTitle,
        description: finalDesc,
        url: canonicalUrl,
        isPartOf: { '@id': `${SITE_URL}/#organization` },
      });
    }

    let script = document.getElementById('buzyindia-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'buzyindia-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [path, title, description, article]);

  return null;
}
