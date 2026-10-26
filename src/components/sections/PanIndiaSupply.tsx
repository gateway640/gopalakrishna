import React, { useState } from 'react';
import { PAN_INDIA_STATES, CITY_LOCATIONS } from '../../data/nurseryData';
import { Truck, Clock, ShieldCheck, MapPin, ChevronRight, Navigation, ArrowRight } from 'lucide-react';
import { Link } from '../../context/RouterContext';

export const PanIndiaSupply: React.FC = () => {
  const [selectedStateIndex, setSelectedStateIndex] = useState(0);
  const activeState = PAN_INDIA_STATES[selectedStateIndex];

  return (
    <section id="supply-map" className="py-16 lg:py-24 bg-[#F7F5EE] border-b border-[#E1E5DC]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1E4E3B] mb-2">
            <Truck className="w-3.5 h-3.5 text-[#B86B45]" />
            <span>INTERSTATE FREIGHT CORRIDORS</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#081B15]">
            Wholesale Plants Delivered to Projects Across India
          </h2>
          <p className="mt-3 text-base text-[#60685F] font-normal leading-relaxed">
            From our nursery in Kadiyam, East Godavari, we coordinate full-truckload (FTL) and part-load dispatches for commercial landscaping projects, farmhouses, and nurseries across India via direct highway freight corridors.
          </p>
        </div>

        {/* State Supply Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: State List Tabs */}
          <div className="lg:col-span-5 bg-white rounded-xl p-4 border border-[#E1E5DC] shadow-sm space-y-2">
            <div className="px-3 py-2 text-xs font-semibold text-[#60685F] uppercase tracking-wider border-b border-[#E1E5DC]">
              Select Destination Region:
            </div>
            <div className="space-y-1.5 max-h-[380px] overflow-y-auto pr-1">
              {PAN_INDIA_STATES.map((item, idx) => {
                const isSelected = selectedStateIndex === idx;
                return (
                  <button
                    key={item.state}
                    onClick={() => setSelectedStateIndex(idx)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#06140F] text-white shadow-sm'
                        : 'bg-[#FAF8F5] text-[#242923] hover:bg-[#E2ECE5]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin
                        className={`w-3.5 h-3.5 ${
                          isSelected ? 'text-[#B86B45]' : 'text-[#1E4E3B]'
                        }`}
                      />
                      <span>{item.state}</span>
                    </div>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                        isSelected
                          ? 'bg-[#06140F] text-emerald-300'
                          : 'bg-[#E1E5DC] text-[#60685F]'
                      }`}
                    >
                      {item.transitDays}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Selected State Logistics Detail */}
          <div className="lg:col-span-7 bg-[#06140F] text-white rounded-xl p-8 border border-emerald-900/60 shadow-xl flex flex-col justify-between min-h-[380px]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-800/60 pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#B86B45]">
                    {activeState.zone} Transit Route
                  </span>
                  <h3 className="font-serif-editorial text-2xl font-bold text-white mt-0.5">
                    {activeState.state}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F2920] border border-emerald-800 text-xs text-emerald-300">
                  <Clock className="w-3.5 h-3.5 text-[#B86B45]" />
                  <span>Transit: {activeState.transitDays}</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[#0F2920]/80 border border-emerald-900/60">
                  <div className="text-[11px] text-stone-300 mb-1 font-medium">Logistics Mode:</div>
                  <div className="text-sm font-semibold text-white">{activeState.minimumBulkLot}</div>
                  <div className="text-[11px] text-stone-400 mt-1">Insulated tarpaulins, root hydration gel, and padded batch dividers.</div>
                </div>

                <div className="p-4 rounded-lg bg-[#0F2920]/80 border border-emerald-900/60">
                  <div className="text-[11px] text-stone-300 mb-1 font-medium">Highway Access:</div>
                  <div className="text-sm font-semibold text-white">Direct NH-16 Corridor</div>
                  <div className="text-[11px] text-stone-400 mt-1">Vehicle loading and e-way bill generation completed in Kadiyam.</div>
                </div>
              </div>

              <div className="mt-6">
                <div className="text-xs font-semibold text-[#B86B45] uppercase tracking-wider mb-2">
                  Frequently Dispatched Plant Categories:
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeState.popularSupplies.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded bg-[#0F2920] border border-emerald-800/80 text-xs text-stone-200"
                    >
                      ✓ {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-emerald-800/60 flex items-center justify-between text-xs text-stone-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#B86B45]" />
                <span>Verified Stock Check Before Dispatch</span>
              </div>
              <Link
                href="/locations/"
                className="inline-flex items-center gap-1 text-emerald-300 hover:text-white font-semibold"
              >
                <span>Browse All 10 City Hubs</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Priority City Pages Link Strip */}
        <div className="mt-12 pt-8 border-t border-[#E1E5DC]">
          <div className="text-xs font-semibold text-[#081B15] uppercase tracking-wider mb-4 text-center sm:text-left">
            Explore Dedicated Wholesale City Pages:
          </div>
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {CITY_LOCATIONS.map((city) => (
              <Link
                key={city.slug}
                href={city.path}
                className="px-3.5 py-1.5 rounded-lg bg-white border border-[#E1E5DC] text-xs text-[#081B15] hover:bg-[#06140F] hover:text-white transition-colors"
              >
                Wholesale Plants {city.city} ({city.state})
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
