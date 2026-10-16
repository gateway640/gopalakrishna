import React from 'react';
import { PLANT_CATEGORIES } from '../../data/nurseryData';
import { SafeImage } from '../common/SafeImage';
import { ArrowRight, Leaf } from 'lucide-react';
import { Link } from '../../context/RouterContext';

export const PlantCategories: React.FC = () => {
  return (
    <section id="categories" className="py-16 lg:py-24 bg-white border-b border-[#E1E5DC]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#356B4B] mb-2">
            <Leaf className="w-3.5 h-3.5 text-[#B86B45]" />
            <span>COMMERCIAL CATALOGUE</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#173F32]">
            Explore Our Wholesale Plant Collection
          </h2>
          <p className="mt-3 text-base text-[#60685F] font-normal leading-relaxed">
            Cultivated across acres in Kadiyam’s Godavari delta, our plant collection encompasses 500+ commercial varieties propagated for high vigor, genetic uniformity, and resilience across Indian climates.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLANT_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="group bg-[#FAF8F5] rounded-xl overflow-hidden border border-[#E1E5DC] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="relative overflow-hidden aspect-[16/10]">
                <SafeImage
                  src={cat.image}
                  alt={`${cat.name} wholesale supply from Kadiyam`}
                  aspectRatio="aspect-[16/10]"
                  categoryTag={cat.name}
                  className="group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-[#173F32]/85 text-white text-[11px] font-medium backdrop-blur-sm">
                  {cat.varietyCount}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-editorial text-lg font-bold text-[#173F32] group-hover:text-[#356B4B] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#60685F] leading-relaxed line-clamp-2">
                    {cat.shortDesc}
                  </p>

                  <div className="mt-3 pt-2 border-t border-[#E1E5DC] flex flex-wrap gap-1 text-[11px] text-stone-500">
                    {cat.popularVarieties.slice(0, 3).map((v, i) => (
                      <span key={i} className="after:content-['·'] last:after:content-none after:ml-1">
                        {v}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E1E5DC]">
                  <Link
                    href={`/${cat.slug}/`}
                    className="inline-flex items-center justify-between w-full text-xs font-semibold text-[#173F32] group-hover:text-[#356B4B]"
                  >
                    <span>View Wholesale Catalog</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#B86B45]" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Directory Link */}
        <div className="mt-12 text-center">
          <Link
            href="/plant-categories/"
            className="btn-secondary"
          >
            <span>Browse Complete Plant Categories Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
