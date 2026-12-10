import { CityLocationData } from '../types';

export interface RegionalMatrixCategory {
  matrixSlug: string;
  titlePrefix: string;
  categoryRoute: string;
  headlineTag: string;
  varieties: string[];
  speciesSlugs: string[];
  homeOrBuyerUse: string;
  packagingSummary: string;
}

export const REGIONAL_MATRIX_CATEGORIES: RegionalMatrixCategory[] = [
  {
    matrixSlug: 'fruit-plants',
    titlePrefix: 'Fruit Plants & Grafts',
    categoryRoute: '/wholesale-fruit-plants/',
    headlineTag: 'Certified Orchard Grafts & Backyard Trees',
    varieties: ['Banganapalli & Himayat Mango', 'Deccan Hybrid Coconut', 'Taiwan Pink Guava', 'Kagzi Balaji Lemon', 'Kalipatti Sapota', 'Vietnam Early Jackfruit'],
    speciesSlugs: ['banganapalli-mango', 'deccan-hybrid-coconut', 'taiwan-pink-guava', 'kagzi-lemon'],
    homeOrBuyerUse: 'Commercial orchards, high-density guava/mango estates, coastal family plots, and rooftop terrace fruit drums.',
    packagingSummary: '8" to 14" heavy grow bags & 2-year bush grafts braced upright inside ventilated highway trucks.',
  },
  {
    matrixSlug: 'flowering-plants',
    titlePrefix: 'Flowering Plants & Puja Shrubs',
    categoryRoute: '/wholesale-flowering-plants/',
    headlineTag: 'Continuous Color & Fragrant Garden Borders',
    varieties: ['Grafted Bougainvillea Hybrids', 'Desi & Hawaiian Hibiscus', 'Mogra / Gundu Malle Jasmine', 'Nandi Vardhanam (Chandni)', 'Mini Ixora', 'Plumeria Champa'],
    speciesSlugs: ['bougainvillea-hybrids', 'hibiscus-hybrids', 'mogra-jasmine', 'plumeria-champa'],
    homeOrBuyerUse: 'Home puja courtyards, apartment balconies, highway road medians, temple avenues, and colorful resort pathways.',
    packagingSummary: 'Healthy 6" border bags to 14" grafted multi-color show bushes shipped lush and budded.',
  },
  {
    matrixSlug: 'avenue-trees',
    titlePrefix: 'Avenue & Shade Trees',
    categoryRoute: '/wholesale-avenue-trees/',
    headlineTag: 'Boulevard Canopies & CPCB Greenbelt Trees',
    varieties: ['Tabebuia Rosea & Yellow Trumpet', 'Peltophorum Copper Pod', 'Neem & Pongamia (Kanuga)', 'Polyalthia Pendula Ashoka', 'Rain Tree & Badam', 'Conocarpus'],
    speciesSlugs: ['tabebuia-rosea', 'peltophorum-gulmohar', 'ashoka-polyalthia-mast-tree', 'cadamba-kadam-golden-shower'],
    homeOrBuyerUse: 'Integrated townships, NHAI highways, industrial SEZs, universities, hospitals, and municipal parks.',
    packagingSummary: '10" saplings to tall 8–14 ft burlapped root-balled field avenues racked cleanly without bark abrasion.',
  },
  {
    matrixSlug: 'palms',
    titlePrefix: 'Foxtail, Royal & Bismarckia Palms',
    categoryRoute: '/wholesale-palm-plants/',
    headlineTag: 'Architectural Resort & Driveway Palms',
    varieties: ['Foxtail Palm (Wodyetia)', 'Royal Palm (Roystonea)', 'Bismarckia Silver Palm', 'Areca Clumping Screen Palm', 'Cycas Sago Palm', 'Dwarf Gangabondam Coconut'],
    speciesSlugs: ['foxtail-palm', 'royal-palm', 'bismarckia-palm', 'areca-palm'],
    homeOrBuyerUse: 'Beach resorts, clubhouse entrances, gated community avenues, bungalow lawns, and hotel drop-offs.',
    packagingSummary: 'Staggered root-pruned field root balls wrapped in moist jute hessian + protective timber separators.',
  },
  {
    matrixSlug: 'indoor-plants',
    titlePrefix: 'Indoor & Air-Purifying Plants',
    categoryRoute: '/wholesale-indoor-plants/',
    headlineTag: '75% Shade-Polyhouse Interior Houseplants',
    varieties: ['Fiddle Leaf Fig (Ficus Lyrata)', 'Snake Plant & ZZ Plant', 'Red Lipstick Aglaonema', 'Indoor Areca & Raphis Palms', 'Money Plant & Jade', 'Peace Lily'],
    speciesSlugs: ['fiddle-leaf-fig', 'snake-zz-air-purifiers', 'aglaonema-red-lipstick-dieffenbachia', 'jade-money-pothos'],
    homeOrBuyerUse: 'Apartment living rooms, bedrooms, corporate offices, cafes, hospitals, and retail garden boutiques.',
    packagingSummary: 'Soilless cocopeat-perlite pots washed pest-free and stacked gently inside covered ventilated shelving.',
  },
  {
    matrixSlug: 'landscaping-plants',
    titlePrefix: 'Landscaping, Hedge & Turf Plants',
    categoryRoute: '/wholesale-landscaping-plants/',
    headlineTag: 'BOQ Hedges, Lawn Turf, Bamboo & Slopes',
    varieties: ['Korean & Pearl Lawn Turf Grass', 'Golden & Multiplex Bamboo', 'Ficus Panda Topiary & Hedges', 'Casuarina & Terminalia Screens', 'Wedelia Slope Covers', 'Bio-Wall Syngonium'],
    speciesSlugs: ['mexican-korean-lawn-grass', 'golden-bamboo', 'ficus-panda-topiary', 'conocarpus-casuarina'],
    homeOrBuyerUse: 'Full builder BOQs, boundary privacy walls, cliff-slope erosion protection, vertical bio-walls, and villa lawns.',
    packagingSummary: 'Consolidated multi-species BOQ staging mixing lawn slabs, hedges, specimen trees, and shrubs seamlessly.',
  },
  {
    matrixSlug: 'garden-plants',
    titlePrefix: 'Garden Plants & Home Nursery Stock',
    categoryRoute: '/garden-plants/',
    headlineTag: 'Complete Home, Terrace & Villa Plant Kits',
    varieties: ['Grafted Dwarf Patio Mango', 'Kagzi Lime & Curry Leaf', 'Rose, Jasmine & Red Hibiscus', 'Areca & Snake Indoor Pots', 'Tulsi Herbal Kits', 'Korean Lawn Carpet'],
    speciesSlugs: ['curry-leaf-karivepaku', 'rose-indian-kashmiri', 'tulsi-medicinal-herbs', 'nandi-vardhanam-crape-jasmine'],
    homeOrBuyerUse: 'Homeowners, balcony & rooftop growers, villa builders, apartment associations, and neighborhood nursery shops.',
    packagingSummary: 'Hand-graded mixed bags and containers shipped directly along express regional NH-16 & interstate truck lines.',
  },
];

export const REGIONAL_MATRIX_CITY_SLUGS = [
  'visakhapatnam',
  'srikakulam',
  'vizianagaram',
  'kakinada',
  'rajahmundry',
  'vijayawada',
  'tirupati',
  'hyderabad',
  'bengaluru',
  'chennai',
  'bhubaneswar',
  'mumbai',
] as const;

export interface RegionalMatrixRouteItem {
  slug: string;
  path: string;
  category: RegionalMatrixCategory;
  citySlug: string;
}

export const REGIONAL_MATRIX_ROUTES: RegionalMatrixRouteItem[] = REGIONAL_MATRIX_CATEGORIES.flatMap(
  (category) =>
    REGIONAL_MATRIX_CITY_SLUGS.map((citySlug) => {
      const slug = `${category.matrixSlug}-${citySlug}`;
      return {
        slug,
        path: `/wholesale/${slug}/`,
        category,
        citySlug,
      };
    })
);

export const resolveRegionalCityDisplay = (city: CityLocationData): string =>
  city.city === 'Visakhapatnam' ? 'Visakhapatnam (Vizag)' : city.city;
