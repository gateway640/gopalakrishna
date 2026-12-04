import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CityLocationData } from '../types';
import { NURSERY_CONTACT, PLANT_CATEGORIES } from '../data/nurseryData';
import { ShoppingBag, MessageCircle, Truck, Clock, MapPin, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from '../context/RouterContext';

interface CityLocationPageProps {
  cityData: CityLocationData;
  onOpenQuoteModal: (cityName?: string) => void;
}

export const CityLocationPage: React.FC<CityLocationPageProps> = ({ cityData, onOpenQuoteModal }) => {
  const activePhone = cityData.regionalPhone || '+91 86886 45451';
  const activeRawPhone = cityData.regionalRawPhone || NURSERY_CONTACT.primaryPhone;
  const activeWhatsappPhone = cityData.regionalPhone || '+91 98665 94908';
  const activeWhatsappUrl =
    cityData.regionalWhatsappUrl ||
    `https://wa.me/919866594908?text=Hello%20Sri%20Gopala%20Krishna%20Nursery,%20I%20am%20enquiring%20about%20wholesale%20plants%20delivery%20to%20${encodeURIComponent(cityData.city)}.`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Wholesale Plants Supply to ${cityData.city}`,
    serviceType: 'Commercial Plant Nursery Wholesale Delivery',
    provider: {
      '@type': 'GardenStore',
      name: 'Sri Gopala Krishna Nursery',
      telephone: activeRawPhone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '257/7, Veeravaram Road',
        addressLocality: 'Kadiyam',
        addressRegion: 'Andhra Pradesh',
        postalCode: '533126',
        addressCountry: 'IN',
      },
    },
    areaServed: {
      '@type': 'City',
      name: cityData.city,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: cityData.state,
      },
    },
    description: cityData.metaDesc,
  };

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title={cityData.title}
        description={cityData.metaDesc}
        canonicalPath={cityData.path}
        jsonLd={schema}
      />

      <Breadcrumbs
        items={[
          { label: 'Locations', href: '/locations/' },
          { label: cityData.state },
          { label: cityData.city },
        ]}
      />

      {/* Hero Header */}
      <section className="py-14 lg:py-20 bg-[#06140F] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#B86B45] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <Truck className="w-3.5 h-3.5" />
            <span>INTERSTATE SUPPLY DESTINATION · {cityData.transitTime}</span>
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
              <span>Request Quote for {cityData.city} Delivery</span>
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
              Selecting Plants for {cityData.city}’s Climate & Soil
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#60685F] leading-relaxed">
              {cityData.localClimateAdvice}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cityData.topSpeciesRecommended.map((spec, idx) => (
              <div key={idx} className="bg-[#FAF8F5] p-6 rounded-xl border border-[#E1E5DC] flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">
                    {spec.categoryName}
                  </h3>
                  <div className="mt-2 text-xs font-semibold text-[#1E4E3B]">
                    Recommended Varieties:
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1.5 text-xs text-[#242923]">
                    {spec.varieties.map((v, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-white border border-[#E1E5DC]">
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

      {/* Logistics & Transit Details */}
      <section className="py-16 bg-[#F7F5EE] border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B]">
                ROAD FREIGHT TIMELINE
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15]">
                Transportation from Kadiyam to {cityData.city}
              </h2>
              <p className="text-sm text-[#60685F] leading-relaxed">
                All shipments originate from our main cultivation acres at 257/7, Veeravaram Road, Kadiyam, East Godavari, Andhra Pradesh. We arrange direct dedicated container trucks (FTL) or consolidated part loads directly to your site in {cityData.city}.
              </p>
              <div className="space-y-2 pt-2 text-xs text-[#242923]">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#B86B45]" />
                  <span><strong>Estimated Transit Duration:</strong> {cityData.transitTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#B86B45]" />
                  <span><strong>Arterial Highway Route:</strong> {cityData.logisticsRoute}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#B86B45]" />
                  <span><strong>Regional Coordination Desk ({cityData.city}):</strong> <a href={`tel:${activeRawPhone}`} className="font-semibold text-[#1E4E3B] hover:underline">{activePhone}</a></span>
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

      {/* Local FAQs */}
      <section className="py-16 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15] text-center mb-8">
            Frequently Asked Questions: Plant Supply to {cityData.city}
          </h2>

          <div className="space-y-4">
            {cityData.localFaqs.map((faq, idx) => (
              <div key={idx} className="p-6 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC]">
                <h4 className="font-serif-editorial text-base font-bold text-[#081B15]">
                  {faq.question}
                </h4>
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
            Order Bulk Nursery Plants for {cityData.city}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-200">
            Submit your species list and delivery address in {cityData.city} to receive live stock confirmation and transparent freight estimates.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <button
              onClick={() => onOpenQuoteModal(cityData.city)}
              className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white text-xs py-2.5 px-6"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Get Wholesale Quote</span>
            </button>
            <Link href="/locations/" className="btn-secondary border-white/40 text-white hover:bg-white/10 text-xs py-2.5 px-5">
              Back to Locations Directory
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
