import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SafeImage } from '../components/common/SafeImage';
import { Link } from '../context/RouterContext';
import { CityLocationData } from '../types';
import {
  RegionalMatrixCategory,
  REGIONAL_MATRIX_CATEGORIES,
  resolveRegionalCityDisplay,
} from '../data/regionalMatrixData';
import { CITY_LOCATIONS, NURSERY_CONTACT, PLANT_SPECIES } from '../data/nurseryData';
import { CONTAINER_BAG_SPECS } from '../data/wholesaleCatalogData';
import { SITE_URL, toCanonicalUrl } from '../seo/seoConfig';
import {
  MapPin,
  Clock,
  Truck,
  CheckCircle2,
  ArrowRight,
  ShoppingBag,
  MessageCircle,
  Phone,
  Sprout,
  FileSpreadsheet,
} from 'lucide-react';

interface RegionalSupplyPageProps {
  category: RegionalMatrixCategory;
  cityData: CityLocationData;
  routePath: string;
  onOpenQuoteModal: (topic?: string) => void;
}

export const RegionalSupplyPage: React.FC<RegionalSupplyPageProps> = ({
  category,
  cityData,
  routePath,
  onOpenQuoteModal,
}) => {
  const cityLabel = resolveRegionalCityDisplay(cityData);
  const activePhone = cityData.regionalPhone || NURSERY_CONTACT.primaryPhoneDisplay;
  const activeRawPhone = cityData.regionalRawPhone || NURSERY_CONTACT.primaryPhone;
  const activeWhatsappUrl =
    cityData.regionalWhatsappUrl ||
    `https://wa.me/919866594908?text=${encodeURIComponent(
      `Hello Gopala Krishna Nursery, I am enquiring about ${category.titlePrefix} for delivery in ${cityData.city}.`
    )}`;

  const matchedSpecies = PLANT_SPECIES.filter((sp) =>
    category.speciesSlugs.includes(sp.slug)
  );
  const siblingCategories = REGIONAL_MATRIX_CATEGORIES.filter(
    (c) => c.matrixSlug !== category.matrixSlug
  );
  const siblingCities = CITY_LOCATIONS.filter((c) =>
    ['visakhapatnam', 'srikakulam', 'vizianagaram', 'kakinada', 'hyderabad', 'bengaluru'].includes(
      c.slug
    ) && c.slug !== cityData.slug
  );

  const seoTitle =
    category.matrixSlug === 'home-garden-plants'
      ? `Home & Garden Plants in ${cityLabel} (Wholesale & Retail) | Kadiyam`
      : `Wholesale ${category.titlePrefix} in ${cityLabel} | Gopala Krishna Nursery`;
  const seoDesc = `Order fresh Kadiyam ${category.titlePrefix.toLowerCase()} in ${cityLabel}, ${cityData.state}: ${category.varieties
    .slice(0, 4)
    .join(', ')}. ${cityData.transitTime} from Gopala Krishna Nursery.`;

  const faqs = [
    {
      question: `How quickly do ${category.titlePrefix.toLowerCase()} reach ${cityData.city} from Kadiyam?`,
      answer: `${category.packagingSummary} Estimated transit time to ${cityData.city}: ${cityData.transitTime} via ${cityData.logisticsRoute}`,
    },
    {
      question: `Which ${category.titlePrefix.toLowerCase()} handle ${cityData.city} climate best?`,
      answer: `${cityData.localClimateAdvice} Popular selections we ship regularly include ${category.varieties.join(', ')}.`,
    },
    {
      question: `Can both home buyers and wholesale contractors in ${cityData.city} order from this page?`,
      answer: `Yes! We support ${category.homeOrBuyerUse} Contact ${activePhone} or send your plant list on WhatsApp for batch availability.`,
    },
  ];

  const schema = {
    '@type': 'Service',
    name: `${category.titlePrefix} Delivery in ${cityData.city}`,
    serviceType: `${category.titlePrefix} Nursery & Bulk Supply`,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: [
      { '@type': 'City', name: cityData.city },
      ...(cityData.areasServed || []).slice(0, 8).map((area) => ({
        '@type': 'Place',
        name: `${area}, ${cityData.city}`,
      })),
    ],
    url: toCanonicalUrl(routePath),
    description: seoDesc,
  };

  return (
    <div className="bg-[#FAF8F4]">
      <SeoHead
        title={seoTitle}
        description={seoDesc}
        keywords={`${category.titlePrefix} ${cityData.city}, nursery in ${cityData.city}, ${category.varieties.join(', ')}, Kadiyam Plants Nursery`}
        canonicalPath={routePath}
        breadcrumbs={[
          { label: category.titlePrefix, href: category.categoryRoute },
          { label: cityData.city, href: cityData.path },
          { label: `${category.titlePrefix} in ${cityData.city}` },
        ]}
        faqs={faqs}
        geoPlacename={`${cityData.city}, ${cityData.state}, India`}
        geoPosition={
          cityData.coordinates
            ? `${cityData.coordinates.lat};${cityData.coordinates.lng}`
            : undefined
        }
        jsonLd={schema}
      />

      <Breadcrumbs
        items={[
          { label: category.titlePrefix, href: category.categoryRoute },
          { label: cityData.city, href: cityData.path },
          { label: `${category.titlePrefix} in ${cityData.city}` },
        ]}
      />

      {/* Hero Section */}
      <section className="py-14 lg:py-20 bg-[#122B22] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#DFC07A] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <Sprout className="w-3.5 h-3.5" />
            <span>{category.headlineTag} · {cityData.state}</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#FAF8F4] leading-tight text-balance">
            {category.titlePrefix} Delivered to {cityLabel} Direct from Kadiyam
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            Supplying {cityData.city} homeowners, villa gardens, landscape architects, farmers, and retail nurseries with fresh Delta-grown varieties. {category.packagingSummary}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs text-stone-200">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10">
              <Clock className="w-3.5 h-3.5 text-[#DFC07A]" />
              <span>{cityData.transitTime}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10">
              <Truck className="w-3.5 h-3.5 text-[#DFC07A]" />
              <span>{cityData.zone}</span>
            </span>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenQuoteModal(`${category.titlePrefix} in ${cityData.city}`)}
              className="btn-hero-primary text-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Request {cityData.city} Quotation</span>
            </button>
            <a
              href={activeWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-xs py-2.5 px-5"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp ({activePhone})</span>
            </a>
          </div>
        </div>
      </section>

      {/* Climate Suitability & Matched Plant Species */}
      <section className="py-14 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22]">
              Why Kadiyam {category.titlePrefix} Thrive in {cityData.city}
            </h2>
            <p className="text-sm sm:text-base text-[#515E55] leading-relaxed">
              {cityData.localClimateAdvice}
            </p>
            <div className="p-5 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4] space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B]">
                Local Buyers &amp; Project Uses Covered
              </div>
              <p className="text-xs sm:text-sm text-[#515E55]">{category.homeOrBuyerUse}</p>
              <div className="pt-2 flex flex-wrap gap-1.5">
                {cityData.localBuyerSegments.map((seg) => (
                  <span
                    key={seg}
                    className="px-2.5 py-1 rounded-md bg-white border border-[#E3DFD4] text-[11px] font-medium text-[#122B22]"
                  >
                    {seg}
                  </span>
                ))}
              </div>
            </div>

            {cityData.areasServed && cityData.areasServed.length > 0 && (
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#B86B45] mb-2 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{cityData.city} Localities &amp; Corridors Served</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cityData.areasServed.map((area) => (
                    <span
                      key={area}
                      className="px-2.5 py-1 rounded-full bg-[#FAF8F4] border border-[#E3DFD4] text-xs text-[#122B22]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22]">
              Top Varieties Dispatched to {cityData.city}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {category.varieties.map((v) => (
                <div
                  key={v}
                  className="p-3.5 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4] flex items-center gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#1E4E3B] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#122B22]">{v}</span>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-xl bg-[#122B22] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#DFC07A]">
                  DIRECT LOGISTICS DESK FOR {cityData.city.toUpperCase()}
                </div>
                <p className="text-xs text-stone-200 mt-1">{cityData.logisticsRoute}</p>
              </div>
              <a
                href={`tel:${activeRawPhone}`}
                className="btn-hero-primary text-xs py-2.5 px-4 shrink-0"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{activePhone}</span>
              </a>
            </div>

            <div className="p-5 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B]">
                  Standard Wholesale Bag &amp; Freight Grades
                </div>
                <Link
                  href="/wholesale-price-list/"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#B86B45] hover:underline"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Full Size &amp; Truckload Calculator</span>
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
                {CONTAINER_BAG_SPECS.slice(1, 4).map((spec) => (
                  <div key={spec.grade} className="p-2.5 rounded-lg bg-white border border-[#E3DFD4]">
                    <div className="font-semibold text-[#122B22]">{spec.grade}</div>
                    <div className="text-[#515E55] mt-0.5">{spec.truck17ftCapacity} / 17ft</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Links to Botanical Specimen Pages */}
      {matchedSpecies.length > 0 && (
        <section className="py-14 bg-[#FAF8F4] border-b border-[#E3DFD4]">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22]">
                Detailed Planting Guides for {cityData.city}
              </h2>
              <Link
                href={category.categoryRoute}
                className="text-xs font-semibold text-[#D95D24] hover:underline inline-flex items-center gap-1"
              >
                <span>Explore Full {category.titlePrefix}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {matchedSpecies.map((sp) => (
                <Link
                  key={sp.slug}
                  href={`/plants/${sp.slug}/`}
                  className="bg-white rounded-xl border border-[#E3DFD4] overflow-hidden hover:border-[#122B22] transition-colors group"
                >
                  <div className="aspect-[16/10] bg-[#F2EEE4] overflow-hidden">
                    <SafeImage
                      src={sp.image}
                      alt={`${sp.name} in ${cityData.city}`}
                      aspectRatio="aspect-[16/10]"
                      categoryTag={category.titlePrefix}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif-editorial text-base font-bold text-[#122B22] group-hover:text-[#1E4E3B]">
                      {sp.name}
                    </h3>
                    <div className="mt-2 text-xs font-semibold text-[#B86B45] inline-flex items-center gap-1">
                      <span>Spacing &amp; Care</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs + Matrix Navigation */}
      <section className="py-14 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl">
            <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22] mb-5">
              {category.titlePrefix} Delivery FAQs for {cityData.city}
            </h2>
            <div className="space-y-4">
              {faqs.map((f, i) => (
                <div key={i} className="p-5 bg-[#FAF8F4] rounded-xl border border-[#E3DFD4]">
                  <h3 className="font-serif-editorial text-base font-bold text-[#122B22]">
                    {f.question}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#515E55] leading-relaxed">
                    {f.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-[#E3DFD4] grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#60685F] mb-3">
                Other Plant Collections Delivered in {cityData.city}:
              </h3>
              <div className="flex flex-wrap gap-2">
                {siblingCategories.map((cat) => (
                  <Link
                    key={cat.matrixSlug}
                    href={`/wholesale/${cat.matrixSlug}-${cityData.slug}/`}
                    className="px-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E3DFD4] text-xs font-medium text-[#122B22] hover:border-[#122B22]"
                  >
                    {cat.titlePrefix} in {cityData.city} →
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#60685F] mb-3">
                {category.titlePrefix} in Nearby Supply Hubs:
              </h3>
              <div className="flex flex-wrap gap-2">
                {siblingCities.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/wholesale/${category.matrixSlug}-${c.slug}/`}
                    className="px-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E3DFD4] text-xs font-medium text-[#122B22] hover:border-[#122B22]"
                  >
                    {category.titlePrefix} in {c.city} →
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
