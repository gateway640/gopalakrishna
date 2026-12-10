import React from 'react';
import { motion } from 'framer-motion';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { PlantCategory } from '../types';
import { CITY_LOCATIONS, FEATURED_PLANTS, PLANT_SPECIES } from '../data/nurseryData';
import { SafeImage } from '../components/common/SafeImage';
import { SITE_URL, toCanonicalUrl } from '../seo/seoConfig';
import {
  ShoppingBag,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Sun,
  Droplets,
  Ruler,
  MapPin,
} from 'lucide-react';
import { Link } from '../context/RouterContext';

interface CategoryDetailPageProps {
  category: PlantCategory;
  onOpenQuoteModal: (categoryName?: string) => void;
}

export const CategoryDetailPage: React.FC<CategoryDetailPageProps> = ({
  category,
  onOpenQuoteModal,
}) => {
  const matchingPlants = FEATURED_PLANTS.filter(
    (p) =>
      p.category === category.id ||
      category.name.toLowerCase().includes(p.category.replace('-', ' '))
  );
  const categorySpecies = PLANT_SPECIES.filter((s) => s.categorySlug === category.slug);

  const seoTitle = `${category.name} Nursery & Wholesale | Sri Gopala Krishna Nursery`;
  const seoDesc = `Buy healthy ${category.name.toLowerCase()} direct from Sri Gopala Krishna Nursery in Kadiyam, Andhra Pradesh. Popular varieties include ${category.popularVarieties
    .slice(0, 4)
    .join(', ')} — delivered to Visakhapatnam (Vizag), Srikakulam, Hyderabad & across India.`;

  const categoryFaqs = [
    {
      question: `Which ${category.name.toLowerCase()} varieties are grown at Sri Gopala Krishna Nursery?`,
      answer: `We cultivate ${category.varietyCount} including ${category.popularVarieties.join(', ')} in nutrient-rich Godavari alluvial soil at our Kadiyam nursery.`,
    },
    {
      question: `Do you supply ${category.name.toLowerCase()} to Visakhapatnam (Vizag), Srikakulam, and across India?`,
      answer: `Yes! We deliver ${category.name.toLowerCase()} across Visakhapatnam (Vizag), Srikakulam, Vizianagaram, Rajahmundry, Vijayawada, Hyderabad, Bengaluru, Chennai, and all 28+ Indian states with protective moisture-polymer root packaging.`,
    },
    {
      question: `What soil and packaging standards are used for ${category.name.toLowerCase()}?`,
      answer: `Soil suitability: ${category.soilSuitability} Packaging method: ${category.packagingMethod}`,
    },
  ];

  const schema = {
    '@type': 'Service',
    name: `${category.name} — Nursery & Wholesale Supply`,
    serviceType: 'Botanical Nursery & Plant Supply',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: 'India',
    description: category.longDesc,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: category.name,
      itemListElement: category.popularVarieties.map((variety) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Thing',
          name: variety,
          description: `${variety} grown at Sri Gopala Krishna Nursery, Kadiyam`,
          url: toCanonicalUrl(`/${category.slug}/`),
        },
      })),
    },
  };

  const priorityCities = CITY_LOCATIONS.filter((c) =>
    ['visakhapatnam', 'srikakulam', 'hyderabad', 'bengaluru', 'chennai', 'mumbai'].includes(c.slug)
  );

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title={seoTitle}
        description={seoDesc}
        keywords={`${category.name}, ${category.popularVarieties.join(', ')}, ${category.name} Kadiyam, ${category.name} Vizag, ${category.name} Srikakulam, Sri Gopala Krishna Nursery`}
        canonicalPath={`/${category.slug}/`}
        pageType="CollectionPage"
        ogImage={category.image}
        ogImageAlt={`${category.name} cultivated at Sri Gopala Krishna Nursery Kadiyam`}
        breadcrumbs={[
          { label: 'Plant Catalogue', href: '/plant-catalogue/' },
          { label: category.name },
        ]}
        faqs={categoryFaqs}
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
                {category.name} — Nursery &amp; Wholesale Supply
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
                  alt={`${category.name} — ${category.shortDesc}`}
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
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B] mb-2">
                Commercial &amp; Garden Uses
              </h2>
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
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B] mb-2">
                Packaging &amp; Road Transit
              </h2>
              <p className="text-xs text-[#60685F] leading-relaxed">
                {category.packagingMethod}
              </p>
            </div>

            <div className="p-6 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC]">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B] mb-2">
                Soil &amp; Site Suitability
              </h2>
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
              Select cultivars propagated in our Kadiyam nursery for home gardens, orchards, and bulk commercial projects.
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
                  <h3 className="font-semibold text-sm text-[#081B15]">{variety}</h3>
                  <div className="text-[11px] text-[#60685F]">Grown in Kadiyam Delta soil</div>
                </div>
                <button
                  onClick={() => onOpenQuoteModal(variety)}
                  className="text-xs font-semibold text-[#1E4E3B] hover:text-[#081B15] flex items-center gap-1 cursor-pointer"
                >
                  <span>Quote</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </motion.div>
            ))}
          </div>

          {categorySpecies.length > 0 && (
            <div className="mt-12 pt-10 border-t border-[#E1E5DC]">
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#081B15] mb-6">
                In-Depth Species Guides in {category.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {categorySpecies.map((sp) => (
                  <Link
                    key={sp.slug}
                    href={`/plants/${sp.slug}/`}
                    className="p-5 bg-white rounded-xl border border-[#E1E5DC] hover:border-[#081B15] transition-colors flex flex-col justify-between group"
                  >
                    <div>
                      <div className="text-[11px] font-mono italic text-[#1E4E3B]">
                        {sp.botanicalName}
                      </div>
                      <h3 className="font-serif-editorial text-base font-bold text-[#081B15] group-hover:text-[#1E4E3B] mt-1">
                        {sp.name}
                      </h3>
                      <p className="text-xs text-[#60685F] mt-1.5 line-clamp-2">
                        {sp.summary}
                      </p>
                    </div>
                    <div className="mt-4 pt-2 border-t border-[#E1E5DC] text-xs font-semibold text-[#B86B45] inline-flex items-center gap-1">
                      <span>View Botanical Specs &amp; Care</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchingPlants.length > 0 && (
            <div className="mt-12 pt-10 border-t border-[#E1E5DC]">
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#081B15] mb-6">
                Featured Specimen Grades
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {matchingPlants.map((plant) => (
                  <div
                    key={plant.id}
                    className="p-6 bg-white rounded-2xl border border-[#E1E5DC] flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs font-mono italic text-[#1E4E3B]">
                        {plant.botanicalName}
                      </div>
                      <h3 className="font-serif-editorial text-lg font-bold text-[#081B15] mt-1">
                        {plant.name}
                      </h3>
                      <p className="text-xs text-[#60685F] mt-2 leading-relaxed">
                        {plant.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-[#242923]">
                        <span className="inline-flex items-center gap-1">
                          <Sun className="w-3.5 h-3.5 text-amber-600" />
                          {plant.sunlight}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Droplets className="w-3.5 h-3.5 text-blue-600" />
                          {plant.waterNeed} Water
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Ruler className="w-3.5 h-3.5 text-[#1E4E3B]" />
                          {plant.matureHeight}
                        </span>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#E1E5DC] flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] text-[#60685F]">
                        Sizes: {plant.containerSizes.join(' · ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenQuoteModal(plant.name)}
                        className="text-xs font-semibold text-[#B86B45] hover:underline cursor-pointer"
                      >
                        Request Rate →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Regional Supply Links & FAQs */}
      <section className="py-14 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E4E3B] mb-3">
              <MapPin className="w-4 h-4 text-[#B86B45]" />
              <span>DIRECT DISPATCH TO MAJOR CITIES</span>
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold text-[#081B15] mb-4">
              Order {category.name} Across Andhra Pradesh &amp; India
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {priorityCities.map((city) => (
                <Link
                  key={city.slug}
                  href={city.path}
                  className="px-3.5 py-2 rounded-lg bg-[#FAF8F5] border border-[#E1E5DC] text-xs font-medium text-[#081B15] hover:border-[#081B15] transition-colors"
                >
                  {category.name.split('&')[0].trim()} in{' '}
                  {city.city === 'Visakhapatnam' ? 'Visakhapatnam (Vizag)' : city.city} →
                </Link>
              ))}
            </div>
          </div>

          <div className="max-w-3xl">
            <h2 className="font-serif-editorial text-2xl font-bold text-[#081B15] mb-6">
              Frequently Asked Questions: {category.name}
            </h2>
            <div className="space-y-4">
              {categoryFaqs.map((faq, idx) => (
                <div key={idx} className="p-5 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC]">
                  <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#60685F] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-[#06140F] text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white">
            Need {category.name} for Your Garden or Project?
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-200">
            Share your required quantities and destination city. We will confirm batch availability and prepare an itemized estimate.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onOpenQuoteModal(category.name)}
              className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white text-xs py-2.5 px-6"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Get Wholesale Quote</span>
            </button>
            <Link
              href="/plant-categories/"
              className="btn-secondary border-white/40 text-white hover:bg-white/10 text-xs py-2.5 px-5"
            >
              Back to Categories
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
