import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Link } from '../context/RouterContext';
import { StateLocationData } from '../types';
import {
  CITY_LOCATIONS,
  NURSERY_CONTACT,
  STATE_LOCATIONS,
  REGIONAL_MATRIX_CATEGORIES,
  REGIONAL_MATRIX_ROUTES,
} from '../data/nurseryData';
import { CONTAINER_BAG_SPECS } from '../data/wholesaleCatalogData';
import { SITE_URL, toCanonicalUrl } from '../seo/seoConfig';
import {
  MapPin,
  Truck,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShoppingBag,
  MessageCircle,
  Sprout,
  Phone,
  ShieldCheck,
  FileSpreadsheet,
} from 'lucide-react';

interface StateLocationPageProps {
  stateData: StateLocationData;
  onOpenQuoteModal: (topic?: string) => void;
}

export const StateLocationPage: React.FC<StateLocationPageProps> = ({
  stateData,
  onOpenQuoteModal,
}) => {
  const matchedCities = CITY_LOCATIONS.filter(
    (c) =>
      c.state.toLowerCase().includes(stateData.state.split('&')[0].trim().toLowerCase()) ||
      (stateData.slug === 'delhi-ncr' && c.slug === 'new-delhi')
  );

  const matrixCitiesInState = matchedCities.filter((c) =>
    REGIONAL_MATRIX_ROUTES.some((r) => r.citySlug === c.slug)
  );

  const otherStates = STATE_LOCATIONS.filter((s) => s.slug !== stateData.slug);

  const serviceSchema = {
    '@type': 'Service',
    name: `Wholesale Plant Nursery & Direct Supply in ${stateData.state}`,
    serviceType: 'Wholesale & Garden Plant Nursery Delivery',
    category: 'Wholesale Plant Nursery & Bulk Distribution',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: stateData.state,
      },
      ...stateData.keyDistrictsServed.map((district) => ({
        '@type': 'Place',
        name: district,
      })),
    ],
    description: stateData.metaDesc,
    url: toCanonicalUrl(stateData.path),
  };

  return (
    <div className="bg-[#FAF8F4]">
      <SeoHead
        title={stateData.title}
        description={stateData.metaDesc}
        keywords={stateData.keywords}
        canonicalPath={stateData.path}
        pageType="CollectionPage"
        breadcrumbs={[
          { label: 'Locations', href: '/locations/' },
          { label: stateData.state },
        ]}
        faqs={stateData.faqs}
        geoPlacename={`${stateData.state}, India`}
        jsonLd={serviceSchema}
      />

      <Breadcrumbs
        items={[
          { label: 'Locations', href: '/locations/' },
          { label: stateData.state },
        ]}
      />

      {/* Hero Section */}
      <section className="py-14 lg:py-20 bg-[#0B1E17] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#DFC07A] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <Truck className="w-3.5 h-3.5" />
            <span>{stateData.zone}</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#FAF8F4] leading-tight text-balance">
            {stateData.heroH1}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            {stateData.heroSub}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs text-stone-200">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
              <Clock className="w-3.5 h-3.5 text-[#DFC07A]" />
              <span>{stateData.transitTime}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
              <MapPin className="w-3.5 h-3.5 text-[#DFC07A]" />
              <span>{stateData.highwayCorridors}</span>
            </span>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenQuoteModal(`${stateData.state} Wholesale Dispatch`)}
              className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] text-white min-h-[46px] px-6 text-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Request {stateData.state} Estimate</span>
            </button>
            <Link
              href="/wholesale-price-list/"
              className="btn-secondary border-white/35 text-white hover:bg-white/10 min-h-[46px] px-5 text-xs inline-flex items-center gap-2"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#DFC07A]" />
              <span>Bag Sizes &amp; Truckload Guide</span>
            </Link>
            <a
              href={
                stateData.slug === 'andhra-pradesh'
                  ? NURSERY_CONTACT.visakhapatnamWhatsappUrl
                  : NURSERY_CONTACT.whatsappUrl
              }
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp min-h-[46px] px-5 text-xs"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp State Supply Desk</span>
            </a>
          </div>
        </div>
      </section>

      {/* State Freight Assurance Strip */}
      <section className="py-6 bg-[#122B22] text-stone-200 border-b border-[#1E4033]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#DFC07A] shrink-0" />
            <span>Direct Kadiyam Farm-Gate Pricing (Zero Brokers)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Truck className="w-4 h-4 text-[#DFC07A] shrink-0" />
            <span>14ft, 20ft &amp; 24ft–32ft Multi-Tier Freight Fleet</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Sprout className="w-4 h-4 text-[#DFC07A] shrink-0" />
            <span>Polymer Root-Ball Hydration &amp; Shade-Net Staging</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#DFC07A] shrink-0" />
            <span>GST Tax Invoice, Bilty &amp; Interstate E-Way Bill</span>
          </div>
        </div>
      </section>

      {/* City Hubs in This State (if any) */}
      {matchedCities.length > 0 && (
        <section className="py-12 bg-[#F2EEE4] border-b border-[#E3DFD4]">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B]">
                  DEDICATED CITY &amp; DISTRICT SUPPLY HUBS
                </span>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22] mt-1">
                  Active City Routes in {stateData.state}
                </h2>
              </div>
              {stateData.slug === 'andhra-pradesh' && (
                <a
                  href={`tel:${NURSERY_CONTACT.visakhapatnamRawPhone}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#122B22] text-[#FAF8F4] text-xs font-semibold hover:bg-[#1E4E3B] shrink-0"
                >
                  <Phone className="w-3.5 h-3.5 text-[#DFC07A]" />
                  <span>Vizag &amp; Srikakulam Desk: {NURSERY_CONTACT.visakhapatnamPhone}</span>
                </a>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {matchedCities.map((city) => (
                <Link
                  key={city.slug}
                  href={city.path}
                  className="p-5 bg-white rounded-xl border border-[#E3DFD4] hover:border-[#122B22] transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif-editorial text-lg font-bold text-[#122B22] group-hover:text-[#1E4E3B]">
                        {city.city === 'Visakhapatnam' ? 'Visakhapatnam (Vizag)' : city.city}
                      </h3>
                      <span className="text-[10px] font-semibold text-[#B86B45] bg-[#FAF8F4] px-2 py-0.5 rounded border border-[#E3DFD4]">
                        {city.transitTime.split(' ')[0]} {city.transitTime.split(' ')[1] || ''}
                      </span>
                    </div>
                    <p className="text-xs text-[#515E55] mt-2 line-clamp-2">{city.heroSub}</p>
                  </div>
                  <div className="mt-4 pt-2 border-t border-[#E3DFD4] text-xs font-semibold text-[#1E4E3B] inline-flex items-center gap-1">
                    <span>Open {city.city} Wholesale Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>

            {matrixCitiesInState.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[#E3DFD4]">
                <div className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B] mb-3">
                  Direct Category × City Supply Guides in {stateData.state}:
                </div>
                <div className="flex flex-wrap gap-2">
                  {matrixCitiesInState.slice(0, 3).flatMap((city) =>
                    REGIONAL_MATRIX_CATEGORIES.slice(0, 4).map((mat) => (
                      <Link
                        key={`${mat.matrixSlug}-${city.slug}`}
                        href={`/wholesale/${mat.matrixSlug}-${city.slug}/`}
                        className="px-3 py-1.5 rounded-lg bg-white border border-[#E3DFD4] text-xs font-medium text-[#122B22] hover:border-[#122B22] transition-colors"
                      >
                        {mat.titlePrefix} in {city.city} →
                      </Link>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Climate Adaptation & Recommended Collections */}
      <section className="py-14 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B]">
                REGIONAL HORTICULTURE
              </span>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22] mt-1">
                Climate Suitability &amp; Buyer Support in {stateData.state}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#515E55] leading-relaxed">
                {stateData.regionalClimateNotes}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#E3DFD4]">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B86B45] mb-2">
                <Sprout className="w-4 h-4" />
                <span>HOME GARDENS, RESELLERS &amp; ESTATE SUPPLY</span>
              </div>
              <p className="text-sm text-[#515E55] leading-relaxed">
                {stateData.homeGardenAndRetailNotes}
              </p>
            </div>

            <div>
              <h3 className="font-serif-editorial text-xl font-bold text-[#122B22] mb-3">
                Major Regions &amp; Districts Covered
              </h3>
              <ul className="space-y-2 text-sm text-[#1C241E]">
                {stateData.keyDistrictsServed.map((district) => (
                  <li key={district} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1E4E3B] mt-0.5 shrink-0" />
                    <span>{district}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22]">
              Top-Selling Plant Collections for {stateData.state}
            </h2>
            <div className="space-y-3.5">
              {stateData.recommendedCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/${cat.slug}/`}
                  className="block p-5 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4] hover:border-[#122B22] transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif-editorial text-lg font-bold text-[#122B22] group-hover:text-[#1E4E3B]">
                      {cat.name}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[#B86B45]" />
                  </div>
                  <p className="text-xs sm:text-sm text-[#515E55] mt-1">{cat.whyFits}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Container & Freight Load Specs to State */}
      <section className="py-12 bg-[#FAF8F4] border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B]">
                WHOLESALE GRADES &amp; TRUCKLOAD DISPATCH
              </span>
              <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22] mt-1">
                Dispatch Formats for {stateData.state} Projects
              </h2>
            </div>
            <Link
              href="/wholesale-price-list/"
              className="text-xs font-semibold text-[#B86B45] hover:underline inline-flex items-center gap-1"
            >
              <span>Calculate Truckload &amp; BOQ Quantities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTAINER_BAG_SPECS.map((spec) => (
              <div
                key={spec.grade}
                className="p-5 bg-white rounded-xl border border-[#E3DFD4] space-y-2"
              >
                <div className="text-sm font-bold text-[#122B22]">{spec.grade}</div>
                <p className="text-xs text-[#515E55]">{spec.typicalPlants}</p>
                <div className="pt-2 border-t border-[#E3DFD4] text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-[#515E55]">17ft Truck:</span>
                    <span className="font-semibold text-[#122B22]">{spec.truck17ftCapacity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#515E55]">32ft Trailer:</span>
                    <span className="font-semibold text-[#1E4E3B]">{spec.truck32ftCapacity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs + Other State Hubs */}
      <section className="py-14 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22] mb-5">
              Frequently Asked Questions: Dispatching Plants to {stateData.state}
            </h2>
            <div className="space-y-4">
              {stateData.faqs.map((faq, idx) => (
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

          <div className="pt-8 border-t border-[#E3DFD4]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#515E55] mb-3">
              Explore Other Indian States We Supply From Kadiyam:
            </h3>
            <div className="flex flex-wrap gap-2">
              {otherStates.map((st) => (
                <Link
                  key={st.slug}
                  href={st.path}
                  className="px-3.5 py-2 rounded-lg bg-[#FAF8F4] border border-[#E3DFD4] text-xs font-medium text-[#122B22] hover:border-[#122B22] transition-colors"
                >
                  Wholesale Plants in {st.state} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
