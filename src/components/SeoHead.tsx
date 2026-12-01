import { useEffect } from 'react';
import { BUSINESS_CONTACT, ROUTE_SEO, SITE_URL } from '../data/seoRoutes';
import { ServiceFaq } from '../data/servicesData';

interface SeoHeadProps {
  path: string;
  faqs?: ServiceFaq[];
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

export default function SeoHead({ path, faqs }: SeoHeadProps) {
  useEffect(() => {
    const meta = ROUTE_SEO[path] ?? ROUTE_SEO['/'];
    const canonicalUrl = `${SITE_URL}${meta.path === '/' ? '' : meta.path}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'keywords', meta.keywords);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', BUSINESS_CONTACT.name);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertLink('canonical', canonicalUrl);

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_URL}/#localbusiness`,
        name: BUSINESS_CONTACT.name,
        description: meta.description,
        url: SITE_URL,
        telephone: `+91-${BUSINESS_CONTACT.phone}`,
        email: BUSINESS_CONTACT.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Whitefield',
          addressLocality: 'Bengaluru',
          addressRegion: 'KA',
          postalCode: BUSINESS_CONTACT.postalCode,
          addressCountry: 'IN',
        },
        areaServed: [
          { '@type': 'City', name: 'Bengaluru' },
          { '@type': 'City', name: 'Bangalore' },
        ],
        openingHours: 'Mo-Sa 09:00-19:00',
        priceRange: '₹300 - ₹1,999',
      },
      {
        '@type': 'Service',
        name: meta.serviceName,
        description: meta.description,
        provider: { '@id': `${SITE_URL}/#localbusiness` },
        areaServed: {
          '@type': 'City',
          name: 'Bengaluru',
        },
        ...(meta.priceNumeric
          ? {
              offers: {
                '@type': 'Offer',
                price: meta.priceNumeric,
                priceCurrency: 'INR',
                availability: 'https://schema.org/InStock',
              },
            }
          : {}),
      },
    ];

    if (meta.path !== '/') {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: meta.serviceName,
            item: canonicalUrl,
          },
        ],
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const schemaPayload = {
      '@context': 'https://schema.org',
      '@graph': graph,
    };

    let script = document.getElementById('buzyindia-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'buzyindia-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schemaPayload);
  }, [path, faqs]);

  return null;
}
