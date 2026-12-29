import React, { useMemo, useState } from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  CITY_LOCATIONS,
  PAN_INDIA_STATES,
  NURSERY_CONTACT,
  STATE_LOCATIONS,
} from '../data/nurseryData';
import { CONTAINER_BAG_SPECS } from '../data/wholesaleCatalogData';
import { SITE_URL, toCanonicalUrl } from '../seo/seoConfig';
import {
  Truck,
  ArrowRight,
  ShoppingBag,
  Phone,
  Search,
  CheckCircle2,
  MapPin,
  Clock,
  ShieldCheck,
  FileSpreadsheet,
} from 'lucide-react';
import { Link } from '../context/RouterContext';

type RegionFilter =
  | 'All'
  | 'Andhra Pradesh'
  | 'Telangana & South'
  | 'West & Central'
  | 'North & East';

const resolveCityRegionBucket = (state: string): Exclude<RegionFilter, 'All'> => {
  const s = state.toLowerCase();
  if (s.includes('andhra')) return 'Andhra Pradesh';
  if (
    s.includes('telangana') ||
    s.includes('tamil') ||
    s.includes('karnataka') ||
    s.includes('kerala')
  ) {
    return 'Telangana & South';
  }
  if (
    s.includes('maharashtra') ||
    s.includes('gujarat') ||
    s.includes('goa') ||
    s.includes('rajasthan') ||
    s.includes('madhya') ||
    s.includes('chhattisgarh')
  ) {
    return 'West & Central';
  }
  return 'North & East';
};

export const LocationsDirectoryPage: React.FC<{ onOpenQuoteModal: (topic?: string) => void }> = ({
  onOpenQuoteModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRegion, setActiveRegion] = useState<RegionFilter>('All');

  const northAndhraSlugs = ['visakhapatnam', 'srikakulam', 'vizianagaram', 'kakinada', 'rajahmundry'];
  const featuredCoastalHubs = CITY_LOCATIONS.filter((c) => northAndhraSlugs.includes(c.slug));

  const filteredCities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CITY_LOCATIONS.filter((city) => {
      const regionMatch =
        activeRegion === 'All' || resolveCityRegionBucket(city.state) === activeRegion;
      if (!regionMatch) return false;
      if (!q) return true;
      const areas = (city.areasServed || []).join(' ').toLowerCase();
      return (
        city.city.toLowerCase().includes(q) ||
        city.state.toLowerCase().includes(q) ||
        city.zone.toLowerCase().includes(q) ||
        areas.includes(q)
      );
    });
  }, [searchQuery, activeRegion]);

  const locationsFaqs = [
    {
      question: 'Does Gopala Krishna Nursery deliver wholesale plants outside Andhra Pradesh?',
      answer:
        'Yes. Located 3 km from National Highway 16 (NH-16) in Kadiyam, East Godavari, we dispatch dedicated 14ft Eicher, 20ft container, and 24ft–32ft ventilated multi-tier trucks to 18+ states and 53+ major commercial city hubs across India.',
    },
    {
      question: 'How fast is delivery from Kadiyam to Visakhapatnam (Vizag), Srikakulam, and Hyderabad?',
      answer:
        'Visakhapatnam (Vizag) dispatches typically arrive within 5–6 hours (same day), Srikakulam & Vizianagaram within 7–9 hours, Vijayawada in 3–4 hours, and Hyderabad overnight in 10–14 hours.',
    },
    {
      question: 'What is the minimum order quantity for outstation city delivery?',
      answer:
        'Dedicated full-truckload orders work best for 50–100+ mature avenue/palm specimens or 500–2,500+ polybag saplings. For AP coastal corridors, Telangana, Bengaluru, and Chennai routes, we also organize consolidated multi-species loads.',
    },
    {
      question: 'What transit paperwork accompanies interstate truckload shipments?',
      answer:
        'Every commercial consignment is accompanied by GST tax invoices, nursery transport bilty, e-way bill clearance where required, and live driver tracking for uninterrupted interstate movement across commercial checkposts.',
    },
  ];

  const schema = [
    {
      '@type': 'ItemList',
      name: 'Wholesale Plant Nursery Delivery Cities Served Across India',
      numberOfItems: CITY_LOCATIONS.length,
      itemListElement: CITY_LOCATIONS.map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `Wholesale Plants & Nursery in ${c.city}, ${c.state}`,
        url: toCanonicalUrl(c.path),
      })),
    },
    {
      '@type': 'Service',
      name: 'Pan-India Wholesale Plant Nursery & Truckload Supply',
      serviceType: 'Interstate Commercial Plant Nursery Distribution',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
      url: toCanonicalUrl('/locations/'),
    },
  ];

  const regionTabs: RegionFilter[] = [
    'All',
    'Andhra Pradesh',
    'Telangana & South',
    'West & Central',
    'North & East',
  ];

  return (
    <div className="bg-[#FAF8F4]">
      <SeoHead
        title="Wholesale Plant Nursery Locations India | Pan-India Direct Kadiyam Delivery"
        description="Direct wholesale & garden plant delivery from Gopala Krishna Nursery in Kadiyam across 18 states and 53+ city corridors: Visakhapatnam (Vizag), Srikakulam, Hyderabad, Bengaluru, Chennai, Mumbai, Pune, Bhubaneswar & pan-India."
        keywords="wholesale plant nursery locations India, pan India plant delivery Kadiyam, nursery in Vizag, wholesale plants Hyderabad Bengaluru Chennai Mumbai Pune, Kadiyam transport corridors"
        canonicalPath="/locations/"
        pageType="CollectionPage"
        breadcrumbs={[{ label: 'Locations Directory' }]}
        faqs={locationsFaqs}
        jsonLd={schema}
      />

      <Breadcrumbs items={[{ label: 'Locations Directory' }]} />

      {/* Hero Header */}
      <section className="py-14 lg:py-20 bg-[#0B1E17] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#DFC07A] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <Truck className="w-3.5 h-3.5" />
            <span>18 STATES · 53+ CITY CORRIDORS · DIRECT NH-16 DISPATCH</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#FAF8F4] leading-tight text-balance">
            Wholesale Plant Nursery Locations &amp; Delivery Corridors Across India
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            Cultivated directly in Kadiyam, Andhra Pradesh, and dispatched in ventilated multi-tier container trucks straight to commercial projects, landscape contractors, farmhouses, and retail nurseries nationwide.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenQuoteModal('Pan-India Locations Freight Quote')}
              className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white min-h-[46px] px-6 text-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Request City Freight Quote</span>
            </button>
            <Link
              href="/wholesale-price-list/"
              className="btn-secondary border-white/35 text-white hover:bg-white/10 min-h-[46px] px-5 text-xs inline-flex items-center gap-2"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#DFC07A]" />
              <span>Wholesale Price &amp; Truckload Calculator</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Assurance Strip */}
      <section className="py-6 bg-[#122B22] text-stone-200 border-b border-[#1E4033]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#DFC07A] shrink-0" />
            <span>Origin: Kadiyam, East Godavari (NH-16 – 3 km)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Truck className="w-4 h-4 text-[#DFC07A] shrink-0" />
            <span>Fleet: 14ft Eicher, 20ft &amp; 24ft–32ft Multi-Tier</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-[#DFC07A] shrink-0" />
            <span>AP Same-Day · South Overnight · North 3–5 Days</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#DFC07A] shrink-0" />
            <span>Complete GST Tax Invoice, Bilty &amp; E-Way Bill</span>
          </div>
        </div>
      </section>

      {/* North & Coastal Andhra Priority Corridor Spotlight */}
      <section className="py-12 bg-[#FAF8F4] border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#E3DFD4] p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E3DFD4]">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B]">
                  EXPRESS NH-16 COASTAL ANDHRA CORRIDOR
                </span>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22] mt-1">
                  Visakhapatnam (Vizag), Srikakulam, Vizianagaram &amp; Godavari Supply Desk
                </h2>
                <p className="text-xs sm:text-sm text-[#515E55] mt-1">
                  Same-day and overnight home garden, orchard &amp; commercial landscaping delivery along NH-16 directly from Kadiyam.
                </p>
              </div>
              <a
                href={`tel:${NURSERY_CONTACT.visakhapatnamRawPhone}`}
                className="btn-primary text-xs py-2.5 px-5 shrink-0"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Vizag &amp; Srikakulam Desk: {NURSERY_CONTACT.visakhapatnamPhone}</span>
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {featuredCoastalHubs.map((city) => (
                <Link
                  key={city.slug}
                  href={city.path}
                  className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4] hover:border-[#122B22] transition-colors group"
                >
                  <div className="text-sm font-bold text-[#122B22] group-hover:text-[#1E4E3B]">
                    {city.city === 'Visakhapatnam' ? 'Visakhapatnam (Vizag)' : city.city}
                  </div>
                  <div className="text-[11px] text-[#515E55] mt-0.5">
                    {city.transitTime.split('(')[0].trim()}
                  </div>
                  <div className="mt-2 text-xs font-semibold text-[#B86B45] inline-flex items-center gap-1">
                    <span>Explore plants</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* State Supply Corridors */}
      <section className="py-12 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B] mb-2">
                18 STATEWIDE LOGISTICS NETWORKS
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22]">
                State-Level Wholesale Plant Supply Guides
              </h2>
            </div>
            <Link
              href="/buy-bulk-plants-online-india/"
              className="text-xs font-semibold text-[#B86B45] hover:underline inline-flex items-center gap-1"
            >
              <span>How Outstation Ordering Works</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
            {STATE_LOCATIONS.map((st) => (
              <Link
                key={st.slug}
                href={st.path}
                className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4] hover:border-[#122B22] transition-colors flex flex-col justify-between group"
              >
                <div>
                  <h3 className="font-serif-editorial text-sm font-bold text-[#122B22] group-hover:text-[#1E4E3B]">
                    {st.state}
                  </h3>
                  <p className="text-[11px] text-[#515E55] mt-1 line-clamp-2">{st.transitTime}</p>
                </div>
                <div className="mt-3 text-[11px] font-semibold text-[#B86B45] inline-flex items-center gap-1">
                  <span>State Guide</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Priority Commercial City Pages Directory with Clean Search & Zone Filter */}
      <section className="py-16 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B] mb-2">
                53+ DEDICATED CITY SUPPLY DESTINATIONS
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#122B22]">
                Select Your Project City for Local Supply Guidelines
              </h2>
              <p className="mt-2 text-sm text-[#515E55]">
                Search by city, state, or locality to view climate suitability, transit times, and direct Kadiyam desk numbers.
              </p>
            </div>

            <div className="w-full lg:w-80 relative">
              <Search className="w-4 h-4 text-[#515E55] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search city, state or area..."
                aria-label="Search city or state supply hub"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4] text-sm text-[#122B22] focus:outline-none focus:border-[#122B22]"
              />
            </div>
          </div>

          {/* Zone Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {regionTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveRegion(tab)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  activeRegion === tab
                    ? 'bg-[#122B22] text-[#FAF8F4]'
                    : 'bg-[#FAF8F4] text-[#122B22] border border-[#E3DFD4] hover:border-[#122B22]'
                }`}
              >
                {tab === 'All' ? `All City Hubs (${CITY_LOCATIONS.length})` : tab}
              </button>
            ))}
          </div>

          {filteredCities.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#FAF8F4] border border-[#E3DFD4] text-center space-y-3">
              <p className="text-sm font-medium text-[#122B22]">
                No pre-listed hub matched “{searchQuery}”. We still dispatch directly via NH-16 &amp; national highways to virtually all commercial pin codes across India.
              </p>
              <button
                type="button"
                onClick={() => onOpenQuoteModal(searchQuery || 'Custom City Delivery')}
                className="btn-primary text-xs py-2.5 px-5"
              >
                Confirm Delivery to {searchQuery || 'Your City'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCities.map((city) => (
                <div
                  key={city.slug}
                  className="bg-[#FAF8F4] rounded-xl p-6 border border-[#E3DFD4] shadow-xs hover:border-[#122B22] transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-[#B86B45] uppercase tracking-wider">
                        {city.zone}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white border border-[#E3DFD4] text-[#515E55] shrink-0">
                        {city.transitTime.split('(')[0].trim()}
                      </span>
                    </div>

                    <h3 className="font-serif-editorial text-xl font-bold text-[#122B22] mt-2 group-hover:text-[#1E4E3B] transition-colors">
                      {city.city}, {city.state}
                    </h3>

                    <p className="mt-2 text-xs text-[#515E55] line-clamp-2 leading-relaxed">
                      {city.heroSub}
                    </p>

                    {city.areasServed && city.areasServed.length > 0 && (
                      <div className="mt-3 text-[11px] text-[#515E55] line-clamp-1">
                        <span className="font-semibold text-[#122B22]">Areas:</span>{' '}
                        {city.areasServed.slice(0, 4).join(', ')}
                      </div>
                    )}

                    {city.regionalPhone && (
                      <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E2ECE5]/60 border border-[#1E4E3B]/20 text-[11px] font-semibold text-[#122B22]">
                        <span>{city.city} Desk:</span>
                        <a
                          href={`tel:${city.regionalRawPhone || city.regionalPhone}`}
                          className="text-[#D95D24] hover:underline font-mono"
                        >
                          {city.regionalPhone}
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#E3DFD4]">
                    <Link
                      href={city.path}
                      className="inline-flex items-center justify-between w-full text-xs font-semibold text-[#122B22] group-hover:text-[#1E4E3B]"
                    >
                      <span>View {city.city} Wholesale Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#B86B45]" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Container & Freight Load Summary */}
      <section className="py-14 bg-[#FAF8F4] border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B]">
                TRUCKLOAD &amp; BAG GRADE PLANNING
              </span>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22] mt-1">
                Standard Wholesale Dispatch Capacities per Vehicle
              </h2>
            </div>
            <Link
              href="/wholesale-price-list/"
              className="text-xs font-semibold text-[#B86B45] hover:underline inline-flex items-center gap-1"
            >
              <span>Open Full Interactive Estimator</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONTAINER_BAG_SPECS.map((spec) => (
              <div
                key={spec.grade}
                className="bg-white rounded-xl border border-[#E3DFD4] p-5 space-y-2.5"
              >
                <div className="text-sm font-bold text-[#122B22]">{spec.grade}</div>
                <div className="text-xs text-[#515E55]">{spec.typicalPlants}</div>
                <div className="pt-2 border-t border-[#E3DFD4] text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-[#515E55]">17ft Eicher:</span>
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

      {/* Regional State Corridors Table */}
      <section className="py-16 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22]">
              All-India Regional Transit Times &amp; Routes
            </h2>
          </div>

          <div className="bg-[#FAF8F4] rounded-xl border border-[#E3DFD4] overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#242923]">
                <thead className="bg-[#F2EEE4] border-b border-[#E3DFD4] text-[#122B22] uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="py-3 px-4">State / Territory</th>
                    <th className="py-3 px-4">Zone</th>
                    <th className="py-3 px-4">Estimated Road Transit</th>
                    <th className="py-3 px-4">Transport Mode</th>
                    <th className="py-3 px-4">Popular Categories</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3DFD4]">
                  {PAN_INDIA_STATES.map((row, i) => (
                    <tr key={i} className="hover:bg-white transition-colors">
                      <td className="py-3 px-4 font-semibold text-[#122B22]">{row.state}</td>
                      <td className="py-3 px-4 text-[#515E55]">{row.zone}</td>
                      <td className="py-3 px-4 font-mono font-medium">{row.transitDays}</td>
                      <td className="py-3 px-4 text-[#515E55]">{row.minimumBulkLot}</td>
                      <td className="py-3 px-4 text-[#515E55]">{row.popularSupplies.join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Pan-India Locations FAQ */}
      <section className="py-14 bg-[#FAF8F4] border-b border-[#E3DFD4]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22] text-center mb-8">
            Pan-India Delivery &amp; Corridor FAQs
          </h2>
          <div className="space-y-4">
            {locationsFaqs.map((faq, idx) => (
              <div key={idx} className="p-5 bg-white rounded-xl border border-[#E3DFD4]">
                <h3 className="font-serif-editorial text-base font-bold text-[#122B22] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1E4E3B] shrink-0 mt-1" />
                  <span>{faq.question}</span>
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#515E55] leading-relaxed pl-6">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-[#0B1E17] text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white">
            Have a Project in Another City or State?
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-200">
            We deliver to virtually all pin codes accessible by commercial freight trucks in India. Contact our team to confirm feasibility.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenQuoteModal('Custom Outstation Freight Enquiry')}
              className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white text-xs py-2.5 px-6"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Request Custom Freight Quote</span>
            </button>
            <Link
              href="/contact/"
              className="btn-secondary border-white/40 text-white hover:bg-white/10 text-xs py-2.5 px-5"
            >
              Contact Nursery Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
