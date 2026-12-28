import React, { useEffect, useMemo } from 'react';
import {
  BreadcrumbSchemaItem,
  FaqSchemaItem,
  ResolvedSeoMeta,
  SITE_BRAND_NAME,
  buildSeoGraph,
  toAbsoluteUrl,
  toCanonicalUrl,
} from '../../seo/seoConfig';
import { useSeoCollector } from '../../context/SeoContext';

export interface SeoHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogImageAlt?: string;
  pageType?:
    | 'WebPage'
    | 'CollectionPage'
    | 'AboutPage'
    | 'ContactPage'
    | 'ItemPage'
    | 'SearchResultsPage';
  breadcrumbs?: BreadcrumbSchemaItem[];
  faqs?: FaqSchemaItem[];
  publishedTime?: string;
  modifiedTime?: string;
  geoPlacename?: string;
  geoPosition?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, any> | Record<string, any>[];
}

const DEFAULT_KEYWORDS =
  'Wholesale Plant Nursery in India, Wholesale Plants India, Bulk Plant Supplier India, Kadiyam Wholesale Plant Nursery, Gopala Krishna Nursery, Kadiyam Plants Nursery, Landscaping Plants Wholesale, Avenue Trees Wholesale, Fruit Plants Wholesale, Palm Trees Wholesale, Flowering Shrubs Wholesale, Garden Plants, Nursery in Visakhapatnam, Nursery in Srikakulam';

const upsertMetaTag = (
  selectorAttr: 'name' | 'property',
  attrValue: string,
  content: string
) => {
  let tag = document.querySelector(`meta[${selectorAttr}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(selectorAttr, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

const removeMetaTag = (selectorAttr: 'name' | 'property', attrValue: string) => {
  const tag = document.querySelector(`meta[${selectorAttr}="${attrValue}"]`);
  if (tag) tag.remove();
};

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  keywords = DEFAULT_KEYWORDS,
  canonicalPath = '/',
  ogType = 'website',
  ogImage,
  ogImageAlt,
  pageType = 'WebPage',
  breadcrumbs,
  faqs,
  publishedTime,
  modifiedTime,
  geoPlacename = 'Kadiyam, Visakhapatnam, Srikakulam, Andhra Pradesh, India',
  geoPosition = '16.9158;81.8315',
  noIndex = false,
  jsonLd,
}) => {
  const collectSeo = useSeoCollector();

  const canonicalUrl = toCanonicalUrl(canonicalPath);
  const absoluteOgImage = toAbsoluteUrl(ogImage);
  const resolvedOgImageAlt =
    ogImageAlt || `${title} — ${SITE_BRAND_NAME}`;
  const robots = noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const jsonLdGraph = useMemo(
    () =>
      buildSeoGraph({
        canonicalUrl,
        title,
        description,
        ogImage: absoluteOgImage,
        pageType,
        breadcrumbs,
        faqs,
        extraSchemas: jsonLd,
      }),
    [canonicalUrl, title, description, absoluteOgImage, pageType, breadcrumbs, faqs, jsonLd]
  );

  const jsonLdText = useMemo(() => JSON.stringify(jsonLdGraph), [jsonLdGraph]);

  const resolvedMeta: ResolvedSeoMeta = {
    title,
    description,
    keywords,
    canonicalUrl,
    ogType,
    ogImage: absoluteOgImage,
    ogImageAlt: resolvedOgImageAlt,
    robots,
    geoRegion: 'IN-AP',
    geoPlacename,
    geoPosition,
    icbm: geoPosition.replace(';', ', '),
    publishedTime,
    modifiedTime,
    jsonLdGraph,
  };

  if (typeof window === 'undefined' && collectSeo) {
    collectSeo(resolvedMeta);
  }

  useEffect(() => {
    document.title = resolvedMeta.title;

    upsertMetaTag('name', 'description', resolvedMeta.description);
    upsertMetaTag('name', 'keywords', resolvedMeta.keywords);
    upsertMetaTag('name', 'robots', resolvedMeta.robots);
    upsertMetaTag('name', 'geo.region', resolvedMeta.geoRegion);
    upsertMetaTag('name', 'geo.placename', resolvedMeta.geoPlacename);
    upsertMetaTag('name', 'geo.position', resolvedMeta.geoPosition);
    upsertMetaTag('name', 'ICBM', resolvedMeta.icbm);

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', resolvedMeta.canonicalUrl);

    upsertMetaTag('property', 'og:type', resolvedMeta.ogType);
    upsertMetaTag('property', 'og:url', resolvedMeta.canonicalUrl);
    upsertMetaTag('property', 'og:title', resolvedMeta.title);
    upsertMetaTag('property', 'og:description', resolvedMeta.description);
    upsertMetaTag('property', 'og:image', resolvedMeta.ogImage);
    upsertMetaTag('property', 'og:image:alt', resolvedMeta.ogImageAlt);
    if (resolvedMeta.ogImage.endsWith('/nursery/hero-nursery.jpg')) {
      upsertMetaTag('property', 'og:image:width', '1200');
      upsertMetaTag('property', 'og:image:height', '800');
    } else {
      removeMetaTag('property', 'og:image:width');
      removeMetaTag('property', 'og:image:height');
    }
    upsertMetaTag('property', 'og:locale', 'en_IN');

    if (resolvedMeta.ogType === 'article' && resolvedMeta.publishedTime) {
      upsertMetaTag('property', 'article:published_time', resolvedMeta.publishedTime);
      upsertMetaTag(
        'property',
        'article:modified_time',
        resolvedMeta.modifiedTime || resolvedMeta.publishedTime
      );
    } else {
      removeMetaTag('property', 'article:published_time');
      removeMetaTag('property', 'article:modified_time');
    }

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', resolvedMeta.title);
    upsertMetaTag('name', 'twitter:description', resolvedMeta.description);
    upsertMetaTag('name', 'twitter:image', resolvedMeta.ogImage);
    upsertMetaTag('name', 'twitter:image:alt', resolvedMeta.ogImageAlt);

    let scriptTag = document.getElementById('dynamic-jsonld-schema');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('type', 'application/ld+json');
      scriptTag.setAttribute('id', 'dynamic-jsonld-schema');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = jsonLdText;
  }, [
    resolvedMeta.title,
    resolvedMeta.description,
    resolvedMeta.keywords,
    resolvedMeta.robots,
    resolvedMeta.geoRegion,
    resolvedMeta.geoPlacename,
    resolvedMeta.geoPosition,
    resolvedMeta.icbm,
    resolvedMeta.canonicalUrl,
    resolvedMeta.ogType,
    resolvedMeta.ogImage,
    resolvedMeta.ogImageAlt,
    resolvedMeta.publishedTime,
    resolvedMeta.modifiedTime,
    jsonLdText,
  ]);

  return null;
};
