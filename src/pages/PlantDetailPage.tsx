import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SafeImage } from '../components/common/SafeImage';
import { Link } from '../context/RouterContext';
import { PlantSpeciesDetail } from '../types';
import { CITY_LOCATIONS, NURSERY_CONTACT, PLANT_SPECIES } from '../data/nurseryData';
import { SITE_URL, toAbsoluteUrl, toCanonicalUrl } from '../seo/seoConfig';
import {
  Sun,
  Droplets,
  Ruler,
  Layers,
  Sprout,
  MapPin,
  CheckCircle2,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
  Phone,
} from 'lucide-react';

interface PlantDetailPageProps {
  species: PlantSpeciesDetail;
  onOpenQuoteModal: (topic?: string) => void;
}

export const PlantDetailPage: React.FC<PlantDetailPageProps> = ({
  species,
  onOpenQuoteModal,
}) => {
  const canonicalPath = `/plants/${species.slug}/`;
  const priorityCities = CITY_LOCATIONS.filter((c) =>
    ['visakhapatnam', 'srikakulam', 'vizianagaram', 'kakinada', 'rajahmundry', 'hyderabad', 'bengaluru', 'chennai'].includes(
      c.slug
    )
  );

  const relatedSpecies = PLANT_SPECIES.filter(
    (item) => item.slug !== species.slug && item.categorySlug === species.categorySlug
  ).slice(0, 3);

  const fallbackRelated =
    relatedSpecies.length >= 3
      ? relatedSpecies
      : PLANT_SPECIES.filter((item) => item.slug !== species.slug).slice(0, 3);

  const productAndServiceSchema = [
    {
      '@type': 'Product',
      '@id': `${toCanonicalUrl(canonicalPath)}#product`,
      name: species.name,
      alternateName: [species.botanicalName, species.localNames],
      description: `${species.summary} ${species.horticulturalOverview}`,
      image: [toAbsoluteUrl(species.image)],
      category: species.categoryLabel,
      brand: {
        '@type': 'Brand',
        name: NURSERY_CONTACT.businessName,
      },
      manufacturer: {
        '@id': `${SITE_URL}/#organization`,
      },
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Botanical Name', value: species.botanicalName },
        { '@type': 'PropertyValue', name: 'Sunlight', value: species.sunlight },
        { '@type': 'PropertyValue', name: 'Watering', value: species.waterNeed },
        { '@type': 'PropertyValue', name: 'Mature Height', value: species.matureHeight },
        { '@type': 'PropertyValue', name: 'Recommended Spacing', value: species.recommendedSpacing },
      ],
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        url: toCanonicalUrl(canonicalPath),
        seller: { '@id': `${SITE_URL}/#organization` },
        areaServed: 'IN',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'INR',
          description: 'Direct Kadiyam nursery pricing based on bag size, maturity height, and quantity.',
        },
      },
    },
  ];

  const seoTitle = `${species.name} — Nursery & Wholesale | Sri Gopala Krishna Nursery Kadiyam`;
  const seoDesc = `${species.summary} Direct Kadiyam provenance for home gardens, orchards & commercial landscaping across Visakhapatnam (Vizag), Srikakulam, Andhra Pradesh & India.`;

  return (
    <div className="bg-[#FAF8F4]">
      <SeoHead
        title={seoTitle}
        description={seoDesc}
        keywords={`${species.keywords}, ${species.botanicalName}, Sri Gopala Krishna Nursery, Kadiyam Plants Nursery`}
        canonicalPath={canonicalPath}
        pageType="ItemPage"
        ogImage={species.image}
        ogImageAlt={`${species.name} (${species.botanicalName}) grown at Sri Gopala Krishna Nursery Kadiyam`}
        breadcrumbs={[
          { label: 'Plant Catalogue', href: '/plant-catalogue/' },
          { label: species.categoryLabel, href: `/${species.categorySlug}/` },
          { label: species.name },
        ]}
        faqs={species.faqs}
        jsonLd={productAndServiceSchema}
      />

      <Breadcrumbs
        items={[
          { label: 'Plant Catalogue', href: '/plant-catalogue/' },
          { label: species.categoryLabel, href: `/${species.categorySlug}/` },
          { label: species.name },
        ]}
      />

      {/* Hero Specimen Overview */}
      <section className="py-12 lg:py-18 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#E3DFD4] bg-[#F2EEE4] shadow-md aspect-[4/3]">
                <SafeImage
                  src={species.image}
                  alt={`${species.name} — ${species.botanicalName} cultivated in Kadiyam`}
                  aspectRatio="aspect-[4/3]"
                  categoryTag={species.categoryLabel}
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#515E55]">
                <span>Direct Field &amp; Polyhouse Stock · Kadiyam, Andhra Pradesh</span>
                <span className="font-semibold text-[#1E4E3B]">{species.plantsPerAcreOrUnit}</span>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2ECE5] text-[#122B22] text-xs font-semibold uppercase tracking-wider">
                <Sprout className="w-3.5 h-3.5 text-[#1E4E3B]" />
                <span>{species.categoryLabel}</span>
              </div>

              <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#122B22] leading-tight">
                {species.name}
              </h1>

              <p className="text-sm font-medium text-[#8A5A36]">
                Botanical Name: <em className="italic">{species.botanicalName}</em>
                <span className="mx-2 text-stone-300">|</span>
                Local / Trade Names: <span className="text-[#122B22]">{species.localNames}</span>
              </p>

              <p className="text-base text-[#515E55] leading-relaxed">
                {species.headline}. {species.summary}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4]">
                  <Sun className="w-4 h-4 text-[#B86B45] mb-1" />
                  <div className="text-[10px] uppercase tracking-wider text-[#60685F] font-semibold">Sunlight</div>
                  <div className="text-xs font-bold text-[#122B22] mt-0.5">{species.sunlight}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4]">
                  <Droplets className="w-4 h-4 text-[#1E4E3B] mb-1" />
                  <div className="text-[10px] uppercase tracking-wider text-[#60685F] font-semibold">Watering</div>
                  <div className="text-xs font-bold text-[#122B22] mt-0.5">{species.waterNeed}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4]">
                  <Ruler className="w-4 h-4 text-[#B86B45] mb-1" />
                  <div className="text-[10px] uppercase tracking-wider text-[#60685F] font-semibold">Mature Height</div>
                  <div className="text-xs font-bold text-[#122B22] mt-0.5">{species.matureHeight}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4]">
                  <Layers className="w-4 h-4 text-[#1E4E3B] mb-1" />
                  <div className="text-[10px] uppercase tracking-wider text-[#60685F] font-semibold">Bags &amp; Sizes</div>
                  <div className="text-xs font-bold text-[#122B22] mt-0.5">{species.containerSizes.length} Grades</div>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal(species.name)}
                  className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] text-white min-h-[46px] px-6 text-xs"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Request Live Photos &amp; Estimate</span>
                </button>

                <a
                  href={`https://wa.me/919866594908?text=${encodeURIComponent(
                    `Hello Sri Gopala Krishna Nursery, I am enquiring about ${species.name} (${species.botanicalName}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp min-h-[46px] px-5 text-xs"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>WhatsApp Kadiyam Farm</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Horticultural Deep-Dive & Technical Matrix */}
      <section className="py-14 bg-[#FAF8F4] border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white p-7 rounded-2xl border border-[#E3DFD4]">
              <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22]">
                Horticultural Profile &amp; Kadiyam Provenance
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#515E55] leading-relaxed">
                {species.horticulturalOverview}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E3DFD4] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="font-bold uppercase tracking-wider text-[#1E4E3B] block mb-1">
                    Recommended Soil Mix
                  </span>
                  <p className="text-[#515E55] leading-relaxed">{species.soilType}</p>
                </div>
                <div>
                  <span className="font-bold uppercase tracking-wider text-[#1E4E3B] block mb-1">
                    Planting Spacing &amp; Density
                  </span>
                  <p className="text-[#515E55] leading-relaxed">
                    {species.recommendedSpacing}. Reference: {species.plantsPerAcreOrUnit}.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-[#E3DFD4]">
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#122B22]">
                Visakhapatnam (Vizag), Srikakulam &amp; Coastal Andhra Adaptability
              </h2>
              <p className="mt-2 text-sm text-[#515E55] leading-relaxed">
                {species.coastalAndhraSuitability}
              </p>
              <div className="mt-4 pt-4 border-t border-[#E3DFD4] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#122B22]">
                  Need coastal recommendations along NH-16 (Vizag / Srikakulam / Kakinada)?
                </span>
                <a
                  href={`tel:${NURSERY_CONTACT.visakhapatnamRawPhone}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D95D24] hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Vizag Region Desk: {NURSERY_CONTACT.visakhapatnamPhone}</span>
                </a>
              </div>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-[#E3DFD4]">
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#122B22] mb-4">
                Field Planting &amp; Establishment Care Protocol
              </h2>
              <ul className="space-y-3">
                {species.plantationCareSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#1C241E]">
                    <span className="w-5 h-5 rounded-full bg-[#122B22] text-[#DFC07A] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed text-[#515E55]">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Sidebar: Container Sizes, Buyer Segments & City Dispatch */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-[#E3DFD4]">
              <h3 className="font-serif-editorial text-xl font-bold text-[#122B22] mb-3">
                Available Bag &amp; Specimen Sizes
              </h3>
              <ul className="space-y-2.5 text-sm text-[#1C241E]">
                {species.containerSizes.map((size) => (
                  <li key={size} className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#FAF8F4] border border-[#E3DFD4]">
                    <CheckCircle2 className="w-4 h-4 text-[#1E4E3B] shrink-0" />
                    <span className="font-medium">{size}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#122B22] text-white p-6 rounded-2xl">
              <h3 className="font-serif-editorial text-xl font-bold text-[#FAF8F4] mb-3">
                Best Suited Applications
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-stone-200">
                {species.idealFor.map((use) => (
                  <li key={use} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DFC07A] mt-2 shrink-0" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/garden-plants/"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFC07A] hover:underline"
              >
                <span>Open Interactive Plant Spacing Calculator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#E3DFD4]">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E4E3B] mb-2">
                <MapPin className="w-4 h-4 text-[#B86B45]" />
                <span>Direct Road Dispatch Destinations</span>
              </div>
              <p className="text-xs text-[#515E55] mb-3">
                View dedicated transit timelines and coastal care pages for {species.name.split('(')[0].trim()}:
              </p>
              <div className="flex flex-wrap gap-2">
                {priorityCities.map((city) => (
                  <Link
                    key={city.slug}
                    href={city.path}
                    className="px-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E3DFD4] text-xs font-medium text-[#122B22] hover:border-[#122B22] transition-colors"
                  >
                    {city.city === 'Visakhapatnam' ? 'Visakhapatnam (Vizag)' : city.city} →
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22] text-center mb-8">
            Frequently Asked Questions: {species.name.split('(')[0].trim()}
          </h2>
          <div className="space-y-4">
            {species.faqs.map((faq, idx) => (
              <div key={idx} className="p-5 bg-[#FAF8F4] rounded-xl border border-[#E3DFD4]">
                <h3 className="font-serif-editorial text-base font-bold text-[#122B22]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#515E55] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Plant Specimens */}
      <section className="py-14 bg-[#FAF8F4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22]">
              Related Nursery Varieties from Kadiyam
            </h2>
            <Link
              href={`/${species.categorySlug}/`}
              className="text-xs font-semibold text-[#D95D24] hover:underline inline-flex items-center gap-1"
            >
              <span>Explore {species.categoryLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fallbackRelated.map((rel) => (
              <Link
                key={rel.slug}
                href={`/plants/${rel.slug}/`}
                className="bg-white rounded-xl border border-[#E3DFD4] overflow-hidden hover:border-[#122B22] transition-colors group"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F2EEE4]">
                  <SafeImage
                    src={rel.image}
                    alt={`${rel.name} (${rel.botanicalName})`}
                    aspectRatio="aspect-[16/10]"
                    categoryTag={rel.categoryLabel}
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif-editorial text-lg font-bold text-[#122B22] group-hover:text-[#1E4E3B]">
                    {rel.name}
                  </h3>
                  <p className="text-xs text-[#60685F] mt-1 line-clamp-2">{rel.summary}</p>
                  <div className="mt-3 text-xs font-semibold text-[#B86B45] inline-flex items-center gap-1">
                    <span>View Horticultural Specs</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
