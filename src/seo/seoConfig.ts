import { NURSERY_CONTACT } from '../data/nurseryData';

export const SITE_URL = 'https://www.wholesaleplantsindia.com';
export const SITE_BRAND_NAME = 'Gopala Krishna Nursery';
export const SITE_TRADE_NAME = 'Kadiyam Plants Nursery';
export const DEFAULT_OG_IMAGE_PATH = '/nursery/hero-nursery.jpg';
export const ORGANIZATION_LOGO_PATH = '/logo.png';

export const toAbsoluteUrl = (pathOrUrl?: string): string => {
  if (!pathOrUrl) return `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const clean = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${clean}`;
};

export const normalizeCanonicalPath = (path: string): string => {
  if (!path) return '/';
  const withoutQuery = path.split('#')[0].split('?')[0];
  if (!withoutQuery || withoutQuery === '/') return '/';
  const withLeading = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
};

export const toCanonicalUrl = (canonicalPath = '/'): string => {
  const normalized = normalizeCanonicalPath(canonicalPath);
  return `${SITE_URL}${normalized}`;
};

export interface BreadcrumbSchemaItem {
  label: string;
  href?: string;
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export interface ResolvedSeoMeta {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  robots: string;
  geoRegion: string;
  geoPlacename: string;
  geoPosition: string;
  icbm: string;
  publishedTime?: string;
  modifiedTime?: string;
  jsonLdGraph: Record<string, any>;
}

export const buildOrganizationSchema = (): Record<string, any> => {
  const sameAs = [
    NURSERY_CONTACT.social.facebook,
    NURSERY_CONTACT.social.instagram,
    NURSERY_CONTACT.social.linkedin,
    NURSERY_CONTACT.social.x,
    NURSERY_CONTACT.social.pinterest,
    NURSERY_CONTACT.social.youtube,
  ].filter(Boolean);

  return {
    '@type': ['WholesaleStore', 'GardenStore', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: NURSERY_CONTACT.businessName,
    legalName: NURSERY_CONTACT.businessName,
    alternateName: [
      NURSERY_CONTACT.tradeName,
      'Wholesale Plants India',
      'Gopalakrishna Nursery',
      'Gopala Krishna Plant Nursery Kadiyam',
      'Gopala Krishna Plants Nursery Vizag',
    ],
    slogan: NURSERY_CONTACT.tagline,
    url: SITE_URL,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  logo: {
    '@type': 'ImageObject',
    '@id': `${SITE_URL}/#logo`,
    url: toAbsoluteUrl(ORGANIZATION_LOGO_PATH),
    contentUrl: toAbsoluteUrl(ORGANIZATION_LOGO_PATH),
    caption: `${NURSERY_CONTACT.businessName} (${NURSERY_CONTACT.tradeName}) Logo`,
  },
  image: [
    toAbsoluteUrl('/nursery/hero-nursery.jpg'),
    toAbsoluteUrl('/team/aboutimg1.jpeg'),
    toAbsoluteUrl(ORGANIZATION_LOGO_PATH),
  ],
  description:
    'Established wholesale & garden plant nursery in Kadiyam, East Godavari, Andhra Pradesh (Est. 1998) supplying 500+ varieties of bulk avenue trees, grafted fruit plants, architectural palms, flowering shrubs, bamboo, bonsai, topiary, and indoor foliage at farm-gate rates across India.',
  foundingDate: '1998',
  foundingLocation: {
    '@type': 'Place',
    name: 'Kadiyam, East Godavari, Andhra Pradesh, India',
  },
  founder: {
    '@type': 'Person',
    name: 'Palla Subrahmanyam',
    jobTitle: 'Founder & Horticultural Director',
  },
  telephone: [
    NURSERY_CONTACT.primaryPhone,
    NURSERY_CONTACT.whatsappRawPhone,
    NURSERY_CONTACT.visakhapatnamRawPhone,
  ],
  email: NURSERY_CONTACT.emails,
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, UPI, Bank Transfer, NEFT, RTGS',
  hasMap: 'https://maps.google.com/?q=16.9158,81.8315',
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${NURSERY_CONTACT.address.line1}, ${NURSERY_CONTACT.address.landmark}`,
    addressLocality: NURSERY_CONTACT.address.locality,
    addressRegion: NURSERY_CONTACT.address.state,
    postalCode: NURSERY_CONTACT.address.pincode,
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: NURSERY_CONTACT.coordinates.lat,
    longitude: NURSERY_CONTACT.coordinates.lng,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '07:00',
      closes: '19:00',
    },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: NURSERY_CONTACT.primaryPhone,
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['English', 'Telugu', 'Hindi'],
    },
    {
      '@type': 'ContactPoint',
      telephone: NURSERY_CONTACT.whatsappRawPhone,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Telugu', 'Hindi'],
    },
    {
      '@type': 'ContactPoint',
      telephone: NURSERY_CONTACT.visakhapatnamRawPhone,
      contactType: 'sales',
      areaServed: [
        { '@type': 'City', name: 'Visakhapatnam' },
        { '@type': 'City', name: 'Srikakulam' },
        { '@type': 'City', name: 'Vizianagaram' },
      ],
      availableLanguage: ['English', 'Telugu', 'Hindi'],
    },
  ],
  areaServed: [
    { '@type': 'City', name: 'Visakhapatnam' },
    { '@type': 'City', name: 'Srikakulam' },
    { '@type': 'City', name: 'Vizianagaram' },
    { '@type': 'City', name: 'Kakinada' },
    { '@type': 'City', name: 'Rajahmundry' },
    { '@type': 'City', name: 'Kadiyam' },
    { '@type': 'City', name: 'Vijayawada' },
    { '@type': 'City', name: 'Guntur' },
    { '@type': 'City', name: 'Hyderabad' },
    { '@type': 'City', name: 'Bengaluru' },
    { '@type': 'City', name: 'Chennai' },
    { '@type': 'City', name: 'Bhubaneswar' },
    { '@type': 'City', name: 'Kolkata' },
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'City', name: 'Pune' },
    { '@type': 'AdministrativeArea', name: 'Andhra Pradesh' },
    { '@type': 'AdministrativeArea', name: 'Telangana' },
    { '@type': 'Country', name: 'India' },
  ],
  knowsAbout: [
    'Wholesale Plant Nursery India',
    'Wholesale Plants India',
    'Bulk Plants Supplier India',
    'Kadiyam Wholesale Plant Nursery',
    'Commercial Landscaping Plants',
    'Plant Nursery',
    'Garden Plants',
    'Fruit Plants and Grafts Wholesale',
    'Avenue and Shade Trees Wholesale',
    'NHAI and CPWD Plantation Trees',
    'CPCB Industrial Greenbelt Trees',
    'Palms and Cycads Wholesale',
    'Indoor and Air-Purifying Plants',
    'Outdoor Garden Shrubs',
    'Flowering Plants Wholesale',
    'Bamboo Privacy Screening',
    'Bonsai and Topiary',
    'Kadiyam Plants Nursery',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Wholesale & Garden Nursery Plants Catalog',
    itemListElement: [
      { '@type': 'OfferCatalog', name: 'Wholesale Plant Nursery Supply India', url: toCanonicalUrl('/wholesale-plant-nursery-india/') },
      { '@type': 'OfferCatalog', name: 'Kadiyam Wholesale Plant Price & Size Guide', url: toCanonicalUrl('/wholesale-price-list/') },
      { '@type': 'OfferCatalog', name: 'Landscaping & BOQ Plants', url: toCanonicalUrl('/wholesale-landscaping-plants/') },
      { '@type': 'OfferCatalog', name: 'Fruit Plants & Commercial Grafts', url: toCanonicalUrl('/wholesale-fruit-plants/') },
      { '@type': 'OfferCatalog', name: 'Flowering Plants & Shrubs', url: toCanonicalUrl('/wholesale-flowering-plants/') },
      { '@type': 'OfferCatalog', name: 'Avenue & Shade Trees', url: toCanonicalUrl('/wholesale-avenue-trees/') },
      { '@type': 'OfferCatalog', name: 'Palms & Cycads', url: toCanonicalUrl('/wholesale-palm-plants/') },
      { '@type': 'OfferCatalog', name: 'Indoor & Air-Purifying Plants', url: toCanonicalUrl('/wholesale-indoor-plants/') },
      { '@type': 'OfferCatalog', name: 'Outdoor Hardy Plants & Hedges', url: toCanonicalUrl('/wholesale-outdoor-plants/') },
      { '@type': 'OfferCatalog', name: 'Bamboo Plants & Privacy Screens', url: toCanonicalUrl('/wholesale-bamboo-plants/') },
      { '@type': 'OfferCatalog', name: 'Bonsai & Topiary Specimens', url: toCanonicalUrl('/wholesale-bonsai-topiary/') },
      { '@type': 'OfferCatalog', name: 'Medicinal, Aquatic & Succulent Plants', url: toCanonicalUrl('/wholesale-medicinal-plants/') },
    ],
  },
  };
};

export const buildWebSiteSchema = (): Record<string, any> => ({
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_BRAND_NAME,
  alternateName: [SITE_TRADE_NAME, 'Wholesale Plants India'],
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-IN',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/plant-catalogue/?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
});

export const buildBreadcrumbListSchema = (
  items: BreadcrumbSchemaItem[],
  canonicalUrl: string
): Record<string, any> => {
  const listItems: Record<string, any>[] = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
  ];

  items.forEach((crumb, idx) => {
    const isLast = idx === items.length - 1;
    const itemUrl = crumb.href
      ? toCanonicalUrl(crumb.href)
      : isLast
        ? canonicalUrl
        : undefined;

    listItems.push({
      '@type': 'ListItem',
      position: idx + 2,
      name: crumb.label,
      ...(itemUrl ? { item: itemUrl } : {}),
    });
  });

  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: listItems,
  };
};

export const buildFaqSchema = (
  faqs: FaqSchemaItem[],
  canonicalUrl: string
): Record<string, any> => ({
  '@type': 'FAQPage',
  '@id': `${canonicalUrl}#faq`,
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});

export interface BuildSeoGraphOptions {
  canonicalUrl: string;
  title: string;
  description: string;
  ogImage: string;
  pageType?:
    | 'WebPage'
    | 'CollectionPage'
    | 'AboutPage'
    | 'ContactPage'
    | 'ItemPage'
    | 'SearchResultsPage';
  breadcrumbs?: BreadcrumbSchemaItem[];
  faqs?: FaqSchemaItem[];
  extraSchemas?: Record<string, any> | Record<string, any>[];
}

export const buildSeoGraph = ({
  canonicalUrl,
  title,
  description,
  ogImage,
  pageType = 'WebPage',
  breadcrumbs,
  faqs,
  extraSchemas,
}: BuildSeoGraphOptions): Record<string, any> => {
  const graph: Record<string, any>[] = [
    buildOrganizationSchema(),
    buildWebSiteSchema(),
  ];

  const breadcrumbSchema =
    breadcrumbs && breadcrumbs.length > 0
      ? buildBreadcrumbListSchema(breadcrumbs, canonicalUrl)
      : null;

  const webPageNode: Record<string, any> = {
    '@type': pageType,
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: ogImage,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'main p'],
    },
    inLanguage: 'en-IN',
    ...(breadcrumbSchema ? { breadcrumb: { '@id': breadcrumbSchema['@id'] } } : {}),
  };

  graph.push(webPageNode);

  if (breadcrumbSchema) {
    graph.push(breadcrumbSchema);
  }

  if (faqs && faqs.length > 0) {
    graph.push(buildFaqSchema(faqs, canonicalUrl));
  }

  if (extraSchemas) {
    const extras = Array.isArray(extraSchemas) ? extraSchemas : [extraSchemas];
    extras.forEach((node) => {
      if (node && typeof node === 'object') {
        const cleaned = { ...node };
        delete cleaned['@context'];
        graph.push(cleaned);
      }
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
};
