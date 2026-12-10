import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { PLANT_CATEGORIES, FEATURED_PLANTS, PLANT_SPECIES, NURSERY_CONTACT } from '../data/nurseryData';
import { SafeImage } from '../components/common/SafeImage';
import { toCanonicalUrl } from '../seo/seoConfig';
import { 
  ShoppingBag, 
  ArrowRight, 
  CheckCircle2, 
  Search, 
  Filter, 
  MessageCircle, 
  Truck, 
  Sparkles,
  TreePine,
  Flower2,
  Trees,
  Leaf,
  Palmtree,
  Sun,
  Droplets,
  Ruler
} from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';

interface PlantCataloguePageProps {
  onOpenQuoteModal: (topic?: string) => void;
}

export const PlantCataloguePage: React.FC<PlantCataloguePageProps> = ({ onOpenQuoteModal }) => {
  const { currentSearch } = useRouter();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>(() => {
    if (!currentSearch) return '';
    const params = new URLSearchParams(currentSearch);
    return params.get('q') || '';
  });

  useEffect(() => {
    if (!currentSearch) return;
    const params = new URLSearchParams(currentSearch);
    const q = params.get('q');
    if (q !== null) setSearchQuery(q);
  }, [currentSearch]);

  const filterTabs = [
    { id: 'all', label: 'All Categories' },
    { id: 'fruit', label: 'Fruit Plants' },
    { id: 'flowering', label: 'Flowering' },
    { id: 'avenue', label: 'Avenue Trees' },
    { id: 'ornamental', label: 'Ornamental' },
    { id: 'palms', label: 'Palms' },
    { id: 'bamboo', label: 'Bamboo' },
    { id: 'indoor', label: 'Indoor' },
    { id: 'outdoor', label: 'Outdoor' },
    { id: 'medicinal', label: 'Medicinal' },
    { id: 'landscape', label: 'Landscaping' },
  ];

  const filteredCategories = useMemo(() => {
    return PLANT_CATEGORIES.filter((cat) => {
      const matchesSearch =
        cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cat.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cat.popularVarieties.some((v) => v.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchesSearch) return false;

      if (selectedFilter === 'all') return true;
      if (selectedFilter === 'fruit') return cat.id.includes('fruit');
      if (selectedFilter === 'flowering') return cat.id.includes('flowering');
      if (selectedFilter === 'avenue') return cat.id.includes('avenue');
      if (selectedFilter === 'ornamental') return cat.id.includes('ornamental');
      if (selectedFilter === 'palms') return cat.id.includes('palm');
      if (selectedFilter === 'bamboo') return cat.id.includes('bamboo');
      if (selectedFilter === 'indoor') return cat.id.includes('indoor') || cat.id.includes('ornamental');
      if (selectedFilter === 'outdoor') return cat.id.includes('outdoor') || cat.id.includes('bonsai');
      if (selectedFilter === 'medicinal') return cat.id.includes('medicinal') || cat.id.includes('aquatic');
      if (selectedFilter === 'landscape') return cat.id.includes('landscaping') || cat.id.includes('avenue') || cat.id.includes('ground');

      return false;
    });
  }, [selectedFilter, searchQuery]);

  const catalogueSchema = {
    '@type': 'ItemList',
    name: 'Kadiyam Plants Nursery Complete Plant & Garden Catalogue',
    numberOfItems: PLANT_CATEGORIES.length,
    itemListElement: PLANT_CATEGORIES.map((cat, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: cat.name,
      url: toCanonicalUrl(`/${cat.slug}/`),
    })),
  };

  return (
    <div className="bg-[#FAF8F4]">
      <SeoHead
        title="Plant & Garden Catalogue | Sri Gopala Krishna Nursery Kadiyam"
        description="Explore 500+ garden and wholesale nursery plants from Sri Gopala Krishna Nursery, Kadiyam: fruit plants, flowering shrubs, avenue trees, indoor plants, palms & landscaping greenery delivered across Vizag, Srikakulam & India."
        keywords="plant catalogue Kadiyam, garden plants list, wholesale plant nursery catalogue, fruit plants, flowering plants, indoor plants, avenue trees, Sri Gopala Krishna Nursery"
        canonicalPath="/plant-catalogue/"
        pageType="CollectionPage"
        breadcrumbs={[{ label: 'Plant Catalogue' }]}
        jsonLd={catalogueSchema}
      />

      <Breadcrumbs items={[{ label: 'Plant Catalogue' }]} />

      {/* Header Banner */}
      <section className="py-14 lg:py-20 bg-[#122B22] text-white relative overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-[#DFC07A] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-[#DFC07A]" />
            <span>KADIYAM WHOLESALE INVENTORY BROWSER</span>
          </div>

          <h1 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-bold text-[#FAF8F5] leading-tight text-balance">
            Nursery Plant Catalogue for Bulk Purchasing
          </h1>

          <p className="mt-4 text-base sm:text-lg text-stone-300 font-light leading-relaxed text-balance">
            Explore commercial plant categories cultivated in the fertile Godavari delta of Kadiyam. Supplied in volume for landscape contractors, commercial developers, resorts, farmhouses, and regional retail nurseries.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-stone-300">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#DFC07A]" /> Farm-Gate Wholesale Pricing
            </span>
            <span className="text-stone-500">·</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#DFC07A]" /> Dedicated 20ft/32ft Container Trucks
            </span>
            <span className="text-stone-500">·</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#DFC07A]" /> Direct Nursery Field Dispatch
            </span>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="bg-white border-b border-[#E3DFD4] sticky top-16 sm:top-[68px] z-30 shadow-xs">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    selectedFilter === tab.id
                      ? 'bg-[#081B15] text-white shadow-xs'
                      : 'bg-[#FAF8F5] text-[#536259] hover:text-[#081B15] hover:bg-stone-200/60 border border-[#E5E9E2]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#536259] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search species or varieties..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF8F5] rounded-lg border border-[#E5E9E2] text-[#081B15] placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-[#081B15] focus:bg-white"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Main Inventory Categories Grid */}
      <section className="py-16 bg-[#FAF8F5] border-b border-[#E5E9E2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15]">
                Available Plant Categories
              </h2>
              <p className="text-xs text-[#536259] mt-1">
                Showing {filteredCategories.length} core botanical categories cultivated for wholesale dispatch
              </p>
            </div>
            
            <button
              onClick={() => onOpenQuoteModal('Plant Catalogue')}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#081B15] bg-white border border-[#E5E9E2] px-3.5 py-2 rounded-lg hover:bg-stone-50"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#B86B45]" />
              <span>Request Master Plant Schedule Quote</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCategories.map((cat) => (
              <motion.div
                key={cat.id}
                whileHover={{ y: -7, scale: 1.018 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="plant-card-lift bg-white rounded-2xl border border-[#E5E9E2] overflow-hidden flex flex-col justify-between shadow-xs group"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden relative bg-stone-100">
                    <SafeImage
                      src={cat.image}
                      alt={`${cat.name} — ${cat.shortDesc} at Sri Gopala Krishna Nursery`}
                      aspectRatio="aspect-[16/10]"
                      categoryTag={cat.name}
                    />
                    <div className="absolute top-3 left-3 bg-[#081B15]/85 backdrop-blur-xs text-[#DFC07A] text-[10.5px] font-semibold px-2.5 py-1 rounded-md border border-white/10 uppercase tracking-wider">
                      Wholesale Dispatch
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif-editorial text-xl font-bold text-[#081B15] group-hover:text-[#1E4E3B] transition-colors">
                      {cat.name}
                    </h3>
                    
                    <p className="mt-2 text-xs text-[#536259] leading-relaxed line-clamp-3">
                      {cat.shortDesc}
                    </p>

                    {/* Popular Cultivars Badge List */}
                    <div className="mt-4 pt-3 border-t border-[#E5E9E2]">
                      <div className="text-[11px] font-bold text-[#081B15] uppercase tracking-wider mb-1.5">
                        Popular Varieties Cultivated:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.popularVarieties.slice(0, 4).map((v, i) => (
                          <span
                            key={i}
                            className="text-[10.5px] bg-[#FAF8F5] text-[#1E3027] px-2 py-0.5 rounded border border-[#E5E9E2]"
                          >
                            {v}
                          </span>
                        ))}
                        {cat.popularVarieties.length > 4 && (
                          <span className="text-[10.5px] text-[#8A5A36] font-semibold self-center">
                            +{cat.popularVarieties.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Sizing & Packaging */}
                    <div className="mt-3 text-[11px] text-[#536259]">
                      <span className="font-semibold text-[#081B15]">Packaging: </span>
                      <span>{cat.packagingMethod}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-6 pt-0 border-t border-[#E5E9E2]/60 mt-2 flex items-center justify-between gap-3">
                  <Link
                    href={`/${cat.slug}/`}
                    className="text-xs font-semibold text-[#081B15] hover:text-[#1E4E3B] flex items-center gap-1"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal(cat.name)}
                    className="btn-primary text-xs py-2 px-3.5 min-h-[38px] rounded-lg"
                  >
                    <span>Enquire Bulk Orders</span>
                  </button>
                </div>

              </motion.div>
            ))}
          </div>

          {filteredCategories.length === 0 && (
            <div className="text-center py-16 bg-white rounded-2xl border border-[#E5E9E2] p-8">
              <Search className="w-8 h-8 text-stone-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#081B15]">No plant categories matched your search</h3>
              <p className="text-xs text-[#536259] mt-1 max-w-sm mx-auto">
                Try searching for general terms like "Palms", "Mango", "Bougainvillea", or clear your filter to browse all available nursery categories.
              </p>
              <button
                onClick={() => {
                  setSelectedFilter('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 bg-[#081B15] text-white text-xs font-semibold rounded-lg"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Signature Botanical Specimens & Care Specifications */}
      <section className="py-14 bg-[#F7F5EE] border-b border-[#E5E9E2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B]">
                HOME GARDEN &amp; COMMERCIAL SPECIFICATIONS
              </span>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15] mt-1">
                Signature Varieties &amp; Botanical Care Guide
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <Link
                href="/wholesale-plants-india/andhra-pradesh/visakhapatnam/"
                className="px-3 py-1.5 rounded-lg bg-white border border-[#E5E9E2] font-semibold text-[#081B15] hover:border-[#081B15]"
              >
                Visakhapatnam (Vizag) Supply →
              </Link>
              <Link
                href="/wholesale-plants-india/andhra-pradesh/srikakulam/"
                className="px-3 py-1.5 rounded-lg bg-white border border-[#E5E9E2] font-semibold text-[#081B15] hover:border-[#081B15]"
              >
                Srikakulam Supply →
              </Link>
              <Link
                href="/garden-plants/"
                className="px-3 py-1.5 rounded-lg bg-[#122B22] text-[#DFC07A] font-semibold hover:bg-[#1E4E3B]"
              >
                Plant Spacing Calculator →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_PLANTS.map((plant) => (
              <div
                key={plant.id}
                className="bg-white rounded-2xl border border-[#E5E9E2] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="text-[11px] font-mono italic text-[#1E4E3B]">
                    {plant.botanicalName}
                  </div>
                  <h3 className="font-serif-editorial text-xl font-bold text-[#081B15] mt-1">
                    {plant.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#536259] leading-relaxed">
                    {plant.description}
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2 p-2.5 bg-[#FAF8F5] rounded-lg border border-[#E5E9E2] text-[11px] text-center">
                    <div>
                      <Sun className="w-3.5 h-3.5 text-amber-600 mx-auto mb-0.5" />
                      <span className="font-semibold text-[#081B15] block">{plant.sunlight}</span>
                    </div>
                    <div className="border-x border-[#E5E9E2]">
                      <Droplets className="w-3.5 h-3.5 text-blue-600 mx-auto mb-0.5" />
                      <span className="font-semibold text-[#081B15] block">{plant.waterNeed}</span>
                    </div>
                    <div>
                      <Ruler className="w-3.5 h-3.5 text-[#1E4E3B] mx-auto mb-0.5" />
                      <span className="font-semibold text-[#081B15] block">{plant.matureHeight}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E5E9E2] flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#536259] truncate">
                    {plant.containerSizes.join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal(plant.name)}
                    className="text-xs font-semibold text-[#B86B45] hover:underline shrink-0 cursor-pointer"
                  >
                    Get Quote →
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-10 border-t border-[#E5E9E2]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-3">
              <div>
                <h3 className="font-serif-editorial text-2xl font-bold text-[#081B15]">
                  Complete Species Directory ({PLANT_SPECIES.length} Individual Plant Guides)
                </h3>
                <p className="text-xs sm:text-sm text-[#536259] mt-1">
                  Open dedicated planting spacing, sunlight, soil mix, and Coastal Andhra adaptability profiles for every popular plant variety.
                </p>
              </div>
              <Link href="/sitemap/" className="text-xs font-semibold text-[#D95D24] hover:underline shrink-0">
                View Full Sitemap Index →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PLANT_SPECIES.map((sp) => (
                <Link
                  key={sp.slug}
                  href={`/plants/${sp.slug}/`}
                  className="p-4 rounded-xl bg-white border border-[#E5E9E2] hover:border-[#081B15] transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <div className="text-[10.5px] font-mono italic text-[#1E4E3B]">
                      {sp.botanicalName}
                    </div>
                    <h4 className="font-serif-editorial text-base font-bold text-[#081B15] group-hover:text-[#D95D24] mt-1">
                      {sp.name}
                    </h4>
                  </div>
                  <div className="mt-3 text-xs font-semibold text-[#B86B45] inline-flex items-center gap-1">
                    <span>Specs &amp; Spacing</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bulk Sourcing Protocol Strip */}
      <section className="py-12 bg-white border-b border-[#E5E9E2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#E5E9E2] flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#E2ECE5] text-[#081B15] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#081B15]">Container Truck Staging</h3>
                <p className="text-xs text-[#536259] mt-1 leading-relaxed">
                  Consolidate trees, shrubs, and groundcovers in dedicated 20ft, 24ft, or 32ft ventilated container trucks.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#E5E9E2] flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#E2ECE5] text-[#081B15] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#081B15]">Real-Time Stock Verification</h3>
                <p className="text-xs text-[#536259] mt-1 leading-relaxed">
                  Before confirming orders, our team inspects field batches and shares real photographic evidence of current heights and caliper.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF8F5] border border-[#E5E9E2] flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#E2ECE5] text-[#081B15] flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#081B15]">WhatsApp BOQ Review</h3>
                <p className="text-xs text-[#536259] mt-1 leading-relaxed">
                  Send your landscape architect's BOQ or plant schedule directly to our desk on WhatsApp for fast turn-around.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom CTA Block */}
      <section className="py-14 bg-[#081B15] text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#FAF8F5]">
            Need Specific Plant Sizes or Architect Sizing?
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-stone-300 leading-relaxed">
            Connect directly with our Kadiyam nursery desk. We verify bag diameter, clear stem height, and root-ball readiness for your project timeline.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => onOpenQuoteModal('Custom Sizing')}
              className="btn-primary bg-[#B86B45] hover:bg-[#A35936] text-white text-xs py-2.5 px-6 border border-[#DFC07A]/30"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Request Wholesale Quotation</span>
            </button>
            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-xs py-2.5 px-6"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>Consult on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
