import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import {
  BLOG_POSTS,
  BUYER_INDUSTRIES,
  CITY_LOCATIONS,
  FEATURED_PLANTS,
  GALLERY_ITEMS,
  NURSERY_TEAM,
  PLANT_CATEGORIES,
} from '../src/data/nurseryData';
import {
  DEFAULT_OG_IMAGE_PATH,
  ResolvedSeoMeta,
  SITE_URL,
  toAbsoluteUrl,
} from '../src/seo/seoConfig';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

const escapeHtmlAttr = (val: string): string =>
  val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeXml = (val: string): string =>
  val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const safeJsonLdStringify = (obj: unknown): string =>
  JSON.stringify(obj).replace(/<\/script/gi, '\\u003c/script');

const stripManagedHeadTags = (headHtml: string): string => {
  return headHtml
    .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta[^>]+name="(?:description|keywords|robots|geo\.region|geo\.placename|geo\.position|ICBM|twitter:[^"]+)"[^>]*\/?>\s*/gi, '')
    .replace(/<meta[^>]+property="(?:og:(?:type|url|title|description|image|image:alt|image:width|image:height|locale)|article:(?:published_time|modified_time))"[^>]*\/?>\s*/gi, '')
    .replace(/<link[^>]+rel="canonical"[^>]*\/?>\s*/gi, '')
    .replace(/<script[^>]+id="dynamic-jsonld-schema"[^>]*>[\s\S]*?<\/script>\s*/gi, '');
};

const buildManagedHeadTags = (meta: ResolvedSeoMeta, isHome: boolean): string => {
  const tags: string[] = [
    `<title>${escapeHtmlAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="keywords" content="${escapeHtmlAttr(meta.keywords)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(meta.canonicalUrl)}" />`,
    `<meta name="geo.region" content="${escapeHtmlAttr(meta.geoRegion)}" />`,
    `<meta name="geo.placename" content="${escapeHtmlAttr(meta.geoPlacename)}" />`,
    `<meta name="geo.position" content="${escapeHtmlAttr(meta.geoPosition)}" />`,
    `<meta name="ICBM" content="${escapeHtmlAttr(meta.icbm)}" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(meta.ogType)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(meta.canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(meta.ogImage)}" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(meta.ogImageAlt)}" />`,
    ...(meta.ogImage.endsWith('/nursery/hero-nursery.jpg')
      ? [
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="800" />`,
        ]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(meta.ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(meta.ogImageAlt)}" />`,
  ];

  if (meta.ogType === 'article' && meta.publishedTime) {
    tags.push(
      `<meta property="article:published_time" content="${escapeHtmlAttr(meta.publishedTime)}" />`,
      `<meta property="article:modified_time" content="${escapeHtmlAttr(meta.modifiedTime || meta.publishedTime)}" />`
    );
  }

  if (isHome) {
    tags.push(
      `<link rel="preload" as="image" href="/nursery/hero-nursery.jpg" fetchpriority="high" />`
    );
  }

  tags.push(
    `<script type="application/ld+json" id="dynamic-jsonld-schema">${safeJsonLdStringify(meta.jsonLdGraph)}</script>`
  );

  return tags.join('\n    ');
};

const renderRouteHtml = (template: string, routePath: string): { html: string; meta: ResolvedSeoMeta } => {
  let collectedMeta: ResolvedSeoMeta | null = null;

  const appMarkup = renderToString(
    <App
      initialPath={routePath}
      onCollectSeo={(meta) => {
        collectedMeta = meta;
      }}
    />
  );

  if (!collectedMeta) {
    throw new Error(`No SeoHead metadata collected while rendering route: ${routePath}`);
  }

  const headMatch = template.match(/<head>([\s\S]*?)<\/head>/i);
  if (!headMatch) {
    throw new Error('Could not locate <head> block in built dist/index.html');
  }

  const cleanedHead = stripManagedHeadTags(headMatch[1]);
  const injectedHeadTags = buildManagedHeadTags(collectedMeta, routePath === '/');
  const nextHead = `<head>\n    ${injectedHeadTags}\n    ${cleanedHead.trim()}\n  </head>`;

  let html = template.replace(/<head>[\s\S]*?<\/head>/i, () => nextHead);
  const rootPattern = /<div id="root">\s*<\/div>/i;
  if (!rootPattern.test(html)) {
    throw new Error('Could not locate <div id="root"></div> in built dist/index.html');
  }
  html = html.replace(rootPattern, () => `<div id="root">${appMarkup}</div>`);

  return { html, meta: collectedMeta };
};

interface SitemapImage {
  loc: string;
  title: string;
}

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  images?: SitemapImage[];
}

const buildSitemapXml = (): string => {
  const today = new Date().toISOString().slice(0, 10);

  const homeImages: SitemapImage[] = [
    {
      loc: toAbsoluteUrl(DEFAULT_OG_IMAGE_PATH),
      title: 'Sri Gopala Krishna Nursery — Kadiyam Plants Nursery',
    },
    ...GALLERY_ITEMS.map((item) => ({
      loc: toAbsoluteUrl(item.image),
      title: `${item.title} — ${item.category}`,
    })),
  ];

  const uniqueHomeImages = Array.from(
    new Map(homeImages.map((img) => [img.loc, img])).values()
  );

  const entries: SitemapEntry[] = [
    {
      loc: `${SITE_URL}/`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '1.0',
      images: uniqueHomeImages,
    },
    {
      loc: `${SITE_URL}/wholesale-plant-nursery-india/`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.98',
    },
    {
      loc: `${SITE_URL}/wholesale-plants-india/`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.95',
    },
    {
      loc: `${SITE_URL}/wholesale-plant-supplier-india/`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.92',
    },
    {
      loc: `${SITE_URL}/plant-catalogue/`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.92',
      images: FEATURED_PLANTS.map((p) => ({
        loc: toAbsoluteUrl(p.image),
        title: `${p.name} (${p.botanicalName})`,
      })),
    },
    {
      loc: `${SITE_URL}/plant-categories/`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.88',
    },
    {
      loc: `${SITE_URL}/locations/`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.90',
    },
    {
      loc: `${SITE_URL}/blog/`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.85',
    },
    {
      loc: `${SITE_URL}/about/`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.82',
      images: [
        {
          loc: toAbsoluteUrl('/team/aboutimg1.jpeg'),
          title: 'Sri Gopala Krishna Nursery Farm Fields in Kadiyam',
        },
        ...NURSERY_TEAM.map((m) => ({
          loc: toAbsoluteUrl(m.image),
          title: `${m.name} — ${m.role}`,
        })),
      ],
    },
    {
      loc: `${SITE_URL}/contact/`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.82',
    },
  ];

  for (const cat of PLANT_CATEGORIES) {
    entries.push({
      loc: `${SITE_URL}/${cat.slug}/`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.86',
      images: [
        {
          loc: toAbsoluteUrl(cat.image),
          title: cat.name,
        },
      ],
    });
  }

  for (const ind of BUYER_INDUSTRIES) {
    entries.push({
      loc: `${SITE_URL}${ind.path}`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.85',
    });
  }

  for (const city of CITY_LOCATIONS) {
    const isPriorityRegional = ['visakhapatnam', 'srikakulam', 'vizianagaram', 'kakinada', 'rajahmundry', 'hyderabad'].includes(
      city.slug
    );
    entries.push({
      loc: `${SITE_URL}${city.path}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: isPriorityRegional ? '0.92' : '0.85',
    });
  }

  for (const post of BLOG_POSTS) {
    entries.push({
      loc: `${SITE_URL}/blog/${post.slug}/`,
      lastmod: post.publishedDate || today,
      changefreq: 'monthly',
      priority: '0.84',
      images: [
        {
          loc: toAbsoluteUrl(post.image),
          title: post.title,
        },
      ],
    });
  }

  const urlNodes = entries
    .map((entry) => {
      const imageNodes = (entry.images || [])
        .map(
          (img) =>
            `\n    <image:image>\n      <image:loc>${escapeXml(img.loc)}</image:loc>\n      <image:title>${escapeXml(img.title)}</image:title>\n    </image:image>`
        )
        .join('');
      return `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>${imageNodes}\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urlNodes}\n</urlset>\n`;
};

const run = () => {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Built template not found at ${TEMPLATE_PATH}. Run vite build first.`);
  }

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf-8');

  const routes: string[] = [
    '/',
    '/about/',
    '/contact/',
    '/plant-catalogue/',
    '/plant-categories/',
    '/wholesale-plant-nursery-india/',
    '/wholesale-plants-india/',
    '/wholesale-plant-supplier-india/',
    '/locations/',
    '/blog/',
    ...PLANT_CATEGORIES.map((c) => `/${c.slug}/`),
    ...BUYER_INDUSTRIES.map((i) => i.path),
    ...CITY_LOCATIONS.map((c) => c.path),
    ...BLOG_POSTS.map((p) => `/blog/${p.slug}/`),
  ];

  const uniqueRoutes = Array.from(new Set(routes));

  for (const route of uniqueRoutes) {
    const { html } = renderRouteHtml(template, route);
    const outFile =
      route === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html, 'utf-8');
  }

  // Generate noindex static 404.html
  const { html: html404 } = renderRouteHtml(template, '/404-not-found/');
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), html404, 'utf-8');

  // Generate fresh canonical sitemap.xml to both dist/ and public/
  const sitemapXml = buildSitemapXml();
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  console.log(`Pre-rendered ${uniqueRoutes.length} canonical routes + 404.html and generated sitemap.xml.`);
};

run();
