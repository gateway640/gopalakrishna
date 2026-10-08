import React from 'react';
import { SafeImage } from '../common/SafeImage';
import { MessageCircle, ShoppingBag, Truck, PackageCheck, Layers, FileCheck } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';

interface WholesaleSectionProps {
  onOpenQuoteModal: () => void;
}

export const WholesaleSection: React.FC<WholesaleSectionProps> = ({ onOpenQuoteModal }) => {
  const buyerSegments = [
    'Landscape Architects & Planners',
    'Resorts & Eco-Tourism Properties',
    'Township & Villa Developers',
    'Farmhouse & Estate Owners',
    'Municipal & Highway Greenways',
    'Commercial IT & Business Campuses',
    'Retail Plant Nurseries & Garden Centers',
    'Government Forestry Departments',
  ];

  return (
    <section id="wholesale" className="py-20 lg:py-28 bg-[#163828] text-white relative overflow-hidden">
      {/* Subtle Texture Overlay */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#C49746_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: B2B Narrative & Sectors */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C49746] mb-3">
              <Truck className="w-4 h-4" />
              <span>B2B & INSTITUTIONAL PROCUREMENT</span>
            </div>

            {/* Heading */}
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF8F5] leading-[1.15] text-balance">
              From Kadiyam to Projects Across India.
            </h2>

            {/* Supporting Copy */}
            <p className="mt-6 text-sm sm:text-base text-stone-200 font-light leading-relaxed">
              We specialize in fulfilling high-volume plant orders for large infrastructure, hospitality, and residential projects. By procuring directly from Sri Gopala Krishna Nursery in Kadiyam, developers and landscape contractors eliminate supply intermediaries while guaranteeing batch consistency, root health, and on-schedule site delivery.
            </p>

            {/* Buyer Categories Matrix */}
            <div className="mt-8">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-300 mb-3">
                Supplying Trusted Partners Across:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {buyerSegments.map((segment, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 py-2 px-3 rounded-lg bg-[#0E241A]/60 border border-emerald-900/50 text-xs text-stone-200"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C49746]" />
                    <span className="font-medium">{segment}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Logistics Guarantees */}
            <div className="mt-8 pt-6 border-t border-emerald-800/50 grid grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center">
                <PackageCheck className="w-5 h-5 text-[#C49746] mb-1" />
                <span className="text-xs font-semibold text-white">Root-Ball Packing</span>
                <span className="text-[10px] text-stone-300">Moisture sealed</span>
              </div>
              <div className="flex flex-col items-center">
                <Layers className="w-5 h-5 text-[#C49746] mb-1" />
                <span className="text-xs font-semibold text-white">Tiered Stacking</span>
                <span className="text-[10px] text-stone-300">Zero branch friction</span>
              </div>
              <div className="flex flex-col items-center">
                <FileCheck className="w-5 h-5 text-[#C49746] mb-1" />
                <span className="text-xs font-semibold text-white">Transit Permits</span>
                <span className="text-[10px] text-stone-300">Pan-India clearance</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenQuoteModal}
                className="px-7 py-3.5 text-xs font-semibold text-emerald-950 bg-[#FAF8F5] hover:bg-white rounded-lg transition-all shadow-lg flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Request Wholesale Quote</span>
              </button>

              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 text-xs font-semibold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-all flex items-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Talk on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: High-End Wholesale Visual */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-emerald-800/40 relative">
              <SafeImage
                src="https://images.unsplash.com/photo-1598880940371-c756e015faf1?auto=format&fit=crop&w=1200&q=80"
                alt="Wholesale nursery supply and dispatch from Kadiyam Andhra Pradesh"
                aspectRatio="aspect-[4/5]"
                categoryTag="Wholesale Logistics Bay"
              />

              {/* Floating Logistics Stat Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 bg-[#0E241A]/95 backdrop-blur-md rounded-xl border border-emerald-900/80 text-left">
                <div className="text-[11px] font-mono text-[#C49746] uppercase tracking-wider mb-1">
                  Dedicated Transport Fleet
                </div>
                <div className="text-sm font-semibold text-white">
                  Direct Full-Truckload (FTL) & Part-Load (PTL) Dispatches Daily
                </div>
                <div className="text-[11px] text-stone-300 mt-1">
                  Serving major corridors: NH-16 (Chennai-Kolkata), Hyderabad, Bengaluru, Pune, Mumbai & Delhi NCR.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
