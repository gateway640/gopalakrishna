export interface PlantItem {
  id: string;
  name: string;
  botanicalName: string;
  category: string;
  description: string;
  idealFor: string[];
  sunlight: 'Full Sun' | 'Partial Shade' | 'Indirect Bright' | 'Full Shade';
  waterNeed: 'Low' | 'Moderate' | 'High' | 'Regular';
  matureHeight: string;
  growthRate: 'Slow' | 'Moderate' | 'Fast';
  containerSizes: string[];
  wholesaleReady: boolean;
  image: string;
  badge?: string;
  featured?: boolean;
}

export interface PlantCategory {
  id: string;
  name: string;
  slug: string;
  shortDesc: string;
  longDesc: string;
  varietyCount: string;
  image: string;
  popularVarieties: string[];
  commercialApplications: string[];
  packagingMethod: string;
  soilSuitability: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  path: string;
  title: string;
  subtitle: string;
  description: string;
  metaTitle?: string;
  metaDesc?: string;
  keywords?: string;
  overview?: string;
  features: string[];
  processSteps?: { step: string; detail: string }[];
  faqs?: { question: string; answer: string }[];
  image: string;
  ctaText: string;
}

export interface PlantSpeciesDetail {
  id: string;
  slug: string;
  name: string;
  botanicalName: string;
  localNames: string;
  categorySlug: string;
  categoryLabel: string;
  image: string;
  headline: string;
  summary: string;
  horticulturalOverview: string;
  sunlight: string;
  waterNeed: string;
  soilType: string;
  matureHeight: string;
  recommendedSpacing: string;
  plantsPerAcreOrUnit: string;
  containerSizes: string[];
  idealFor: string[];
  coastalAndhraSuitability: string;
  plantationCareSteps: string[];
  keywords: string;
  faqs: { question: string; answer: string }[];
}

export interface StateLocationData {
  slug: string;
  state: string;
  zone: string;
  path: string;
  title: string;
  metaDesc: string;
  keywords: string;
  heroH1: string;
  heroSub: string;
  transitTime: string;
  highwayCorridors: string;
  regionalClimateNotes: string;
  keyDistrictsServed: string[];
  recommendedCategories: { name: string; slug: string; whyFits: string }[];
  homeGardenAndRetailNotes: string;
  faqs: { question: string; answer: string }[];
}

export interface BlogArticleSection {
  heading: string;
  body: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  slug: string;
  category: string;
  readTime: string;
  publishedDate: string;
  author: string;
  excerpt: string;
  toc: string[];
  keyTakeaways: string[];
  sections: BlogArticleSection[];
  image: string;
  targetKeyword: string;
  faqs?: { q: string; a: string }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  projectType: string;
  year: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Nursery'
    | 'Plants'
    | 'Landscaping'
    | 'Wholesale Supply'
    | 'Projects'
    | 'Plant Collections';
  description: string;
  image: string;
  location?: string;
}

export interface StateSupplyInfo {
  state: string;
  zone: string;
  transitDays: string;
  popularSupplies: string[];
  minimumBulkLot: string;
}

export interface CityLocationData {
  city: string;
  state: string;
  zone: string;
  slug: string;
  path: string;
  title: string;
  metaDesc: string;
  keywords?: string;
  heroH1: string;
  heroSub: string;
  localClimateAdvice: string;
  topSpeciesRecommended: {
    categoryName: string;
    varieties: string[];
    whySuitable: string;
  }[];
  localBuyerSegments: string[];
  areasServed?: string[];
  homeGardenHighlights?: string[];
  coordinates?: { lat: number; lng: number };
  transitTime: string;
  logisticsRoute: string;
  regionalPhone?: string;
  regionalRawPhone?: string;
  regionalWhatsappUrl?: string;
  localFaqs: { question: string; answer: string }[];
}

export interface IndustryBuyerData {
  id: string;
  title: string;
  slug: string;
  path: string;
  heroTitle: string;
  heroSubtitle: string;
  overview: string;
  keyProcurementRequirements: string[];
  recommendedCategories: string[];
  caseStudyExample: {
    scenario: string;
    speciesSupplied: string[];
    logisticsHandling: string;
    result: string;
  };
  procurementChecklist: string[];
  faqs: { question: string; answer: string }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience?: string;
  specialization: string;
  image: string;
  bio: string;
}
