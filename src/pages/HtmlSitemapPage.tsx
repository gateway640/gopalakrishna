import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Link } from '../context/RouterContext';
import {
  BLOG_POSTS,
  BUYER_INDUSTRIES,
  CITY_LOCATIONS,
  PILLAR_TOPICS,
  PLANT_CATEGORIES,
  PLANT_SPECIES,
  REGIONAL_MATRIX_ROUTES,
  SERVICES,
  STATE_LOCATIONS,
} from '../data/nurseryData';
import { toCanonicalUrl } from '../seo/seoConfig';
import { ArrowRight, Map } from 'lucide-react';

export const HtmlSitemapPage: React.FC = () => {
  const corePages = [
    { title: 'Home — Gopala Krishna Nursery (Kadiyam Plants Nursery)', path: '/' },
    { title: 'Gopala Krishna Nursery — Official Grower Entity Hub', path: '/gopala-krishna-nursery/' },
    { title: 'Kadiyam Nursery Plants Guide & Bag Specifications', path: '/kadiyam-nursery-plants/' },
    { title: 'Plant Nursery Near Me India — Direct Dispatch Guide', path: '/plant-nursery-near-me-india/' },
    { title: 'Indoor & Outdoor Garden Plants Selection Guide', path: '/indoor-outdoor-plants/' },
    { title: 'About Our Kadiyam Nursery & Horticultural Team', path: '/about/' },
    { title: 'Complete Plants Catalogue & Filterable Varieties', path: '/plant-catalogue/' },
    { title: 'All 14 Plant Categories Directory', path: '/plant-categories/' },
    { title: 'Garden Plants, Home Nursery Guide & Spacing Calculator', path: '/garden-plants/' },
    { title: 'Wholesale Plant Nursery India (Flagship Supply Hub)', path: '/wholesale-plant-nursery-india/' },
    { title: 'Kadiyam Wholesale Plant Price List & Truckload Estimator', path: '/wholesale-price-list/' },
    { title: 'Kadiyam Wholesale Plants — Direct Farm-Gate Hub', path: '/kadiyam-wholesale-plants/' },
    { title: 'Buy Bulk & Wholesale Plants Online India', path: '/buy-bulk-plants-online-india/' },
    { title: 'Wholesale Plants India & Buyer Sectors', path: '/wholesale-plants-india/' },
    { title: 'Wholesale Plant Supplier & Interstate Dispatch Hub', path: '/wholesale-plant-supplier-india/' },
    { title: 'Horticultural, Landscaping & Vertical Garden Services', path: '/services/' },
    { title: 'Delivery Locations & NH-16 Supply Corridors Directory', path: '/locations/' },
    { title: 'Horticultural Guides & Nursery Journal', path: '/blog/' },
    { title: 'Contact Gopala Krishna Nursery (Kadiyam & Vizag Desk)', path: '/contact/' },
  ];

  const schema = {
    '@type': 'ItemList',
    name: 'HTML Sitemap Directory — Gopala Krishna Nursery',
    url: toCanonicalUrl('/sitemap/'),
    numberOfItems:
      corePages.length +
      PLANT_CATEGORIES.length +
      PLANT_SPECIES.length +
      STATE_LOCATIONS.length +
      CITY_LOCATIONS.length +
      BUYER_INDUSTRIES.length +
      SERVICES.length +
      REGIONAL_MATRIX_ROUTES.length +
      BLOG_POSTS.length,
  };

  return (
    <div className="bg-[#FAF8F4]">
      <SeoHead
        title="Sitemap & Complete Nursery Directory | Gopala Krishna Nursery Kadiyam"
        description="Complete HTML sitemap directory of all pages on Gopala Krishna Nursery (Kadiyam Plants Nursery): plant categories, individual plant species guides, Visakhapatnam & Srikakulam corridors, Indian states, services & horticultural articles."
        keywords="Gopala Krishna Nursery sitemap, Kadiyam Plants Nursery directory, all plant varieties index"
        canonicalPath="/sitemap/"
        pageType="CollectionPage"
        breadcrumbs={[{ label: 'HTML Sitemap' }]}
        jsonLd={schema}
      />

      <Breadcrumbs items={[{ label: 'HTML Sitemap' }]} />

      <section className="py-12 lg:py-16 bg-[#122B22] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#DFC07A] text-xs font-semibold uppercase tracking-wider mb-3">
            <Map className="w-3.5 h-3.5" />
            <span>COMPLETE SITE ARCHITECTURE</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#FAF8F4]">
            Nursery Website Sitemap Directory
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-200 font-light">
            Direct index of every plant category, individual botanical guide, Indian state &amp; city supply route, commercial buyer sector, and horticultural article on our portal.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Core Hubs */}
          <div className="bg-white p-6 rounded-2xl border border-[#E3DFD4]">
            <h2 className="font-serif-editorial text-xl font-bold text-[#122B22] pb-3 border-b border-[#E3DFD4] mb-4">
              Core Hubs &amp; Calculators ({corePages.length})
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm">
              {corePages.map((p) => (
                <li key={p.path}>
                  <Link href={p.path} className="text-[#1C241E] hover:text-[#D95D24] inline-flex items-center gap-1.5">
                    <ArrowRight className="w-3 h-3 text-[#B86B45] shrink-0" />
                    <span>{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Plant Categories */}
          <div className="bg-white p-6 rounded-2xl border border-[#E3DFD4]">
            <h2 className="font-serif-editorial text-xl font-bold text-[#122B22] pb-3 border-b border-[#E3DFD4] mb-4">
              Plant Categories ({PLANT_CATEGORIES.length})
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm">
              {PLANT_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/${cat.slug}/`} className="text-[#1C241E] hover:text-[#D95D24] inline-flex items-center gap-1.5">
                    <ArrowRight className="w-3 h-3 text-[#B86B45] shrink-0" />
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Industry Solutions */}
          <div className="bg-white p-6 rounded-2xl border border-[#E3DFD4]">
            <h2 className="font-serif-editorial text-xl font-bold text-[#122B22] pb-3 border-b border-[#E3DFD4] mb-4">
              Services &amp; Buyer Verticals ({SERVICES.length + BUYER_INDUSTRIES.length})
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm mb-5">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <Link href={srv.path} className="text-[#1C241E] hover:text-[#D95D24] inline-flex items-center gap-1.5 font-medium">
                    <ArrowRight className="w-3 h-3 text-[#1E4E3B] shrink-0" />
                    <span>{srv.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-2 text-xs sm:text-sm pt-3 border-t border-[#E3DFD4]">
              {BUYER_INDUSTRIES.map((ind) => (
                <li key={ind.id}>
                  <Link href={ind.path} className="text-[#1C241E] hover:text-[#D95D24] inline-flex items-center gap-1.5">
                    <ArrowRight className="w-3 h-3 text-[#B86B45] shrink-0" />
                    <span>{ind.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Individual Plant Species Profiles */}
          <div className="bg-white p-6 rounded-2xl border border-[#E3DFD4]">
            <h2 className="font-serif-editorial text-xl font-bold text-[#122B22] pb-3 border-b border-[#E3DFD4] mb-4">
              Botanical Specimen Guides ({PLANT_SPECIES.length})
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm">
              {PLANT_SPECIES.map((sp) => (
                <li key={sp.slug}>
                  <Link href={`/plants/${sp.slug}/`} className="text-[#1C241E] hover:text-[#D95D24] inline-flex items-center gap-1.5">
                    <ArrowRight className="w-3 h-3 text-[#B86B45] shrink-0" />
                    <span>{sp.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* State & City Supply Corridors */}
          <div className="bg-white p-6 rounded-2xl border border-[#E3DFD4]">
            <h2 className="font-serif-editorial text-xl font-bold text-[#122B22] pb-3 border-b border-[#E3DFD4] mb-4">
              States &amp; Cities Supplied ({STATE_LOCATIONS.length + CITY_LOCATIONS.length})
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm mb-4">
              {STATE_LOCATIONS.map((st) => (
                <li key={st.slug}>
                  <Link href={st.path} className="text-[#122B22] font-semibold hover:text-[#D95D24] inline-flex items-center gap-1.5">
                    <ArrowRight className="w-3 h-3 text-[#1E4E3B] shrink-0" />
                    <span>{st.state} Hub</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-1.5 text-xs pt-3 border-t border-[#E3DFD4]">
              {CITY_LOCATIONS.map((city) => (
                <li key={city.slug}>
                  <Link href={city.path} className="text-[#1C241E] hover:text-[#D95D24] inline-flex items-center gap-1.5">
                    <ArrowRight className="w-3 h-3 text-[#B86B45] shrink-0" />
                    <span>
                      Plant Nursery in {city.city}, {city.state}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Blog & Guides */}
          <div className="bg-white p-6 rounded-2xl border border-[#E3DFD4]">
            <h2 className="font-serif-editorial text-xl font-bold text-[#122B22] pb-3 border-b border-[#E3DFD4] mb-4">
              Horticultural Guides &amp; Blogs ({BLOG_POSTS.length})
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm">
              {BLOG_POSTS.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}/`} className="text-[#1C241E] hover:text-[#D95D24] inline-flex items-center gap-1.5">
                    <ArrowRight className="w-3 h-3 text-[#B86B45] shrink-0" />
                    <span>{post.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Regional City × Category Collection Matrix */}
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E3DFD4]">
            <h2 className="font-serif-editorial text-xl font-bold text-[#122B22] pb-3 border-b border-[#E3DFD4] mb-5">
              Regional Category &amp; City Supply Index ({REGIONAL_MATRIX_ROUTES.length}) · {PILLAR_TOPICS.length} Concept Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
              {REGIONAL_MATRIX_ROUTES.map((item) => {
                const cityName = CITY_LOCATIONS.find((c) => c.slug === item.citySlug)?.city || item.citySlug;
                return (
                  <Link
                    key={item.slug}
                    href={item.path}
                    className="text-[#1C241E] hover:text-[#D95D24] inline-flex items-center gap-1.5 py-1"
                  >
                    <ArrowRight className="w-3 h-3 text-[#B86B45] shrink-0" />
                    <span>
                      {item.category.titlePrefix} in {cityName}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
