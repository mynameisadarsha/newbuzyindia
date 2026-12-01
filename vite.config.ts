import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { ALL_SEO_ROUTES, BUSINESS_CONTACT, SITE_URL } from './src/data/seoRoutes';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function seoStaticRoutePages(): Plugin {
  return {
    name: 'seo-static-route-pages',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

      for (const route of ALL_SEO_ROUTES) {
        const canonicalUrl = `${SITE_URL}${route.path === '/' ? '' : route.path}`;
        const schema = {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: route.serviceName,
          description: route.description,
          areaServed: { '@type': 'City', name: 'Bengaluru' },
          provider: {
            '@type': 'LocalBusiness',
            name: BUSINESS_CONTACT.name,
            telephone: `+91-${BUSINESS_CONTACT.phone}`,
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Whitefield',
              addressLocality: 'Bengaluru',
              addressRegion: 'KA',
              postalCode: BUSINESS_CONTACT.postalCode,
              addressCountry: 'IN',
            },
          },
          ...(route.priceNumeric
            ? {
                offers: {
                  '@type': 'Offer',
                  price: route.priceNumeric,
                  priceCurrency: 'INR',
                },
              }
            : {}),
        };

        let html = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
          .replace(
            /<meta\s+name="description"[\s\S]*?\/>/,
            `<meta name="description" content="${escapeHtml(route.description)}" />`
          )
          .replace(
            /<meta\s+name="keywords"[\s\S]*?\/>/,
            `<meta name="keywords" content="${escapeHtml(route.keywords)}" />`
          )
          .replace(
            /<meta\s+property="og:title"[\s\S]*?\/>/,
            `<meta property="og:title" content="${escapeHtml(route.title)}" />`
          )
          .replace(
            /<meta\s+property="og:description"[\s\S]*?\/>/,
            `<meta property="og:description" content="${escapeHtml(route.description)}" />`
          )
          .replace(
            /<meta\s+name="twitter:title"[\s\S]*?\/>/,
            `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
          )
          .replace(
            /<meta\s+name="twitter:description"[\s\S]*?\/>/,
            `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
          )
          .replace(
            '</head>',
            `  <link rel="canonical" href="${canonicalUrl}" />\n    <meta property="og:url" content="${canonicalUrl}" />\n    <script type="application/ld+json">${JSON.stringify(schema)}</script>\n  </head>`
          );

        if (route.path === '/') {
          fs.writeFileSync(indexHtmlPath, html, 'utf-8');
        } else {
          const routeDir = path.join(distDir, route.path.replace(/^\//, ''));
          fs.mkdirSync(routeDir, { recursive: true });
          fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
        }
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), seoStaticRoutePages()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
