import React from 'react';
import { ArrowUpRight, ArrowRight, ShieldCheck, MapPin, Truck, Leaf, CheckCircle2 } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';
import { Link } from '../../context/RouterContext';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="relative bg-[#FAF8F5] pt-28 sm:pt-36 lg:pt-40 pb-16 lg:pb-24 border-b border-[#E5E9E2] overflow-hidden">
      {/* Subtle organic ambient gradient backdrop */}
      <div 
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-b from-[#E2ECE5]/60 to-transparent rounded-full blur-3xl -z-10 pointer-events-none transform translate-x-1/3 -translate-y-1/4" 
        aria-hidden="true"
      />
      <div 
        className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-gradient-to-t from-[#F4EFE6]/70 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" 
        aria-hidden="true"
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Art-Directed Editorial Copy & CTAs (col-span-6) */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            {/* Eyebrow Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2ECE5] text-[#0F2D24] text-[11px] sm:text-xs font-semibold uppercase tracking-widest mb-6 w-fit border border-[#C9DCCE]">
              <Leaf className="w-3.5 h-3.5 text-[#2A5C45]" />
              <span>INDIA-WIDE WHOLESALE PLANT SUPPLY</span>
            </div>

            {/* H1 Heading with Deliberate Typographic Rhythm */}
            <h1 className="font-serif-editorial text-[34px] sm:text-[46px] lg:text-[54px] font-bold text-[#0F2D24] leading-[1.12] tracking-tight">
              Wholesale Plants in India.
              <span className="block font-normal italic text-[#2A5C45] mt-1">
                Grown in Kadiyam.
              </span>
              <span className="block">
                Supplied for Bigger Ideas.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="mt-6 text-base sm:text-lg text-[#536259] font-normal leading-relaxed max-w-xl">
              Source plants for landscaping projects, nurseries, resorts, farms and commercial developments. Tell us your requirements and connect with our team for bulk supply enquiries.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="btn-primary"
              >
                <span>Request a Bulk Quote</span>
                <ArrowUpRight className="w-4 h-4 text-[#B86B45]" />
              </button>

              <Link
                href="/plant-categories/"
                className="btn-secondary"
              >
                <span>Explore Plant Collection</span>
                <ArrowRight className="w-4 h-4 text-[#0F2D24]" />
              </Link>
            </div>

            {/* Restrained Trust Statement */}
            <div className="mt-10 pt-6 border-t border-[#E5E9E2] grid grid-cols-3 gap-4 text-xs text-[#14201A]">
              <div className="flex flex-col">
                <span className="font-serif-editorial text-lg sm:text-xl font-bold text-[#0F2D24]">
                  25+ Years
                </span>
                <span className="text-[11px] text-[#536259] mt-0.5">
                  Cultivation Experience
                </span>
              </div>

              <div className="flex flex-col border-l border-[#E5E9E2] pl-4">
                <span className="font-serif-editorial text-lg sm:text-xl font-bold text-[#0F2D24]">
                  500+
                </span>
                <span className="text-[11px] text-[#536259] mt-0.5">
                  Grown Plant Varieties
                </span>
              </div>

              <div className="flex flex-col border-l border-[#E5E9E2] pl-4">
                <span className="font-serif-editorial text-lg sm:text-xl font-bold text-[#0F2D24]">
                  Pan-India
                </span>
                <span className="text-[11px] text-[#536259] mt-0.5">
                  Direct Road Freight
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Photography (col-span-6) */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#E5E9E2] aspect-[4/3] sm:aspect-[16/11] group bg-[#E2ECE5]">
              <img
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1400&q=85"
                alt="Sri Gopala Krishna Nursery expansive plant rows and mature palms in Kadiyam, Andhra Pradesh"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                loading="eager"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />

              {/* Verified Nursery Badge (Bottom Overlay) */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center justify-between pointer-events-none">
                <div className="bg-[#FAF8F5]/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/80 shadow-md">
                  <div className="text-[10px] uppercase tracking-wider font-semibold text-[#B86B45]">
                    Godavari Delta Provenance
                  </div>
                  <div className="text-xs font-bold text-[#0F2D24]">
                    Sri Gopala Krishna Nursery · Kadiyam
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 bg-[#0F2D24]/85 backdrop-blur-md text-white px-3 py-1.5 rounded-xl border border-white/20 text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4ADE80]" />
                  <span>Inspected Root Balls</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
