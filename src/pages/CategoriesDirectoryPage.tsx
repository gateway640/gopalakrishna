import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { PLANT_CATEGORIES, FEATURED_PLANTS } from '../data/nurseryData';
import { SafeImage } from '../components/common/SafeImage';
import { toCanonicalUrl } from '../seo/seoConfig';
import { ShoppingBag, ArrowRight, CheckCircle2, Leaf } from 'lucide-react';
import { Link } from '../context/RouterContext';

export const CategoriesDirectoryPage: React.FC<{ onOpenQuoteModal: (cat?: string) => void }> = ({ onOpenQuoteModal }) => {
  const schema = {
    '@type': 'ItemList',
    name: 'Nursery & Garden Plant Categories Directory',
    numberOfItems: PLANT_CATEGORIES.length,
    itemListElement: PLANT_CATEGORIES.map((cat, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: cat.name,
      url: toCanonicalUrl(`/${cat.slug}/`),
    })),
  };

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title="Plant & Garden Categories Directory | Sri Gopala Krishna Nursery Kadiyam"
        description="Browse 14 garden and wholesale plant categories cultivated at Sri Gopala Krishna Nursery in Kadiyam: Fruit plants, avenue trees, palms, bougainvillea, indoor foliage, bamboo, bonsai & landscaping species."
        keywords="plant categories Kadiyam, garden plant categories, wholesale fruit plants, avenue trees, ornamental plants, indoor plants, palms, Sri Gopala Krishna Nursery"
        canonicalPath="/plant-categories/"
        pageType="CollectionPage"
        breadcrumbs={[{ label: 'Plant Categories' }]}
        jsonLd={schema}
      />

      <Breadcrumbs items={[{ label: 'Plant Categories' }]} />

      {/* Hero Header */}
      <section className="py-14 lg:py-20 bg-[#06140F] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#B86B45] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <Leaf className="w-3.5 h-3.5" />
            <span>500+ CULTIVATED BOTANICAL VARIETIES</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#F7F5EE] leading-tight text-balance">
            Wholesale Plant Categories & Species Directory
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            Explore plants cultivated for gardens, orchards, commercial forestry, resorts, and master-planned townships — raised in the nutrient-dense alluvial soils of Kadiyam, Andhra Pradesh.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {PLANT_CATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                className="bg-[#FAF8F5] rounded-2xl border border-[#E1E5DC] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-4 rounded-xl overflow-hidden aspect-[16/11] border border-[#E1E5DC]">
                  <SafeImage
                    src={cat.image}
                    alt={`${cat.name} — ${cat.shortDesc}`}
                    aspectRatio="aspect-[16/11]"
                    categoryTag={cat.name}
                  />
                </div>

                <div className="lg:col-span-8 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#B86B45]">
                        {cat.varietyCount} in Stock
                      </span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white border border-[#E1E5DC] text-[#1E4E3B]">
                        Wholesale & Bulk Ready
                      </span>
                    </div>

                    <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15] mt-1.5">
                      {cat.name}
                    </h2>

                    <p className="mt-3 text-sm text-[#60685F] leading-relaxed">
                      {cat.longDesc}
                    </p>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-3 border-t border-[#E1E5DC]">
                      <div>
                        <strong className="text-[#081B15]">Popular Cultivars: </strong>
                        <span className="text-[#60685F]">{cat.popularVarieties.join(', ')}</span>
                      </div>
                      <div>
                        <strong className="text-[#081B15]">Packaging: </strong>
                        <span className="text-[#60685F]">{cat.packagingMethod}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E1E5DC] flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/${cat.slug}/`}
                      className="btn-primary text-xs py-2.5 px-5 min-h-[42px]"
                    >
                      <span>Explore {cat.name} Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      onClick={() => onOpenQuoteModal(cat.name)}
                      className="btn-secondary text-xs py-2.5 px-5 min-h-[42px]"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#B86B45]" />
                      <span>Request Quote for {cat.name}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
