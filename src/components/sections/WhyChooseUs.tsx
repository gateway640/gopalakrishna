import React from 'react';
import { Sprout, Trees, ShieldCheck, Layers, Truck, Compass } from 'lucide-react';
import { WHY_CHOOSE_US } from '../../data/nurseryData';

const ICONS = [Sprout, Trees, ShieldCheck, Layers, Truck, Compass];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#F2EEE4] text-[#1C241E] border-b border-[#E3DFD4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8A2C] mb-3">
            Quality &amp; Reliability
          </p>
          <h2
            className="font-serif-editorial font-semibold text-[#122B22] leading-[1.15]"
            style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.9rem)' }}
          >
            Why Grow With Gopala Krishna Nursery?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#D8D3C6] rounded-2xl overflow-hidden bg-[#FAF8F4]">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.id}
                className="p-7 sm:p-8 border-r border-b border-[#D8D3C6] flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#122B22]/8 text-[#122B22] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#122B22]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#4F8A2C]">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-sm text-[#515E55] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
