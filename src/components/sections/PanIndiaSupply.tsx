import React, { useState } from 'react';
import { ArrowRight, MapPin, Truck } from 'lucide-react';
import { PAN_INDIA_STATES, CITY_LOCATIONS } from '../../data/nurseryData';
import { Link } from '../../context/RouterContext';

/**
 * Cartographic Mercator-like projection from real [longitude, latitude]
 * into SVG viewBox (0 0 460 520) covering India [68°E–97.5°E, 7.5°N–37.2°N].
 */
const projectCoord = (lng: number, lat: number): [number, number] => {
  const x = (lng - 67.2) * 14.2 + 16;
  const y = (37.4 - lat) * 16.2 + 16;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
};

const buildSvgPath = (coords: [number, number][], close = true): string => {
  return (
    coords
      .map(([lng, lat], i) => {
        const [x, y] = projectCoord(lng, lat);
        return `${i === 0 ? 'M' : 'L'}${x},${y}`;
      })
      .join(' ') + (close ? ' Z' : '')
  );
};

/**
 * Official Survey of India External Boundary Coordinates [lng, lat]
 * Traces: Jammu & Kashmir / Ladakh -> Himachal & Uttarakhand -> UP/Bihar (south of Nepal)
 * -> Sikkim -> Siliguri Corridor -> Assam/Arunachal Pradesh (McMahon Line)
 * -> Nagaland, Manipur, Mizoram, Tripura, Meghalaya -> West Bengal Sundarbans
 * -> Odisha (Chilika) -> Andhra Pradesh (Godavari-Krishna Delta) -> Tamil Nadu (Kanyakumari)
 * -> Kerala -> Karnataka -> Goa -> Maharashtra -> Gujarat (Kathiawar & Kutch Peninsulas)
 * -> Rajasthan (Thar Frontier) -> Punjab -> J&K.
 */
const INDIA_MAINLAND_COORDS: [number, number][] = [
  // Northern Crown: Gilgit-Baltistan, Kashmir & Ladakh
  [74.7, 37.05],
  [75.55, 36.9],
  [76.1, 36.65],
  [76.85, 36.2],
  [77.8, 35.55],
  [78.4, 35.65],
  [79.6, 35.8],
  [80.05, 35.35],
  [80.35, 34.45],
  [79.8, 33.9],
  [79.15, 33.4],
  [79.45, 32.85],
  [78.85, 32.6],
  [78.45, 32.1],
  // Himachal Pradesh & Uttarakhand Himalayan Frontier
  [78.95, 31.65],
  [79.65, 31.1],
  [80.4, 30.55],
  [81.05, 30.2],
  // Indo-Nepal Border (Uttarakhand -> UP -> Bihar)
  [80.1, 29.15],
  [80.6, 28.7],
  [81.6, 28.2],
  [82.65, 27.75],
  [83.85, 27.45],
  [84.9, 27.0],
  [85.95, 26.65],
  [87.1, 26.5],
  [88.15, 26.65],
  // Sikkim Crown
  [88.1, 27.35],
  [88.18, 27.92],
  [88.78, 27.98],
  [88.92, 27.32],
  // Dooars & Indo-Bhutan Border
  [89.1, 26.85],
  [90.15, 26.8],
  [91.15, 26.82],
  [92.05, 26.86],
  // Arunachal Pradesh Northern Frontier
  [91.68, 27.68],
  [92.45, 27.9],
  [93.35, 28.35],
  [94.3, 28.88],
  [95.15, 29.22],
  [96.12, 29.35],
  [96.62, 28.72],
  [97.38, 28.18],
  [97.12, 27.68],
  // Eastern Frontier: Nagaland, Manipur & Mizoram
  [96.45, 27.2],
  [95.4, 26.75],
  [95.12, 26.05],
  [94.75, 25.4],
  [94.62, 24.65],
  [94.3, 23.95],
  [93.45, 23.85],
  [93.32, 23.1],
  [93.02, 22.12],
  [92.62, 22.05],
  [92.38, 22.85],
  [92.18, 23.65],
  // Tripura Peninsula
  [92.22, 24.38],
  [91.8, 24.18],
  [91.65, 23.02],
  [91.22, 23.28],
  [91.32, 24.08],
  // Barak Valley & Meghalaya Southern Escarpment
  [92.35, 24.85],
  [92.05, 25.16],
  [91.05, 25.18],
  [89.92, 25.25],
  [89.82, 25.88],
  // Siliguri / West Bengal Border around Bangladesh
  [89.55, 26.25],
  [88.9, 26.38],
  [88.42, 26.15],
  [88.78, 25.28],
  [88.15, 24.65],
  [88.62, 23.95],
  [88.92, 22.65],
  [89.05, 21.68],
  // Bay of Bengal Coast: West Bengal Sundarbans & Odisha
  [88.1, 21.62],
  [87.45, 21.55],
  [86.95, 21.15],
  [86.88, 20.68],
  [86.52, 20.12],
  [85.82, 19.78],
  [84.9, 19.22],
  // Andhra Pradesh Coast (Visakhapatnam -> Kadiyam/Godavari Delta -> Nellore)
  [84.1, 18.42],
  [83.32, 17.7],
  [82.45, 17.12],
  [82.22, 16.52],
  [81.12, 16.18],
  [80.85, 15.75],
  [80.18, 15.15],
  [80.12, 14.12],
  [80.3, 13.15],
  // Tamil Nadu Coromandel Coast, Point Calimere & Kanyakumari
  [79.85, 11.75],
  [79.86, 10.3],
  [79.15, 9.95],
  [79.32, 9.28],
  [78.82, 9.18],
  [78.18, 8.75],
  [77.55, 8.08],
  // West Coast: Kerala Malabar -> Karnataka -> Goa -> Maharashtra Konkan
  [76.92, 8.48],
  [76.52, 9.05],
  [76.26, 9.96],
  [75.78, 11.25],
  [75.05, 12.35],
  [74.82, 13.02],
  [74.42, 14.38],
  [73.85, 15.45],
  [73.32, 16.85],
  [72.98, 18.15],
  [72.82, 19.12],
  [72.75, 20.1],
  [72.9, 20.92],
  // Gulf of Khambhat & Gujarat Kathiawar (Saurashtra) Peninsula
  [72.62, 21.72],
  [72.25, 22.15],
  [72.18, 21.55],
  [71.55, 20.95],
  [70.75, 20.72],
  [70.05, 21.15],
  [69.35, 21.82],
  [68.98, 22.28],
  [69.65, 22.52],
  [70.35, 22.82],
  // Gulf of Kutch & Kutch Peninsula
  [70.38, 23.05],
  [69.55, 22.82],
  [68.75, 23.18],
  [68.18, 23.65],
  [68.85, 24.18],
  [69.92, 24.22],
  [70.95, 24.38],
  // Rajasthan Thar Desert Border
  [71.08, 24.95],
  [70.25, 25.65],
  [70.12, 26.55],
  [69.52, 26.95],
  [70.45, 27.85],
  [71.65, 28.18],
  [72.72, 28.95],
  [73.45, 29.95],
  // Punjab & Jammu Western Border
  [73.92, 30.45],
  [74.55, 31.22],
  [74.65, 31.95],
  [75.15, 32.35],
  [74.45, 32.78],
  [73.92, 33.45],
  [73.78, 34.35],
  [74.1, 34.95],
  [73.45, 35.55],
  [73.35, 36.22],
  [74.12, 36.75],
];

const INDIA_SVG_PATH = buildSvgPath(INDIA_MAINLAND_COORDS, true);

// Subtle Internal Regional Zone Divider Lines [lng, lat]
const REGIONAL_BORDERS: [number, number][][] = [
  // Deccan / South Peninsula Line
  [[73.1, 18.0], [75.8, 18.3], [78.4, 19.2], [80.8, 18.8], [83.9, 18.4]],
  // Central / Vindhya Line
  [[72.6, 21.7], [75.8, 22.6], [79.5, 23.4], [83.6, 23.5], [86.8, 22.3]],
  // Northern / Gangetic Line
  [[70.5, 27.8], [75.2, 28.2], [77.8, 28.6], [80.6, 28.7]],
];

interface MapHub {
  id: string;
  label: string;
  stateName: string;
  lng: number;
  lat: number;
  labelAlign?: 'start' | 'end' | 'middle';
  dx?: number;
  dy?: number;
  href: string;
}

// Kadiyam Nursery Origin (16.92°N, 81.83°E — East Godavari, AP)
const [ORIGIN_X, ORIGIN_Y] = projectCoord(81.83, 16.92);
const ORIGIN_KADIYAM = { x: ORIGIN_X, y: ORIGIN_Y };

const MAP_HUBS: MapHub[] = [
  {
    id: 'delhi',
    label: 'Delhi NCR',
    stateName: 'Delhi NCR, Haryana & Punjab',
    lng: 77.21,
    lat: 28.61,
    labelAlign: 'end',
    dx: -9,
    dy: 4,
    href: '/wholesale-plants-india/delhi-ncr/',
  },
  {
    id: 'gujarat',
    label: 'Ahmedabad',
    stateName: 'Gujarat (Ahmedabad, Surat, Vadodara, Rajkot)',
    lng: 72.57,
    lat: 23.02,
    labelAlign: 'end',
    dx: -9,
    dy: 3,
    href: '/wholesale-plants-india/gujarat/ahmedabad/',
  },
  {
    id: 'maharashtra',
    label: 'Mumbai / Pune',
    stateName: 'Maharashtra (Mumbai, Pune, Nagpur, Nashik)',
    lng: 73.15,
    lat: 19.07,
    labelAlign: 'end',
    dx: -9,
    dy: 4,
    href: '/wholesale-plants-india/maharashtra/mumbai/',
  },
  {
    id: 'telangana',
    label: 'Hyderabad',
    stateName: 'Telangana & Andhra Pradesh',
    lng: 78.48,
    lat: 17.38,
    labelAlign: 'end',
    dx: -9,
    dy: 3,
    href: '/wholesale-plants-india/telangana/hyderabad/',
  },
  {
    id: 'odisha',
    label: 'Odisha / WB',
    stateName: 'Odisha & West Bengal (Bhubaneswar, Kolkata)',
    lng: 85.82,
    lat: 20.3,
    labelAlign: 'start',
    dx: 9,
    dy: 3,
    href: '/wholesale-plants-india/odisha/bhubaneswar/',
  },
  {
    id: 'vizag-srikakulam',
    label: 'Vizag / Srikakulam',
    stateName: 'Telangana & Andhra Pradesh',
    lng: 83.45,
    lat: 17.95,
    labelAlign: 'start',
    dx: 9,
    dy: 2,
    href: '/wholesale-plants-india/andhra-pradesh/visakhapatnam/',
  },
  {
    id: 'karnataka',
    label: 'Bengaluru',
    stateName: 'Karnataka (Bengaluru, Mysuru, Hubballi)',
    lng: 77.59,
    lat: 12.97,
    labelAlign: 'end',
    dx: -9,
    dy: 3,
    href: '/wholesale-plants-india/karnataka/bengaluru/',
  },
  {
    id: 'tamilnadu',
    label: 'Chennai',
    stateName: 'Tamil Nadu (Chennai, Coimbatore, Madurai)',
    lng: 80.27,
    lat: 13.08,
    labelAlign: 'start',
    dx: 9,
    dy: 4,
    href: '/wholesale-plants-india/tamil-nadu/chennai/',
  },
  {
    id: 'kerala',
    label: 'Kochi',
    stateName: 'Kerala (Kochi, Trivandrum, Kozhikode)',
    lng: 76.27,
    lat: 9.93,
    labelAlign: 'end',
    dx: -9,
    dy: 4,
    href: '/wholesale-plants-india/kerala/kochi/',
  },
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
          {/* Left: Authentic Survey-Accurate India Supply Corridor Map */}
          <div className="lg:col-span-5 bg-[#0E241C] rounded-2xl p-6 sm:p-8 text-[#FAF8F4] relative overflow-hidden border border-[#1E4435] shadow-lg">
            <div className="flex items-center justify-between mb-3">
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

            <div className="relative w-full max-w-[420px] mx-auto">
              <svg
                viewBox="0 0 460 515"
                className="w-full h-auto"
                role="img"
                aria-label="Geographic Map of India showing wholesale plant supply corridors originating from Kadiyam, Andhra Pradesh"
              >
                <defs>
                  <linearGradient id="indiaMapFill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1D4435" />
                    <stop offset="55%" stopColor="#17382B" />
                    <stop offset="100%" stopColor="#122E23" />
                  </linearGradient>
                  <filter id="mapDropShadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#04100B" floodOpacity="0.55" />
                  </filter>
                </defs>

                {/* Subtle Latitude / Longitude Cartographic Grid */}
                {[110, 210, 310, 410].map((gy) => (
                  <line
                    key={`lat-${gy}`}
                    x1="20"
                    y1={gy}
                    x2="440"
                    y2={gy}
                    stroke="rgba(255,255,255,0.04)"
                    strokeWidth="1"
                  />
                ))}
                {[110, 210, 310, 410].map((gx) => (
                  <line
                    key={`lng-${gx}`}
                    x1={gx}
                    y1="20"
                    x2={gx}
                    y2="495"
                    stroke="rgba(255,255,255,0.04)"
                    strokeWidth="1"
                  />
                ))}

                {/* Official Survey of India Geographic Silhouette */}
                <path
                  d={INDIA_SVG_PATH}
                  fill="url(#indiaMapFill)"
                  stroke="#DFC07A"
                  strokeOpacity="0.55"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                  filter="url(#mapDropShadow)"
                />

                {/* Subtle Regional Zone Contours */}
                {REGIONAL_BORDERS.map((line, idx) => (
                  <path
                    key={`reg-${idx}`}
                    d={buildSvgPath(line, false)}
                    fill="none"
                    stroke="rgba(223, 192, 122, 0.14)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                ))}

                {/* Andaman & Nicobar Islands (Bay of Bengal) */}
                <g opacity="0.65" stroke="#DFC07A" strokeWidth="1" fill="#1A3E30">
                  <ellipse cx="378" cy="408" rx="3.2" ry="11" />
                  <ellipse cx="379" cy="426" rx="2.5" ry="6" />
                  <circle cx="383" cy="448" r="2.2" />
                  <circle cx="386" cy="462" r="2.6" />
                </g>

                {/* Lakshadweep Islands (Arabian Sea) */}
                <g opacity="0.65" fill="#DFC07A">
                  <circle cx="102" cy="432" r="1.6" />
                  <circle cx="107" cy="442" r="1.8" />
                  <circle cx="104" cy="453" r="1.5" />
                </g>

                {/* Corridor Lines Radiating from Kadiyam, AP */}
                {MAP_HUBS.map((hub) => {
                  const [hx, hy] = projectCoord(hub.lng, hub.lat);
                  const isActive =
                    PAN_INDIA_STATES[selectedStateIndex]?.state === hub.stateName;
                  const midX = (ORIGIN_KADIYAM.x + hx) / 2;
                  const midY = (ORIGIN_KADIYAM.y + hy) / 2 - 12;
                  return (
                    <path
                      key={`route-${hub.id}`}
                      d={`M${ORIGIN_KADIYAM.x},${ORIGIN_KADIYAM.y} Q${midX},${midY} ${hx},${hy}`}
                      fill="none"
                      stroke={isActive ? '#DFC07A' : 'rgba(250,248,244,0.32)'}
                      strokeWidth={isActive ? '2.4' : '1.15'}
                      strokeDasharray={isActive ? 'none' : '4 3.5'}
                    />
                  );
                })}

                {/* City Destination Nodes */}
                {MAP_HUBS.map((hub) => {
                  const [hx, hy] = projectCoord(hub.lng, hub.lat);
                  const idx = matchIndexForHub(hub.stateName);
                  const isActive = selectedStateIndex === idx;
                  const align = hub.labelAlign || (hx < ORIGIN_KADIYAM.x ? 'end' : 'start');
                  const dx = hub.dx ?? (align === 'end' ? -8 : 8);
                  const dy = hub.dy ?? 4;

                  return (
                    <g
                      key={hub.id}
                      onClick={() => setSelectedStateIndex(idx)}
                      className="cursor-pointer group"
                    >
                      {isActive && (
                        <circle
                          cx={hx}
                          cy={hy}
                          r="11"
                          fill="rgba(223, 192, 122, 0.22)"
                        />
                      )}
                      <circle
                        cx={hx}
                        cy={hy}
                        r={isActive ? 6 : 4.2}
                        fill={isActive ? '#DFC07A' : '#5F9E34'}
                        stroke="#FAF8F4"
                        strokeWidth="1.5"
                      />
                      <text
                        x={hx + dx}
                        y={hy + dy}
                        textAnchor={align}
                        fontSize="10.5"
                        fontWeight={isActive ? '700' : '500'}
                        fill={isActive ? '#FAF8F4' : '#D5E0D9'}
                        style={{ textShadow: '0 1px 3px rgba(0,0,0,0.85)' }}
                      >
                        {hub.label}
                      </text>
                    </g>
                  );
                })}

                {/* Kadiyam Origin Marker (Godavari Delta, Andhra Pradesh) */}
                <circle
                  cx={ORIGIN_KADIYAM.x}
                  cy={ORIGIN_KADIYAM.y}
                  r="12"
                  fill="rgba(217, 93, 36, 0.24)"
                />
                <circle
                  cx={ORIGIN_KADIYAM.x}
                  cy={ORIGIN_KADIYAM.y}
                  r="6.5"
                  fill="#D95D24"
                  stroke="#FAF8F4"
                  strokeWidth="2"
                />
                <text
                  x={ORIGIN_KADIYAM.x + 10}
                  y={ORIGIN_KADIYAM.y + 4}
                  fontSize="11"
                  fontWeight="700"
                  fill="#DFC07A"
                  style={{ textShadow: '0 1px 3px rgba(0,0,0,0.9)' }}
                >
                  Kadiyam (Origin)
                </text>
              </svg>
            </div>

            <div className="mt-3 pt-4 border-t border-white/12 flex items-center justify-between text-xs text-stone-300">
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

            {/* Direct Flagship City Hub Internal Links (full 53 cities directory lives on /locations/ & Footer) */}
            <div className="pt-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#515E55] mb-2.5">
                Priority Regional Nursery &amp; Wholesale Delivery Hubs:
              </div>
              <div className="flex flex-wrap gap-2">
                {CITY_LOCATIONS.filter((c) =>
                  [
                    'visakhapatnam',
                    'srikakulam',
                    'vizianagaram',
                    'kakinada',
                    'rajahmundry',
                    'vijayawada',
                    'hyderabad',
                    'bengaluru',
                    'chennai',
                    'mumbai',
                    'pune',
                    'bhubaneswar',
                  ].includes(c.slug)
                ).map((cityItem) => (
                  <Link
                    key={cityItem.slug}
                    href={cityItem.path}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      cityItem.slug === 'visakhapatnam' || cityItem.slug === 'srikakulam'
                        ? 'bg-[#122B22] text-[#FAF8F4] border-[#122B22] hover:bg-[#1B3D2F]'
                        : 'bg-white text-[#122B22] border-[#E3DFD4] hover:border-[#122B22]'
                    }`}
                  >
                    {cityItem.city === 'Visakhapatnam' ? 'Visakhapatnam (Vizag)' : cityItem.city}
                  </Link>
                ))}
                <Link
                  href="/locations/"
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#F2EEE4] text-[#122B22] border border-[#DFC07A] hover:bg-[#E7E0CF] transition-colors inline-flex items-center gap-1"
                >
                  <span>All {CITY_LOCATIONS.length} Cities &amp; 18 States</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
