import React from 'react';
import { WHY_CHOOSE_US } from '../../data/nurseryData';
import { Award, Sprout, ShieldCheck, Layers, Truck, Compass } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const iconMap: { [key: string]: React.ReactNode } = {
    exp: <Award className="w-6 h-6 text-[#C49746]" />,
    varieties: <Sprout className="w-6 h-6 text-[#C49746]" />,
    health: <ShieldCheck className="w-6 h-6 text-[#C49746]" />,
    scale: <Layers className="w-6 h-6 text-[#C49746]" />,
    logistics: <Truck className="w-6 h-6 text-[#C49746]" />,
    guidance: <Compass className="w-6 h-6 text-[#C49746]" />,
  };

  return (
    <section className="py-20 lg:py-28 bg-[#F4F0EA] text-[#1A2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1d5337] mb-3">
            <span className="w-6 h-0.5 bg-[#C49746]" />
            <span>THE KADIYAM ADVANTAGE</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163828] text-balance">
            Why Grow With Sri Gopala Krishna Nursery?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-stone-600 font-light leading-relaxed text-balance">
            Horticultural precision, fertile Godavari delta roots, and nationwide logistics trusted by thousands of landscapers and plant enthusiasts.
          </p>
        </div>

        {/* 6 Feature Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={item.id}
              className="bg-white p-8 rounded-2xl border border-stone-200/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#163828] flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                    {iconMap[item.id] || <Sprout className="w-6 h-6 text-[#C49746]" />}
                  </div>
                  <span className="font-mono text-xs text-stone-400 font-semibold">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-serif-editorial text-xl font-bold text-[#163828] group-hover:text-[#1d5337] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-emerald-800 mt-1">
                  {item.subtitle}
                </p>
                <p className="mt-3 text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-1.5 text-[11px] font-semibold text-[#1d5337]">
                <span>Verified Nursery Standard</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
