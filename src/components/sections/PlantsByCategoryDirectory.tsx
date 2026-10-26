import React from 'react';
import { ArrowRight, TreePine, Flower2, Trees, Leaf, Palmtree, Sparkles, Building2, Hotel } from 'lucide-react';
import { PLANT_CATEGORIES } from '../../data/nurseryData';
import { Link } from '../../context/RouterContext';

export const PlantsByCategoryDirectory: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#FCFBF6] border-b border-[#E5E9E2]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#617D45] mb-2">
            COMPLETE NURSERY INVENTORY DIRECTORY
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102F25] tracking-tight">
            Plants by Category
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#536259] leading-relaxed">
            Direct farm-gate access to 12 primary plant categories cultivated across the Godavari delta. Select any category to view species specifications, container sizing, and bulk ordering procedures.
          </p>
        </div>

        {/* 12 Categories Clean Discovery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PLANT_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/${cat.slug}/`}
              className="p-6 rounded-2xl bg-white border border-[#E5E9E2] hover:border-[#617D45]/60 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-[#617D45] uppercase tracking-wider">
                    {cat.varietyCount}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#102F25]/5 group-hover:bg-[#D5E6A2] text-[#102F25] flex items-center justify-center transition-colors">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>

                <h3 className="font-serif-editorial text-xl font-bold text-[#102F25] group-hover:text-[#1C4938] transition-colors mb-2">
                  {cat.name}
                </h3>

                <p className="text-xs text-[#536259] leading-relaxed line-clamp-2 mb-4 font-light">
                  {cat.shortDesc}
                </p>

                <div className="pt-3 border-t border-[#F0EFE9] flex flex-wrap gap-1 text-[11px] text-[#536259]">
                  {cat.popularVarieties.slice(0, 3).map((v, i) => (
                    <span key={i} className="after:content-['·'] last:after:content-none after:ml-1 after:text-[#AAB8A9]">
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#F0EFE9] flex items-center justify-between text-xs font-semibold text-[#102F25] group-hover:text-[#617D45]">
                <span>Explore Sourcing Guide</span>
                <span>→</span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};
