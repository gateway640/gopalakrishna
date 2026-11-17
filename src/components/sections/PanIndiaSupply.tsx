import React, { useState } from 'react';
import { ArrowRight, MapPin, Truck } from 'lucide-react';
import { PAN_INDIA_STATES } from '../../data/nurseryData';
import { Link } from '../../context/RouterContext';

interface MapHub {
  id: string;
  label: string;
  stateName: string;
  x: number;
  y: number;
  href: string;
}

const ORIGIN_KADIYAM = { x: 248, y: 282 };

const MAP_HUBS: MapHub[] = [
  { id: 'delhi', label: 'Delhi NCR', stateName: 'Delhi NCR, Haryana & Punjab', x: 175, y: 118, href: '/wholesale-plants-india/delhi-ncr/' },
  { id: 'gujarat', label: 'Gujarat', stateName: 'Gujarat (Ahmedabad, Surat, Vadodara, Rajkot)', x: 112, y: 215, href: '/wholesale-plants-india/gujarat/ahmedabad/' },
  { id: 'maharashtra', label: 'Mumbai / Pune', stateName: 'Maharashtra (Mumbai, Pune, Nagpur, Nashik)', x: 146, y: 274, href: '/wholesale-plants-india/maharashtra/mumbai/' },
  { id: 'telangana', label: 'Hyderabad', stateName: 'Telangana & Andhra Pradesh', x: 202, y: 292, href: '/wholesale-plants-india/telangana/hyderabad/' },
  { id: 'odisha', label: 'Odisha / WB', stateName: 'Odisha & West Bengal (Bhubaneswar, Kolkata)', x: 292, y: 234, href: '/wholesale-plants-india/odisha/bhubaneswar/' },
  { id: 'karnataka', label: 'Bengaluru', stateName: 'Karnataka (Bengaluru, Mysuru, Hubballi)', x: 176, y: 350, href: '/wholesale-plants-india/karnataka/bengaluru/' },
  { id: 'tamilnadu', label: 'Chennai', stateName: 'Tamil Nadu (Chennai, Coimbatore, Madurai)', x: 216, y: 368, href: '/wholesale-plants-india/tamil-nadu/chennai/' },
  { id: 'kerala', label: 'Kochi', stateName: 'Kerala (Kochi, Trivandrum, Kozhikode)', x: 170, y: 405, href: '/wholesale-plants-india/kerala/kochi/' },
];

export const PanIndiaSupply: React.FC = () => {
  const [selectedStateIndex, setSelectedStateIndex] = useState(0);
  const activeState = PAN_INDIA_STATES[selectedStateIndex] || PAN_INDIA_STATES[0];

  const matchIndexForHub = (stateName: string) => {
    const idx = PAN_INDIA_STATES.findIndex((s) => s.state === stateName);
    return idx >= 0 ? idx : 0;
  };

  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F4] text-[#1C241E] border-b border-[#E3DFD4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Stylized Vector India Supply Corridor Map */}
          <div className="lg:col-span-5 bg-[#122B22] rounded-2xl p-6 sm:p-8 text-[#FAF8F4] relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFC07A]">
                  Highway Freight Corridors
                </span>
                <h3 className="font-serif-editorial text-xl font-semibold text-[#FAF8F4]">
                  Direct Dispatch from Kadiyam
                </h3>
              </div>
              <Truck className="w-5 h-5 text-[#DFC07A]" />
            </div>

            <div className="relative w-full max-w-[380px] mx-auto">
              <svg
                viewBox="0 0 400 445"
                className="w-full h-auto"
                role="img"
                aria-label="Pan-India wholesale plant supply corridors originating from Kadiyam, Andhra Pradesh"
              >
                {/* Clean Stylized India Botanical Silhouette */}
                <path
                  d="M174,28 L206,36 L220,56 L208,84 L236,104 L268,128 L314,154 L352,158 L368,180 L344,210 L322,202 L298,228 L302,256 L278,274 L252,292 L226,336 L216,384 L190,428 L168,412 L152,368 L138,314 L126,262 L92,240 L76,204 L106,184 L118,144 L144,118 L152,72 Z"
                  fill="#193A2E"
                  stroke="rgba(223, 192, 122, 0.35)"
                  strokeWidth="1.5"
                />

                {/* Corridor Lines Radiating from Kadiyam */}
                {MAP_HUBS.map((hub) => {
                  const isActive =
                    PAN_INDIA_STATES[selectedStateIndex]?.state === hub.stateName;
                  const midX = (ORIGIN_KADIYAM.x + hub.x) / 2;
                  const midY = (ORIGIN_KADIYAM.y + hub.y) / 2 - 14;
                  return (
                    <path
                      key={`route-${hub.id}`}
                      d={`M${ORIGIN_KADIYAM.x},${ORIGIN_KADIYAM.y} Q${midX},${midY} ${hub.x},${hub.y}`}
                      fill="none"
                      stroke={isActive ? '#DFC07A' : 'rgba(250,248,244,0.24)'}
                      strokeWidth={isActive ? '2.2' : '1.1'}
                      strokeDasharray={isActive ? 'none' : '4 4'}
                    />
                  );
                })}

                {/* City Destination Nodes */}
                {MAP_HUBS.map((hub) => {
                  const idx = matchIndexForHub(hub.stateName);
                  const isActive = selectedStateIndex === idx;
                  return (
                    <g
                      key={hub.id}
                      onClick={() => setSelectedStateIndex(idx)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={hub.x}
                        cy={hub.y}
                        r={isActive ? 6.5 : 4.5}
                        fill={isActive ? '#DFC07A' : '#5F9E34'}
                        stroke="#FAF8F4"
                        strokeWidth="1.5"
                      />
                      <text
                        x={hub.x + (hub.x < ORIGIN_KADIYAM.x ? -8 : 8)}
                        y={hub.y + 4}
                        textAnchor={hub.x < ORIGIN_KADIYAM.x ? 'end' : 'start'}
                        fontSize="10.5"
                        fontWeight={isActive ? '700' : '500'}
                        fill={isActive ? '#FAF8F4' : '#CBD5CE'}
                      >
                        {hub.label}
                      </text>
                    </g>
                  );
                })}

                {/* Kadiyam Origin Marker */}
                <circle
                  cx={ORIGIN_KADIYAM.x}
                  cy={ORIGIN_KADIYAM.y}
                  r="7.5"
                  fill="#D95D24"
                  stroke="#FAF8F4"
                  strokeWidth="2"
                />
                <text
                  x={ORIGIN_KADIYAM.x + 11}
                  y={ORIGIN_KADIYAM.y + 4}
                  fontSize="11.5"
                  fontWeight="700"
                  fill="#DFC07A"
                >
                  Kadiyam (Origin)
                </text>
              </svg>
            </div>

            <div className="mt-4 pt-4 border-t border-white/12 flex items-center justify-between text-xs text-stone-300">
              <span>Origin: Kadiyam, NH-16 Freight Corridor</span>
              <Link href="/locations/" className="text-[#DFC07A] font-semibold hover:underline">
                View All Cities →
              </Link>
            </div>
          </div>

          {/* Right: Editorial Details & Interactive State Corridor Selector */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8A2C] mb-3">
                Pan-India Wholesale Logistics
              </p>
              <h2
                className="font-serif-editorial font-semibold text-[#122B22] leading-[1.15]"
                style={{ fontSize: 'clamp(1.95rem, 3.6vw, 3rem)' }}
              >
                Growing Across India
              </h2>
              <p className="mt-3 text-base text-[#515E55] leading-relaxed">
                Positioned just 3 km off National Highway 16 near Rajahmundry, our Kadiyam nursery dispatches dedicated ventilated container trucks to commercial sites, farmhouses, and nurseries across 28+ Indian states. Select a corridor to view transit times and popular species.
              </p>
            </div>

            {/* Interactive State Tabs */}
            <div className="flex flex-wrap gap-2">
              {PAN_INDIA_STATES.map((stateObj, idx) => {
                const isSelected = selectedStateIndex === idx;
                return (
                  <button
                    key={stateObj.state}
                    type="button"
                    onClick={() => setSelectedStateIndex(idx)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#122B22] text-[#FAF8F4]'
                        : 'bg-[#F2EEE4] text-[#1C241E] hover:bg-[#E3DFD4]'
                    }`}
                  >
                    {stateObj.state.split(' (')[0]}
                  </button>
                );
              })}
            </div>

            {/* Active Corridor Specification Card */}
            <div className="bg-[#FFFFFF] border border-[#E3DFD4] rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E3DFD4]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4F8A2C]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{activeState.zone}</span>
                  </div>
                  <h3 className="font-serif-editorial text-2xl font-semibold text-[#122B22] mt-1">
                    {activeState.state}
                  </h3>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-[11px] uppercase tracking-wider text-[#515E55]">
                    Estimated Road Transit
                  </div>
                  <div className="text-base font-bold text-[#D95D24]">
                    {activeState.transitDays}
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#515E55] mb-2">
                  Most Supplied Varieties Along This Route
                </div>
                <p className="text-sm font-medium text-[#122B22]">
                  {activeState.popularSupplies.join(' · ')}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#515E55]">
                <span>Freight Option: {activeState.minimumBulkLot}</span>
                <Link
                  href="/locations/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#122B22] hover:text-[#D95D24]"
                >
                  <span>Explore City Delivery Hubs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
