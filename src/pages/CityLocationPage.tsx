import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CityLocationData } from '../types';
import { CITY_LOCATIONS, NURSERY_CONTACT, PLANT_CATEGORIES, STATE_LOCATIONS, REGIONAL_MATRIX_CATEGORIES, REGIONAL_MATRIX_ROUTES } from '../data/nurseryData';
import { SITE_URL } from '../seo/seoConfig';
import {
  ShoppingBag,
  MessageCircle,
  Truck,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import { Link } from '../context/RouterContext';

interface CityLocationPageProps {
  cityData: CityLocationData;
  onOpenQuoteModal: (cityName?: string) => void;
}

export const CityLocationPage: React.FC<CityLocationPageProps> = ({
  cityData,
  onOpenQuoteModal,
}) => {
  const activePhone = cityData.regionalPhone || '+91 86886 45451';
  const activeRawPhone = cityData.regionalRawPhone || NURSERY_CONTACT.primaryPhone;
  const activeWhatsappPhone = cityData.regionalPhone || '+91 98665 94908';
  const activeWhatsappUrl =
    cityData.regionalWhatsappUrl ||
    `https://wa.me/919866594908?text=Hello%20Sri%20Gopala%20Krishna%20Nursery,%20I%20am%20enquiring%20about%20garden%20and%20wholesale%20plants%20delivery%20to%20${encodeURIComponent(cityData.city)}.`;

  const geoPosition = cityData.coordinates
    ? `${cityData.coordinates.lat};${cityData.coordinates.lng}`
    : undefined;

  const nearbyHubs = CITY_LOCATIONS.filter(
    (c) =>
      c.slug !== cityData.slug &&
      (c.state === cityData.state ||
        (['visakhapatnam', 'srikakulam', 'vizianagaram'].includes(cityData.slug) &&
          ['visakhapatnam', 'srikakulam', 'vizianagaram', 'kakinada', 'rajahmundry', 'bhubaneswar'].includes(
            c.slug
          )))
  ).slice(0, 6);

  const matchedState = STATE_LOCATIONS.find(
    (s) => s.state.toLowerCase().includes(cityData.state.toLowerCase()) ||
      (s.slug === 'delhi-ncr' && cityData.slug === 'new-delhi')
  );

  const schema = {
    '@type': 'Service',
    name: `Plant & Garden Nursery Supply in ${cityData.city}`,
    serviceType: 'Retail Garden & Wholesale Plant Nursery Delivery',
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
    areaServed: [
      {
        '@type': 'City',
        name: cityData.city,
        containedInPlace: {
          '@type': 'AdministrativeArea',
          name: cityData.state,
        },
      },
      ...(cityData.areasServed || []).slice(0, 10).map((area) => ({
        '@type': 'Place',
        name: `${area}, ${cityData.city}`,
      })),
    ],
    description: cityData.metaDesc,
  };

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title={cityData.title}
        description={cityData.metaDesc}
        keywords={
          cityData.keywords ||
          `Plant Nursery in ${cityData.city}, Garden Plants ${cityData.city}, Wholesale Plants ${cityData.city}, Sri Gopala Krishna Nursery ${cityData.city}, Kadiyam Plants Nursery`
        }
        canonicalPath={cityData.path}
        breadcrumbs={[
          { label: 'Locations', href: '/locations/' },
          { label: cityData.state, href: matchedState?.path },
          { label: cityData.city },
        ]}
        faqs={cityData.localFaqs}
        geoPlacename={`${cityData.city}, ${cityData.state}, India`}
        geoPosition={geoPosition}
        jsonLd={schema}
      />

      <Breadcrumbs
        items={[
          { label: 'Locations', href: '/locations/' },
          { label: cityData.state, href: matchedState?.path },
          { label: cityData.city },
        ]}
      />

      {/* Hero Header */}
      <section className="py-14 lg:py-20 bg-[#06140F] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#DFC07A] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <Truck className="w-3.5 h-3.5" />
            <span>
              {cityData.zone} · {cityData.transitTime}
            </span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#F7F5EE] leading-tight text-balance">
            {cityData.heroH1}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            {cityData.heroSub}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onOpenQuoteModal(cityData.city)}
              className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white min-h-[46px] px-6 text-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Request Quote for {cityData.city}</span>
            </button>
            <a
              href={`tel:${activeRawPhone}`}
              className="btn-secondary border-white/35 text-white hover:bg-white/10 min-h-[46px] px-5 text-xs"
            >
              <span>Call {cityData.city} Desk: {activePhone}</span>
            </a>
            <a
              href={activeWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp min-h-[46px] px-5 text-xs"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp ({activeWhatsappPhone})</span>
            </a>
          </div>
        </div>
      </section>

      {/* Local Climate Guidance & Recommended Species */}
      <section className="py-16 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B] mb-2">
              HORTICULTURAL CLIMATE ADAPTATION
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15]">
              Selecting Garden &amp; Landscape Plants for {cityData.city}’s Climate
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#60685F] leading-relaxed">
              {cityData.localClimateAdvice}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cityData.topSpeciesRecommended.map((spec, idx) => (
              <div
                key={idx}
                className="bg-[#FAF8F5] p-6 rounded-xl border border-[#E1E5DC] flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">
                    {spec.categoryName}
                  </h3>
                  <div className="mt-2 text-xs font-semibold text-[#1E4E3B]">
                    Recommended Varieties:
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1.5 text-xs text-[#242923]">
                    {spec.varieties.map((v, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-white border border-[#E1E5DC]"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-[#60685F] leading-relaxed font-light">
                    {spec.whySuitable}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Home Garden, Localities Served & Nursery Highlights (When Provided) */}
      {(cityData.areasServed || cityData.homeGardenHighlights) && (
        <section className="py-16 bg-[#FAF8F5] border-b border-[#E1E5DC]">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {cityData.homeGardenHighlights && (
                <div className="lg:col-span-7 bg-white p-7 rounded-2xl border border-[#E1E5DC] space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1E4E3B]">
                    <Sprout className="w-4 h-4 text-[#B86B45]" />
                    <span>HOME GARDENS, FARMS &amp; COMMERCIAL NURSERY SUPPLY</span>
                  </div>
                  <h2 className="font-serif-editorial text-2xl font-bold text-[#081B15]">
                    Garden &amp; Nursery Plants Supplied in {cityData.city}
                  </h2>
                  <ul className="space-y-3 text-xs sm:text-sm text-[#242923]">
                    {cityData.homeGardenHighlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#1E4E3B] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {cityData.areasServed && (
                <div className="lg:col-span-5 bg-white p-7 rounded-2xl border border-[#E1E5DC] space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B86B45]">
                    <MapPin className="w-4 h-4" />
                    <span>LOCALITIES &amp; MANDALS COVERED</span>
                  </div>
                  <h2 className="font-serif-editorial text-xl font-bold text-[#081B15]">
                    Areas Served Across {cityData.city}
                  </h2>
                  <p className="text-xs text-[#60685F] leading-relaxed">
                    Direct plant delivery from Sri Gopala Krishna Nursery (Kadiyam) across major residential neighborhoods, industrial corridors, and rural mandals:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cityData.areasServed.map((area) => (
                      <span
                        key={area}
                        className="px-2.5 py-1 rounded-full text-xs bg-[#FAF8F5] text-[#122B22] border border-[#E1E5DC] font-medium"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Logistics & Transit Details */}
      <section className="py-16 bg-[#F7F5EE] border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B]">
                ROAD FREIGHT TIMELINE
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15]">
                Transportation from Kadiyam Nursery to {cityData.city}
              </h2>
              <p className="text-sm text-[#60685F] leading-relaxed">
                All nursery stock originates from Sri Gopala Krishna Nursery at 257/7, Veeravaram Road, Kadiyam, East Godavari, Andhra Pradesh. We coordinate direct shipments, consolidated multi-variety loads, and dedicated container trucks directly to your site in {cityData.city}.
              </p>
              <div className="space-y-2 pt-2 text-xs text-[#242923]">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#B86B45]" />
                  <span>
                    <strong>Estimated Transit Duration:</strong> {cityData.transitTime}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#B86B45]" />
                  <span>
                    <strong>Arterial Highway Route:</strong> {cityData.logisticsRoute}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#B86B45]" />
                  <span>
                    <strong>Regional Coordination Desk ({cityData.city}):</strong>{' '}
                    <a
                      href={`tel:${activeRawPhone}`}
                      className="font-semibold text-[#1E4E3B] hover:underline"
                    >
                      {activePhone}
                    </a>
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white p-7 rounded-2xl border border-[#E1E5DC] space-y-4">
              <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">
                Primary Buyer Segments in {cityData.city}:
              </h3>
              <ul className="space-y-2 text-xs text-[#60685F]">
                {cityData.localBuyerSegments.map((seg, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1E4E3B] shrink-0 mt-0.5" />
                    <span>{seg}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Plant Categories Delivered to City */}
      <section className="py-14 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
            <div>
              <h2 className="font-serif-editorial text-2xl font-bold text-[#081B15]">
                Plant Categories Supplied to {cityData.city}
              </h2>
              <p className="text-xs text-[#60685F] mt-1">
                Browse varieties available for direct dispatch from Kadiyam to {cityData.city}.
              </p>
            </div>
            <Link
              href="/plant-catalogue/"
              className="text-xs font-semibold text-[#1E4E3B] hover:underline inline-flex items-center gap-1"
            >
              <span>Full Plant Catalogue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {PLANT_CATEGORIES.slice(0, 7).map((cat) => (
              <Link
                key={cat.id}
                href={`/${cat.slug}/`}
                className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC] hover:border-[#081B15] transition-colors text-left group"
              >
                <div className="text-xs font-bold text-[#081B15] group-hover:text-[#1E4E3B]">
                  {cat.name.split('&')[0].trim()}
                </div>
                <div className="text-[10px] text-[#60685F] mt-0.5">{cat.varietyCount}</div>
              </Link>
            ))}
          </div>

          {nearbyHubs.length > 0 && (
            <div className="mt-8 pt-6 border-t border-[#E1E5DC]">
              {REGIONAL_MATRIX_ROUTES.some((r) => r.citySlug === cityData.slug) && (
                <div className="mb-6 pb-6 border-b border-[#E1E5DC]">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B] mb-3">
                    Dedicated {cityData.city} Plant Delivery Collections:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {REGIONAL_MATRIX_CATEGORIES.map((mat) => (
                      <Link
                        key={mat.matrixSlug}
                        href={`/wholesale/${mat.matrixSlug}-${cityData.slug}/`}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#E2ECE5]/60 text-[#081B15] border border-[#1E4E3B]/20 hover:border-[#081B15] transition-colors"
                      >
                        {mat.titlePrefix} in {cityData.city} →
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="text-xs font-bold uppercase tracking-wider text-[#60685F] mb-3">
                Nearby Coastal &amp; Regional Supply Pages:
              </div>
              <div className="flex flex-wrap gap-2">
                {nearbyHubs.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={hub.path}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#FAF8F5] text-[#081B15] border border-[#E1E5DC] hover:border-[#081B15] transition-colors"
                  >
                    Plant Nursery in {hub.city} →
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Local FAQs */}
      <section className="py-16 bg-[#FAF8F5] border-b border-[#E1E5DC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15] text-center mb-8">
            Frequently Asked Questions: Plant Supply in {cityData.city}
          </h2>

          <div className="space-y-4">
            {cityData.localFaqs.map((faq, idx) => (
              <div key={idx} className="p-6 bg-white rounded-xl border border-[#E1E5DC]">
                <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#60685F] leading-relaxed font-light">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-[#06140F] text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white">
            Order Garden &amp; Wholesale Nursery Plants in {cityData.city}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-200">
            Submit your species list and delivery address in {cityData.city} to receive live stock photos and transparent Kadiyam nursery pricing.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onOpenQuoteModal(cityData.city)}
              className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white text-xs py-2.5 px-6"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Get Wholesale Quote</span>
            </button>
            <Link
              href="/locations/"
              className="btn-secondary border-white/40 text-white hover:bg-white/10 text-xs py-2.5 px-5"
            >
              Back to Locations Directory
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
