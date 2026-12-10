import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CITY_LOCATIONS, PAN_INDIA_STATES, NURSERY_CONTACT, STATE_LOCATIONS } from '../data/nurseryData';
import { SITE_URL, toCanonicalUrl } from '../seo/seoConfig';
import { MapPin, Truck, Clock, ArrowRight, ShieldCheck, ShoppingBag, Phone } from 'lucide-react';
import { Link } from '../context/RouterContext';

export const LocationsDirectoryPage: React.FC<{ onOpenQuoteModal: () => void }> = ({ onOpenQuoteModal }) => {
  const northAndhraSlugs = ['visakhapatnam', 'srikakulam', 'vizianagaram', 'kakinada', 'rajahmundry'];
  const featuredCoastalHubs = CITY_LOCATIONS.filter((c) => northAndhraSlugs.includes(c.slug));

  const schema = {
    '@type': 'ItemList',
    name: 'Plant Nursery Delivery Hubs Served Across India',
    itemListElement: CITY_LOCATIONS.map((c, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: `Plant Nursery in ${c.city}, ${c.state}`,
      url: toCanonicalUrl(c.path),
    })),
  };

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title="Plant Nursery Supply Locations: Vizag, Srikakulam & All India | Sri Gopala Krishna Nursery"
        description="Direct garden and wholesale plant delivery from Sri Gopala Krishna Nursery in Kadiyam to Visakhapatnam (Vizag), Srikakulam, Vizianagaram, Kakinada, Rajahmundry, Vijayawada, Hyderabad, Bengaluru, Chennai & across India."
        keywords="nursery in vizag, nursery in srikakulam, plant nursery locations Andhra Pradesh, wholesale plants India delivery hubs, Sri Gopala Krishna Nursery locations"
        canonicalPath="/locations/"
        pageType="CollectionPage"
        breadcrumbs={[{ label: 'Locations Directory' }]}
        jsonLd={schema}
      />

      <Breadcrumbs items={[{ label: 'Locations Directory' }]} />

      {/* Hero Header */}
      <section className="py-14 lg:py-20 bg-[#06140F] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#B86B45] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <Truck className="w-3.5 h-3.5" />
            <span>NATIONWIDE DISTRIBUTION CORRIDORS</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#F7F5EE] leading-tight text-balance">
            Wholesale Plants Delivered to Commercial Hubs Across India
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            All nursery stock is cultivated in the Godavari delta at Kadiyam, Andhra Pradesh, and dispatched in dedicated container trucks directly to project sites, landscape contractors, and farmhouses nationwide.
          </p>
        </div>
      </section>

      {/* North & Coastal Andhra Priority Corridor Spotlight */}
      <section className="py-12 bg-[#F7F5EE] border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#E1E5DC] p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E1E5DC]">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B]">
                  EXPRESS NH-16 COASTAL ANDHRA CORRIDOR
                </span>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15] mt-1">
                  Visakhapatnam (Vizag), Srikakulam, Vizianagaram &amp; Godavari Supply Desk
                </h2>
                <p className="text-xs sm:text-sm text-[#60685F] mt-1">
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
                  className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E1E5DC] hover:border-[#081B15] transition-colors group"
                >
                  <div className="text-sm font-bold text-[#081B15] group-hover:text-[#1E4E3B]">
                    {city.city === 'Visakhapatnam' ? 'Visakhapatnam (Vizag)' : city.city}
                  </div>
                  <div className="text-[11px] text-[#60685F] mt-0.5">{city.transitTime.split('(')[0].trim()}</div>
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
      <section className="py-12 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B] mb-2">
              STATEWIDE LOGISTICS NETWORKS
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15]">
              State-Level Plant Supply Guides Across India
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {STATE_LOCATIONS.map((st) => (
              <Link
                key={st.slug}
                href={st.path}
                className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E1E5DC] hover:border-[#081B15] transition-colors flex flex-col justify-between group"
              >
                <div>
                  <h3 className="font-serif-editorial text-base font-bold text-[#081B15] group-hover:text-[#1E4E3B]">
                    {st.state}
                  </h3>
                  <p className="text-[11px] text-[#60685F] mt-1">{st.transitTime}</p>
                </div>
                <div className="mt-3 text-xs font-semibold text-[#B86B45] inline-flex items-center gap-1">
                  <span>View State Guide</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Priority Commercial City Pages Directory */}
      <section className="py-16 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B] mb-2">
              DEDICATED CITY DESTINATIONS
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#081B15]">
              Select Your Project City for Local Delivery Guidelines
            </h2>
            <p className="mt-2 text-sm text-[#60685F]">
              Explore city-specific climate recommendations, transit times, and frequently ordered species palettes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CITY_LOCATIONS.map((city) => (
              <div
                key={city.slug}
                className="bg-[#FAF8F5] rounded-xl p-6 border border-[#E1E5DC] shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-[#B86B45] uppercase tracking-wider">
                      {city.zone}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white border border-[#E1E5DC] text-[#60685F]">
                      {city.transitTime.split('(')[0].trim()}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial text-xl font-bold text-[#081B15] mt-2 group-hover:text-[#1E4E3B] transition-colors">
                    {city.city}, {city.state}
                  </h3>

                  <p className="mt-2 text-xs text-[#60685F] line-clamp-3 leading-relaxed font-light">
                    {city.heroSub}
                  </p>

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

                <div className="mt-6 pt-3 border-t border-[#E1E5DC]">
                  <Link
                    href={city.path}
                    className="inline-flex items-center justify-between w-full text-xs font-semibold text-[#081B15] group-hover:text-[#1E4E3B]"
                  >
                    <span>View {city.city} Supply Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#B86B45]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional State Corridors Table */}
      <section className="py-16 bg-[#F7F5EE] border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15]">
              All-India Regional Transit Times & Routes
            </h2>
          </div>

          <div className="bg-white rounded-xl border border-[#E1E5DC] overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#242923]">
                <thead className="bg-[#FAF8F5] border-b border-[#E1E5DC] text-[#081B15] uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="py-3 px-4">State / Territory</th>
                    <th className="py-3 px-4">Zone</th>
                    <th className="py-3 px-4">Estimated Road Transit</th>
                    <th className="py-3 px-4">Transport Mode</th>
                    <th className="py-3 px-4">Popular Categories</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E1E5DC]">
                  {PAN_INDIA_STATES.map((row, i) => (
                    <tr key={i} className="hover:bg-[#FAF8F5]/80">
                      <td className="py-3 px-4 font-semibold text-[#081B15]">{row.state}</td>
                      <td className="py-3 px-4 text-[#60685F]">{row.zone}</td>
                      <td className="py-3 px-4 font-mono font-medium">{row.transitDays}</td>
                      <td className="py-3 px-4 text-[#60685F]">{row.minimumBulkLot}</td>
                      <td className="py-3 px-4 text-[#60685F]">{row.popularSupplies.join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-[#06140F] text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white">
            Have a Project in Another City or State?
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-200">
            We deliver to virtually all pin codes accessible by commercial freight trucks in India. Contact our team to confirm feasibility.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <button
              onClick={onOpenQuoteModal}
              className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white text-xs py-2.5 px-6"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Request Custom Freight Quote</span>
            </button>
            <Link href="/contact/" className="btn-secondary border-white/40 text-white hover:bg-white/10 text-xs py-2.5 px-5">
              Contact Nursery Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
