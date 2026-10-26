import React from 'react';
import { ArrowRight, CheckCircle2, MapPin, FileSpreadsheet, Truck } from 'lucide-react';
import { Link } from '../../context/RouterContext';

interface NurseryIntroSectionProps {
  onOpenQuoteModal: () => void;
}

export const NurseryIntroSection: React.FC<NurseryIntroSectionProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="py-20 lg:py-28 bg-[#F4F1E7] border-b border-[#E5E9E2]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Authentic Nursery Photography (Landscape Format) */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-[#DCD5C5] shadow-xl bg-stone-200 group">
              <img
                src="https://images.unsplash.com/photo-1598880940371-c756e015faf1?auto=format&fit=crop&w=1200&q=85"
                alt="Rows of container plants and growing pathways at Kadiyam wholesale nursery"
                className="w-full h-[440px] sm:h-[520px] object-cover object-center transition-transform duration-700 group-hover:scale-102"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102F25]/85 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white p-4 rounded-xl bg-[#102F25]/85 backdrop-blur-md border border-[rgba(235,245,221,0.20)] shadow-lg text-xs">
                <div className="flex items-center gap-2 font-semibold text-[#D5E6A2] mb-1">
                  <MapPin className="w-4 h-4 text-[#D5E6A2]" />
                  <span>Veeravaram Road, Kadiyam, Andhra Pradesh</span>
                </div>
                <p className="text-[#E5E9E2] text-xs leading-relaxed font-light">
                  Continuous propagation, root-ball conditioning, and multi-tier truck staging for institutional projects across India.
                </p>
              </div>
            </div>
          </div>

          {/* Structured Editorial Text & Explanations */}
          <div className="lg:col-span-6 text-left">
            
            {/* Editorial Eyebrow */}
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#617D45] mb-3">
              KADIYAM NURSERY PROVENANCE
            </div>

            {/* Requested Editorial H2 */}
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102F25] leading-[1.15] tracking-tight">
              Rooted in Kadiyam. Ready for Wholesale Enquiries.
            </h2>

            {/* Location, plant offering & bulk procurement narrative */}
            <div className="mt-6 space-y-4 text-sm sm:text-base text-[#536259] leading-relaxed font-normal">
              <p>
                Based in Kadiyam, in the fertile Godavari delta of Andhra Pradesh, Kadiyam Plants Nursery operates as a dedicated wholesale grower and bulk procurement desk for volume buyers nationwide. The unique alluvial silt of the delta yields heavy, fibrous root masses that establish quickly after interstate road transit.
              </p>
              <p>
                Our acreage cultivates certified grafted fruit saplings, straight-trunked avenue and civic shade trees, mature landscape palms, vibrant flowering hedges, privacy bamboos, and shade-acclimatized indoor foliage.
              </p>
            </div>

            {/* Operational Overview Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-2xl bg-[#FCFBF6] border border-[#E5E9E2] shadow-xs">
                <div className="flex items-center gap-2 font-semibold text-xs text-[#102F25] uppercase tracking-wider mb-2">
                  <CheckCircle2 className="w-4 h-4 text-[#617D45]" />
                  <span>Who Enquires</span>
                </div>
                <p className="text-xs text-[#536259] leading-relaxed">
                  Commercial landscape contractors, civil builders, township developers, hospitality resorts, fruit orchard owners, and plant retail nurseries ordering consolidated truckloads.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FCFBF6] border border-[#E5E9E2] shadow-xs">
                <div className="flex items-center gap-2 font-semibold text-xs text-[#102F25] uppercase tracking-wider mb-2">
                  <FileSpreadsheet className="w-4 h-4 text-[#617D45]" />
                  <span>What Helps Us Quote</span>
                </div>
                <p className="text-xs text-[#536259] leading-relaxed">
                  Provide your Bill of Quantities (BOQ), required species, bag diameter or tree height caliper, unit quantities, and delivery city for expedited farm-gate pricing.
                </p>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t border-[#DCD5C5] flex flex-wrap items-center gap-4">
              <Link
                href="/plant-catalogue/"
                className="btn-primary"
              >
                <span>Browse Plant Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="btn-secondary"
              >
                <span>Request Bulk Quotation</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
