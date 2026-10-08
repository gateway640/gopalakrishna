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
  shortDesc: string;
  longDesc: string;
  varietyCount: string;
  image: string;
  popularVarieties: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string;
  ctaText: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  content: string[];
  image: string;
  keyTakeaways: string[];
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
  category: 'Nursery' | 'Palms & Trees' | 'Landscaping' | 'Wholesale' | 'Flowering';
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
