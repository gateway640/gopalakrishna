import React from 'react';
import { motion } from 'framer-motion';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { PlantCategory } from '../types';
import { FEATURED_PLANTS, NURSERY_CONTACT } from '../data/nurseryData';
import { SafeImage } from '../components/common/SafeImage';
import { ShoppingBag, MessageCircle, CheckCircle2, ArrowRight, ShieldCheck, Sun, Droplets, Ruler } from 'lucide-react';
import { Link } from '../context/RouterContext';

interface CategoryDetailPageProps {
  category: PlantCategory;
  onOpenQuoteModal: (categoryName?: string) => void;
}

export const CategoryDetailPage: React.FC<CategoryDetailPageProps> = ({ category, onOpenQuoteModal }) => {
  const matchingPlants = FEATURED_PLANTS.filter(
    (p) => p.category === category.id || category.name.toLowerCase().includes(p.category.replace('-', ' '))
  );

  const seoTitle = `${category.name} Wholesale Supplier India | Kadiyam Nursery`;
  const seoDesc = `Wholesale ${category.name.toLowerCase()} direct from Kadiyam, Andhra Pradesh. High-vigor stock for landscapers, builders, resorts, and commercial projects across India.`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: category.name,
    description: category.longDesc,
    category: 'Plants & Horticulture',
    image: category.image,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      offerCount: category.varietyCount,
      seller: {
        '@type': 'GardenStore',
        name: 'Sri Gopala Krishna Nursery',
        telephone: '+918688645451',
      },
    },
  };

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title={seoTitle}
        description={seoDesc}
        canonicalPath={`/${category.slug}/`}
        jsonLd={schema}
      />

      <Breadcrumbs
        items={[
          { label: 'Plant Catalogue', href: '/plant-catalogue/' },
          { label: category.name },
        ]}
      />

      {/* Hero Banner */}
      <section className="py-14 lg:py-20 bg-[#06140F] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#B86B45]">
                {category.varietyCount} Cultivated in Kadiyam
              </span>
              <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#F7F5EE] mt-2 leading-tight">
                Wholesale {category.name} in India
              </h1>
              <p className="mt-4 text-base text-stone-200 leading-relaxed font-light">
                {category.longDesc}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  onClick={() => onOpenQuoteModal(category.name)}
                  className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white min-h-[46px] px-6 text-xs"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Request Wholesale Quotation</span>
                </button>
                <a
                  href={`https://wa.me/919866594908?text=Hello%20Sri%20Gopala%20Krishna%20Nursery,%20I%20am%20enquiring%20about%20wholesale%20${encodeURIComponent(category.name)}%20supply.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp min-h-[46px] px-5 text-xs"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden shadow-2xl border border-emerald-800/40 aspect-[16/11]">
                <SafeImage
                  src={category.image}
                  alt={category.name}
                  aspectRatio="aspect-[16/11]"
                  categoryTag={category.name}
                  priority={true}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications & Packaging */}
      <section className="py-14 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B] mb-2">
                Commercial Uses
              </div>
              <ul className="space-y-1.5 text-xs text-[#242923]">
                {category.commercialApplications.map((app, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1E4E3B] shrink-0" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B] mb-2">
                Packaging & Road Transit
              </div>
              <p className="text-xs text-[#60685F] leading-relaxed">
                {category.packagingMethod}
              </p>
            </div>

            <div className="p-6 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B] mb-2">
                Soil & Site Suitability
              </div>
              <p className="text-xs text-[#60685F] leading-relaxed">
                {category.soilSuitability}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Cultivars List */}
      <section className="py-16 bg-[#F7F5EE] border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15]">
              Popular {category.name} Cultivars in Stock
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#60685F]">
              Select cultivars propagated in our Kadiyam nursery for bulk orders.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {category.popularVarieties.map((variety, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5, scale: 1.016 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="plant-card-lift p-4 bg-white rounded-xl border border-[#E1E5DC] shadow-sm flex items-center justify-between"
              >
                <div>
                  <div className="font-semibold text-sm text-[#081B15]">{variety}</div>
                  <div className="text-[11px] text-[#60685F]">Grown in Kadiyam Delta soil</div>
                </div>
                <button
                  onClick={() => onOpenQuoteModal(variety)}
                  className="text-xs font-semibold text-[#1E4E3B] hover:text-[#081B15] flex items-center gap-1"
                >
                  <span>Quote</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-[#06140F] text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white">
            Need Wholesale {category.name} for Your Project?
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-200">
            Share your required quantities and destination city. We will confirm batch availability and prepare an itemized estimate.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <button
              onClick={() => onOpenQuoteModal(category.name)}
              className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white text-xs py-2.5 px-6"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Get Wholesale Quote</span>
            </button>
            <Link href="/plant-categories/" className="btn-secondary border-white/40 text-white hover:bg-white/10 text-xs py-2.5 px-5">
              Back to Categories
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
