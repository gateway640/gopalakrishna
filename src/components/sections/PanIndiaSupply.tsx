import React, { useState } from 'react';
import { PAN_INDIA_STATES } from '../../data/nurseryData';
import { Truck, Clock, ShieldCheck, MapPin, ChevronRight, Navigation } from 'lucide-react';

export const PanIndiaSupply: React.FC = () => {
  const [selectedStateIndex, setSelectedStateIndex] = useState(0);
  const activeState = PAN_INDIA_STATES[selectedStateIndex];

  return (
    <section id="supply-map" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#1A2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1d5337] mb-3">
            <Truck className="w-4 h-4 text-[#C49746]" />
            <span>NATIONWIDE DISTRIBUTION NETWORK</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163828] text-balance">
            Growing Across India
          </h2>
          <p className="mt-4 text-sm sm:text-base text-stone-600 font-light leading-relaxed text-balance">
            From Kadiyam, we supply healthy nursery plants to customers, landscapers, farms, resorts and commercial projects across all Indian states and union territories.
          </p>
        </div>

        {/* Interactive State Logistics Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: State List Tabs */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-4 border border-stone-200 shadow-sm space-y-2">
            <div className="px-3 py-2 text-xs font-semibold text-stone-500 uppercase tracking-wider border-b border-stone-100">
              Select Supply Destination Region:
            </div>
            <div className="space-y-1.5 max-h-[420px] overflow-y-auto pr-1">
              {PAN_INDIA_STATES.map((item, idx) => {
                const isSelected = selectedStateIndex === idx;
                return (
                  <button
                    key={item.state}
                    onClick={() => setSelectedStateIndex(idx)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#163828] text-white shadow-md'
                        : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin
                        className={`w-3.5 h-3.5 ${
                          isSelected ? 'text-[#C49746]' : 'text-emerald-700'
                        }`}
                      />
                      <span>{item.state}</span>
                    </div>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                        isSelected
                          ? 'bg-emerald-950 text-emerald-300'
                          : 'bg-stone-200/70 text-stone-600'
                      }`}
                    >
                      {item.transitDays}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Selected State Logistics Detail & Map Visual */}
          <div className="lg:col-span-7 bg-[#163828] text-white rounded-2xl p-8 lg:p-10 border border-emerald-900/60 shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[420px]">
            {/* Background Map Graphic Accents */}
            <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
              <svg width="340" height="340" viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="90" stroke="#C49746" strokeWidth="2" strokeDasharray="6 4" />
                <circle cx="100" cy="100" r="60" stroke="#22C55E" strokeWidth="1.5" />
                <path d="M100 10 L100 190 M10 100 L190 100" stroke="#FAF8F5" strokeWidth="0.8" opacity="0.5" />
              </svg>
            </div>

            <div>
              {/* Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-800/60 pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C49746]">
                    {activeState.zone} Supply Corridor
                  </span>
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white mt-0.5">
                    {activeState.state}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E241A] border border-emerald-800 text-xs text-emerald-300">
                  <Clock className="w-3.5 h-3.5 text-[#C49746]" />
                  <span>Transit Time: {activeState.transitDays}</span>
                </div>
              </div>

              {/* Logistics Grid */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#0E241A]/70 border border-emerald-900/60">
                  <div className="text-[11px] text-stone-300 mb-1 font-medium">Logistics Mode:</div>
                  <div className="text-sm font-semibold text-white">{activeState.minimumBulkLot}</div>
                  <div className="text-[11px] text-stone-300 mt-1">Temperature-shielded truckbed with root hydration monitoring.</div>
                </div>

                <div className="p-4 rounded-xl bg-[#0E241A]/70 border border-emerald-900/60">
                  <div className="text-[11px] text-stone-300 mb-1 font-medium">Highway Corridor:</div>
                  <div className="text-sm font-semibold text-white">Direct NH-16 Access</div>
                  <div className="text-[11px] text-stone-300 mt-1">Direct freight dispatch within 24 hours of order confirmation.</div>
                </div>
              </div>

              {/* Popular Species for this Region */}
              <div className="mt-6">
                <div className="text-xs font-semibold text-[#C49746] uppercase tracking-wider mb-2">
                  Frequently Dispatched Varieties to {activeState.state}:
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeState.popularSupplies.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-md bg-emerald-950/80 border border-emerald-800/80 text-xs text-stone-200 font-medium"
                    >
                      ✓ {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Guarantee */}
            <div className="mt-8 pt-4 border-t border-emerald-800/60 flex items-center justify-between text-xs text-stone-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C49746]" />
                <span>100% Transit Safe Arrival Guarantee</span>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1 text-emerald-300 hover:text-white font-semibold"
              >
                <span>Check Freight Rates</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
