import React from 'react';
import { PLANT_CATEGORIES } from '../../data/nurseryData';
import { SafeImage } from '../common/SafeImage';
import { ArrowRight, Leaf } from 'lucide-react';

interface PlantCategoriesProps {
  onSelectCategory: (categoryId: string) => void;
}

export const PlantCategories: React.FC<PlantCategoriesProps> = ({ onSelectCategory }) => {
  return (
    <section id="categories" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#1A2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1d5337] mb-3">
            <Leaf className="w-3.5 h-3.5 text-[#C49746]" />
            <span>NURSERY SPECIES & CULTIVARS</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163828] text-balance">
            Explore Our Plant Collection
          </h2>
          <p className="mt-4 text-sm sm:text-base text-stone-600 font-light leading-relaxed text-balance">
            From fruit-bearing varieties to landscape-ready ornamentals, discover plants cultivated for gardens, farms, resorts and large-scale projects across India.
          </p>
        </div>

        {/* Categories Asymmetric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PLANT_CATEGORIES.map((cat, idx) => {
            // Give subtle asymmetric prominence to top categories
            const isLarge = idx === 0 || idx === 1;

            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`group cursor-pointer rounded-2xl overflow-hidden bg-white border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1 ${
                  isLarge ? 'sm:col-span-2 lg:col-span-2' : 'col-span-1'
                }`}
              >
                {/* Image Container with Zoom */}
                <div className="relative overflow-hidden">
                  <SafeImage
                    src={cat.image}
                    alt={`${cat.name} cultivated at Sri Gopala Krishna Nursery Kadiyam`}
                    aspectRatio={isLarge ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                    categoryTag={cat.name}
                    className="transform transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle Corner Badge */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#163828]/85 backdrop-blur-sm text-[11px] font-medium text-stone-200 border border-emerald-800/40">
                    {cat.varietyCount}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif-editorial text-xl font-bold text-[#163828] group-hover:text-[#1d5337] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed font-light line-clamp-2">
                      {cat.shortDesc}
                    </p>

                    {/* Popular Varieties Subtext */}
                    <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap gap-1.5 text-[11px] text-stone-500">
                      {cat.popularVarieties.slice(0, 3).map((v, i) => (
                        <span key={i} className="after:content-['·'] last:after:content-none after:ml-1">
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Action Link */}
                  <div className="mt-5 pt-3 flex items-center justify-between text-xs font-semibold text-[#1d5337] group-hover:text-[#163828]">
                    <span>View Varieties & Specs</span>
                    <ArrowRight className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1 text-[#C49746]" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
