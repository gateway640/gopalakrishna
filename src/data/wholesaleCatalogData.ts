export interface WholesaleRateGuideRow {
  id: string;
  categoryGroup:
    | 'Avenue Trees'
    | 'Palms & Cycads'
    | 'Fruit Grafts'
    | 'Flowering Shrubs'
    | 'Indoor Foliage'
    | 'Bamboo & Screens'
    | 'Groundcovers & Turf'
    | 'Agroforestry';
  title: string;
  popularVarieties: string;
  bagAndRootGrade: string;
  dispatchHeight: string;
  minWholesaleLot: string;
  truckCapacityRef: string;
  categoryPath: string;
  speciesPath?: string;
}

export const WHOLESALE_RATE_GUIDE_ROWS: WholesaleRateGuideRow[] = [
  {
    id: 'avenue-saplings-10',
    categoryGroup: 'Avenue Trees',
    title: 'Avenue & Shade Trees (Standard Polybag)',
    popularVarieties: 'Tabebuia Rosea, Peltophorum, Neem, Pongamia, Mahogany, Cassia Fistula',
    bagAndRootGrade: '10"×12" to 12"×14" Polybag',
    dispatchHeight: '4 – 7 ft straight stem',
    minWholesaleLot: '100+ mixed or single species',
    truckCapacityRef: '900 – 1,400 trees / 17ft Eicher',
    categoryPath: '/wholesale-avenue-trees/',
    speciesPath: '/plants/tabebuia-rosea/',
  },
  {
    id: 'avenue-specimen-rootball',
    categoryGroup: 'Avenue Trees',
    title: 'Mature NHAI / Township Avenue Trees (Root-Balled)',
    popularVarieties: 'Terminalia Mantaly, Alstonia, Tabebuia, Conocarpus, Polyalthia Ashoka',
    bagAndRootGrade: '18"–24" HDPE Bag / Burlap Root-Ball',
    dispatchHeight: '8 – 14 ft (2"–3.5" caliper)',
    minWholesaleLot: '50+ specimen trees',
    truckCapacityRef: '160 – 320 trees / 24ft–32ft truck',
    categoryPath: '/wholesale-avenue-trees/',
    speciesPath: '/plants/ashoka-polyalthia-mast-tree/',
  },
  {
    id: 'palms-medium',
    categoryGroup: 'Palms & Cycads',
    title: 'Areca, Foxtail & Cycas Palms (Container Grade)',
    popularVarieties: 'Golden Areca Palm (Multi-sucker), Foxtail Palm, Cycas Revoluta',
    bagAndRootGrade: '10"×12" to 16"×16" Grow Bag',
    dispatchHeight: '3 – 7 ft',
    minWholesaleLot: '50+ palms',
    truckCapacityRef: '400 – 950 palms / 17ft Eicher',
    categoryPath: '/wholesale-palm-plants/',
    speciesPath: '/plants/areca-palm/',
  },
  {
    id: 'palms-crane-specimens',
    categoryGroup: 'Palms & Cycads',
    title: 'Architectural Resort Palms (Cured Field Specimens)',
    popularVarieties: 'Royal Palm (Roystonea), Foxtail Palm, Silver Bismarckia, Traveller Palm',
    bagAndRootGrade: '21"–30" Burlap-Wrapped Root-Ball',
    dispatchHeight: '8 – 20 ft clear trunk',
    minWholesaleLot: '15+ mature specimens',
    truckCapacityRef: '55 – 140 specimens / 24ft–32ft truck',
    categoryPath: '/wholesale-palm-plants/',
    speciesPath: '/plants/foxtail-palm/',
  },
  {
    id: 'fruit-orchard-grafts',
    categoryGroup: 'Fruit Grafts',
    title: 'Commercial Grafted Mango, Guava & Citrus',
    popularVarieties: 'Banganapalli & Himayat Mango, Taiwan Pink Guava, Kagzi Lemon, Kalipatti Sapota',
    bagAndRootGrade: '7"×9" to 10"×12" Polybag',
    dispatchHeight: '2.5 – 4.5 ft true-to-type graft',
    minWholesaleLot: '100+ grafts (mixed permitted)',
    truckCapacityRef: '1,400 – 2,800 grafts / 17ft Eicher',
    categoryPath: '/wholesale-fruit-plants/',
    speciesPath: '/plants/banganapalli-mango/',
  },
  {
    id: 'fruit-coconut-bush',
    categoryGroup: 'Fruit Grafts',
    title: 'Hybrid Coconut Seedlings & 2-Year Bush Grafts',
    popularVarieties: 'Deccan Hybrid T×D Coconut, Gangabondam Dwarf, Vietnam Early Jackfruit',
    bagAndRootGrade: '10"×12" to 15"×15" Heavy Bag',
    dispatchHeight: '3 – 6 ft vigorous collar',
    minWholesaleLot: '75+ saplings',
    truckCapacityRef: '600 – 1,200 saplings / 17ft Eicher',
    categoryPath: '/wholesale-fruit-plants/',
    speciesPath: '/plants/deccan-hybrid-coconut/',
  },
  {
    id: 'flowering-shrubs-sleeves',
    categoryGroup: 'Flowering Shrubs',
    title: 'Highway & Landscape Flowering Shrubs (Sleeves)',
    popularVarieties: 'Bougainvillea Hybrids, Dwarf Ixora, Tecoma, Nerium Oleander, Hibiscus',
    bagAndRootGrade: '6"×8" to 8"×10" Polybag',
    dispatchHeight: '1.5 – 3 ft multi-branched',
    minWholesaleLot: '300+ units',
    truckCapacityRef: '3,000 – 5,000 shrubs / 17ft multi-tier',
    categoryPath: '/wholesale-flowering-plants/',
    speciesPath: '/plants/bougainvillea-hybrids/',
  },
  {
    id: 'flowering-standards',
    categoryGroup: 'Flowering Shrubs',
    title: 'Fragrant Jasmine, Plumeria & Grafted Show Bushes',
    popularVarieties: 'Mogra Jasmine, Plumeria Alba & Rubra, Multi-Color Grafted Bougainvillea',
    bagAndRootGrade: '12"×14" to 16"×16" Grow Bag',
    dispatchHeight: '3 – 7 ft budded/branched',
    minWholesaleLot: '50+ units',
    truckCapacityRef: '450 – 900 bushes / 17ft Eicher',
    categoryPath: '/wholesale-flowering-plants/',
    speciesPath: '/plants/plumeria-champa/',
  },
  {
    id: 'indoor-polyhouse',
    categoryGroup: 'Indoor Foliage',
    title: '75% Shade-Net Indoor & Office Foliage',
    popularVarieties: 'Snake Plant, ZZ Plant, Red Lipstick Aglaonema, Fiddle Leaf Fig, Peace Lily',
    bagAndRootGrade: '5"–8" Nursery Pot / Cocopeat Bag',
    dispatchHeight: '1 – 4 ft clean indoor grade',
    minWholesaleLot: '100+ mixed pots',
    truckCapacityRef: '2,200 – 4,000 pots / ventilated crate rack',
    categoryPath: '/wholesale-indoor-plants/',
    speciesPath: '/plants/snake-zz-air-purifiers/',
  },
  {
    id: 'bamboo-screens',
    categoryGroup: 'Bamboo & Screens',
    title: 'Golden & Privacy Clumping Bamboo Screens',
    popularVarieties: 'Golden Bamboo (Bambusa vulgaris), Multiplex Hedge Bamboo, Buddha Belly',
    bagAndRootGrade: '12"×14" to 18"×18" HDPE Clump Sack',
    dispatchHeight: '5 – 12 ft multi-culm clumps',
    minWholesaleLot: '50+ clumps',
    truckCapacityRef: '350 – 750 clumps / 17ft–24ft truck',
    categoryPath: '/wholesale-bamboo-plants/',
    speciesPath: '/plants/golden-bamboo/',
  },
  {
    id: 'groundcovers-turf',
    categoryGroup: 'Groundcovers & Turf',
    title: 'Ground Covers, Hedges & Lawn Turf Carpets',
    popularVarieties: 'Wedelia Trilobata, Alternanthera, Ophiopogon Mondo Grass, Korean Lawn Grass',
    bagAndRootGrade: '4"–6" Plug Sleeves / Turf Mats',
    dispatchHeight: '6 – 12 inches dense runner',
    minWholesaleLot: '500+ plugs or 1,000 sq.ft turf',
    truckCapacityRef: '6,000 – 12,000 plugs / multi-deck truck',
    categoryPath: '/wholesale-ground-covers/',
    speciesPath: '/plants/mexican-korean-lawn-grass/',
  },
  {
    id: 'agroforestry-timber',
    categoryGroup: 'Agroforestry',
    title: 'Agroforestry, Timber & CPCB Greenbelt Saplings',
    popularVarieties: 'Burma Teak, Malabar Neem (Melia Dubia), Red Sanders, Sandalwood, Mahogany',
    bagAndRootGrade: '6"×8" to 8"×10" Polybag',
    dispatchHeight: '2 – 5 ft forestry sapling',
    minWholesaleLot: '300+ saplings',
    truckCapacityRef: '3,500 – 5,500 saplings / 17ft truck',
    categoryPath: '/wholesale-agroforestry-plants/',
  },
];

export const CONTAINER_BAG_SPECS = [
  {
    grade: '4"–6" Root Plugs & Sleeves',
    weightRange: '0.6 – 1.2 kg per bag',
    typicalPlants: 'Wedelia, Alternanthera, Syngonium bio-wall plugs, small forestry saplings',
    truck17ftCapacity: '5,000 – 8,000 units',
    truck32ftCapacity: '12,000 – 18,000 units',
  },
  {
    grade: '7"–10" Standard Polybags',
    weightRange: '1.8 – 4.5 kg per bag',
    typicalPlants: 'Flowering shrubs, Bougainvillea, Mango/Guava grafts, Indoor foliage, Hedge rows',
    truck17ftCapacity: '1,800 – 3,500 units',
    truck32ftCapacity: '4,500 – 7,500 units',
  },
  {
    grade: '12"–16" Commercial Grow Bags',
    weightRange: '7 – 22 kg per bag',
    typicalPlants: '6–8 ft avenue saplings, Golden Bamboo, Areca clumps, 2-yr bush fruit trees',
    truck17ftCapacity: '450 – 1,100 units',
    truck32ftCapacity: '1,100 – 2,200 units',
  },
  {
    grade: '18"–30" HDPE / Field Root-Balls',
    weightRange: '35 – 120+ kg per specimen',
    typicalPlants: '10–20 ft Royal & Foxtail Palms, Bismarckia, Ficus Topiaries, NHAI avenue trees',
    truck17ftCapacity: '80 – 220 specimens',
    truck32ftCapacity: '200 – 480 specimens',
  },
];

export const WHOLESALE_ESTIMATOR_CATEGORIES = [
  { id: 'avenue', label: 'Avenue & Shade Trees (Tabebuia, Neem, Peltophorum, Terminalia)' },
  { id: 'palms', label: 'Architectural Palms (Foxtail, Royal, Areca, Bismarckia)' },
  { id: 'fruit', label: 'Commercial Fruit Grafts (Mango, Guava, Coconut, Lemon)' },
  { id: 'flowering', label: 'Flowering Shrubs & Hedges (Bougainvillea, Hibiscus, Ixora)' },
  { id: 'indoor', label: 'Indoor Polyhouse Foliage (Snake, ZZ, Aglaonema, Fiddle Leaf)' },
  { id: 'bamboo', label: 'Bamboo & Privacy Screens (Golden Bamboo, Multiplex)' },
  { id: 'groundcover', label: 'Groundcovers & Lawn Turf (Wedelia, Mondo Grass, Korean Turf)' },
] as const;

export const WHOLESALE_BAG_GRADES = [
  { id: 'sleeve', label: '6"–8" Polybag / Plug (1–2.5 ft)', per17ft: 3600, per32ft: 7500, craneNeeded: false },
  { id: 'medium', label: '10"–12" Commercial Bag (3–5 ft)', per17ft: 1300, per32ft: 2800, craneNeeded: false },
  { id: 'large', label: '14"–18" HDPE Grow Bag (6–9 ft)', per17ft: 450, per32ft: 950, craneNeeded: false },
  { id: 'specimen', label: '21"–30" Field Root-Ball (10–20 ft)', per17ft: 120, per32ft: 260, craneNeeded: true },
] as const;
