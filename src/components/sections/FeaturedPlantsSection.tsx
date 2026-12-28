import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { FEATURED_PLANTS, PLANT_CATEGORIES } from '../../data/nurseryData';
import { NURSERY_IMAGES } from '../../data/nurseryImages';
import { PictureImg } from '../common/SafeImage';

const CATEGORY_ROUTE_MAP: Record<string, string> = Object.fromEntries(
  PLANT_CATEGORIES.map((c) => [c.id, `/${c.slug}/`])
);

const PURPOSE_PLANTS = [
  {
    id: 'mango',
    title: 'Mango Plants',
    subtitle: 'GI-tagged Banganapalli, Himayat & commercial grafts fruited in 2–3 seasons.',
    href: '/plants/banganapalli-mango/',
    image: NURSERY_IMAGES.mangoSlide,
  },
  {
    id: 'coconut',
    title: 'Coconut Plants',
    subtitle: 'Early-bearing Tall × Dwarf Deccan hybrids for plantations and estates.',
    href: '/plants/deccan-hybrid-coconut/',
    image: NURSERY_IMAGES.coconutSlide,
  },
  {
    id: 'fruit',
    title: 'Fruit Plants',
    subtitle: 'Taiwan Pink guava, sapota, lemon, water apple & commercial orchard saplings.',
    href: '/wholesale-fruit-plants/',
    image: NURSERY_IMAGES.fruitSlide,
  },
  {
    id: 'flower',
    title: 'Flower Plants',
    subtitle: 'Continuous blooming bougainvilleas, Hawaiian hibiscus & fragrant jasmines.',
    href: '/wholesale-flowering-plants/',
    image: NURSERY_IMAGES.flowerSlide,
  },
  {
    id: 'indoor',
    title: 'Indoor Plants',
    subtitle: '75% shade-net acclimatized Fiddle Leaf Fig, Snake Plant, ZZ & Aglaonemas.',
    href: '/wholesale-indoor-plants/',
    image: NURSERY_IMAGES.indoorSlide,
  },
  {
    id: 'outdoor',
    title: 'Outdoor Plants',
    subtitle: 'Sun-hardened avenue trees, golden bamboo, Conocarpus hedges & topiaries.',
    href: '/wholesale-outdoor-plants/',
    image: NURSERY_IMAGES.outdoorSlide,
  },
];

export const FeaturedPlantsSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#F2EEE4] text-[#1C241E] border-y border-[#E3DFD4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D95D24] mb-3">
              Signature Nursery Stock
            </p>
            <h2
              className="font-serif-editorial font-semibold text-[#122B22] leading-[1.15]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.9rem)' }}
            >
              Plants That Grow With Purpose
            </h2>
          </div>

          <Link
            href="/plant-catalogue/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#122B22] hover:text-[#D95D24] transition-colors shrink-0"
          >
            <span>Explore Full Catalogue ({FEATURED_PLANTS.length * 80}+ Varieties)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Horizontal Editorial Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {PURPOSE_PLANTS.map((plant, index) => {
            const targetHref = CATEGORY_ROUTE_MAP[plant.id] || plant.href;
            return (
              <motion.article
                key={plant.id}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -7, scale: 1.018 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 3) * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group plant-card-lift bg-[#FAF8F4] rounded-2xl overflow-hidden border border-[#E3DFD4] flex flex-col justify-between"
              >
                <div>
                  <div className="overflow-hidden aspect-[4/3] bg-[#E3DFD4]">
                    <PictureImg
                      src={plant.image}
                      alt={`${plant.title} — ${plant.subtitle} | Kadiyam Plants Nursery`}
                      width={392}
                      height={500}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif-editorial text-2xl font-semibold text-[#122B22]">
                      {plant.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#515E55] leading-relaxed">
                      {plant.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link
                    href={targetHref}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#122B22] hover:text-[#D95D24] transition-colors"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
