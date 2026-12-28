import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { NURSERY_IMAGES } from '../../data/nurseryImages';
import { PictureImg } from '../common/SafeImage';

interface CollectionTile {
  title: string;
  subtitle: string;
  href: string;
  image: string;
  featured?: boolean;
}

const COLLECTION_TILES: CollectionTile[] = [
  {
    title: 'Landscaping Plants',
    subtitle: 'Uniform hedges, borders & commercial site greenery',
    href: '/wholesale-landscaping-plants/',
    image: NURSERY_IMAGES.heroPanorama,
    featured: true,
  },
  {
    title: 'Fruit Plants',
    subtitle: 'Banganapalli mango, Taiwan guava & orchard grafts',
    href: '/wholesale-fruit-plants/',
    image: NURSERY_IMAGES.fruitGrafts,
  },
  {
    title: 'Flowering Plants',
    subtitle: 'Bougainvilleas, hibiscus & seasonal bloomers',
    href: '/wholesale-flowering-plants/',
    image: NURSERY_IMAGES.floweringBougainvillea,
  },
  {
    title: 'Avenue Trees',
    subtitle: 'Tabebuia, Peltophorum & straight shade canopies',
    href: '/wholesale-avenue-trees/',
    image: NURSERY_IMAGES.avenueTrees,
  },
  {
    title: 'Ornamental Plants',
    subtitle: 'Vivid crotons, dracaenas & architectural foliage',
    href: '/wholesale-ornamental-plants/',
    image: NURSERY_IMAGES.ornamentalFoliage,
  },
  {
    title: 'Indoor Plants',
    subtitle: 'Shade-net polyhouse foliage & air-purifiers',
    href: '/wholesale-indoor-plants/',
    image: NURSERY_IMAGES.indoorPolyhouse,
  },
  {
    title: 'Outdoor Plants',
    subtitle: 'Sun-hardened hedges & heat-tolerant shrubs',
    href: '/wholesale-outdoor-plants/',
    image: NURSERY_IMAGES.resortLandscape,
  },
  {
    title: 'Bamboo Plants',
    subtitle: 'Golden & green privacy screening clumps',
    href: '/wholesale-bamboo-plants/',
    image: NURSERY_IMAGES.bambooScreens,
  },
  {
    title: 'Medicinal Plants',
    subtitle: 'Tulsi, ashwagandha, aloe vera & herbal garden species',
    href: '/wholesale-medicinal-plants/',
    image: NURSERY_IMAGES.nurseryCare,
  },
  {
    title: 'Palms',
    subtitle: 'Foxtail, Royal, Areca & Bismarckia specimens',
    href: '/wholesale-palm-plants/',
    image: NURSERY_IMAGES.palmsSpecimens,
  },
  {
    title: 'Bonsai',
    subtitle: 'Years-trained sculptural Ficus & flowering specimens',
    href: '/wholesale-bonsai-topiary/',
    image: NURSERY_IMAGES.topiaryBonsai,
  },
  {
    title: 'Topiary',
    subtitle: 'Architectural spheres, spirals & tiered focal forms',
    href: '/wholesale-bonsai-topiary/',
    image: NURSERY_IMAGES.realFarmPhoto,
  },
  {
    title: 'Aquatic Plants',
    subtitle: 'Water lilies, lotuses & marginals for water features',
    href: '/wholesale-cacti-succulents/',
    image: NURSERY_IMAGES.groundCoversTurf,
  },
  {
    title: 'Cacti & Succulents',
    subtitle: 'Blue agaves, golden barrels & xeriscape succulents',
    href: '/wholesale-cacti-succulents/',
    image: NURSERY_IMAGES.succulentsAquatic,
  },
];

export const PlantCategories: React.FC = () => {
  const heroTiles = COLLECTION_TILES.slice(0, 3);
  const secondaryTiles = COLLECTION_TILES.slice(3, 14);

  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F4] text-[#1C241E]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8A2C] mb-3">
              Curated Horticultural Categories
            </p>
            <h2
              className="font-serif-editorial font-semibold text-[#122B22] leading-[1.12]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
            >
              Explore Our Plant Collection
            </h2>
          </div>

          <Link
            href="/plant-catalogue/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#122B22] hover:text-[#D95D24] transition-colors shrink-0"
          >
            <span>Browse Full Plant Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Top Asymmetric Feature Composition (1 Large + 2 Stacked/Balanced) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
          {heroTiles.map((tile, idx) => (
            <motion.div
              key={tile.title}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -7, scale: 1.016 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={
                idx === 0
                  ? 'lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[420px]'
                  : 'lg:col-span-3 aspect-[4/3] lg:aspect-auto lg:min-h-[420px]'
              }
            >
              <Link
                href={tile.href}
                className="group plant-card-lift relative overflow-hidden rounded-2xl bg-[#122B22] block w-full h-full"
              >
                <PictureImg
                  src={tile.image}
                  alt={`${tile.title} — ${tile.subtitle} at Gopala Krishna Nursery Kadiyam`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1D16]/90 via-[#0B1D16]/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#FAF8F4]">
                      {tile.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#FAF8F4]/80 mt-1 line-clamp-2">
                      {tile.subtitle}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Remaining 11 Categories in Crisp Editorial 2/3/4 Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {secondaryTiles.map((tile, idx) => (
            <motion.div
              key={tile.title}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -7, scale: 1.018 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.6,
                delay: (idx % 4) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={tile.href}
                className="group plant-card-lift relative overflow-hidden rounded-xl bg-[#122B22] aspect-[4/3] block"
              >
                <PictureImg
                  src={tile.image}
                  alt={`${tile.title} — ${tile.subtitle} at Gopala Krishna Nursery Kadiyam`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1D16]/90 via-[#0B1D16]/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-2">
                  <div>
                    <h3 className="font-serif-editorial text-lg font-semibold text-[#FAF8F4]">
                      {tile.title}
                    </h3>
                    <p className="text-xs text-[#FAF8F4]/80 mt-0.5 line-clamp-1">
                      {tile.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#DFC07A] shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
