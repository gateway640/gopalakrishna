import React from 'react';
import { SafeImage } from '../common/SafeImage';
import { ArrowUpRight, MapPin, Award, Sprout } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';

interface LegacyStoryProps {
  onOpenQuoteModal: () => void;
}

export const LegacyStory: React.FC<LegacyStoryProps> = ({ onOpenQuoteModal }) => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#1A2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Vertical Editorial Nursery Photography */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-stone-200">
              <SafeImage
                src="https://images.unsplash.com/photo-1598880940371-c756e015faf1?auto=format&fit=crop&w=1000&q=80"
                alt="Sri Gopala Krishna Nursery master horticulturist caring for plants in Kadiyam"
                aspectRatio="aspect-[3/4]"
                categoryTag="Kadiyam Master Nursery"
              />
              
              {/* Subtle Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 bg-[#163828]/95 backdrop-blur-md rounded-xl text-white border border-emerald-800/40">
                <div className="flex items-center gap-2 text-[#C49746] text-xs font-semibold uppercase tracking-wider mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Kadiyam, Godavari Delta</span>
                </div>
                <p className="text-xs text-stone-200 leading-relaxed font-light">
                  Nurtured in the nutrient-dense alluvial soils of the Godavari river basin for unmatched root strength and longevity.
                </p>
              </div>
            </div>

            {/* Decorative Offset Backdrop Frame */}
            <div className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full rounded-2xl border-2 border-[#C49746]/30 -z-10" />
          </div>

          {/* Right Column: Editorial Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1d5337] mb-3">
              <span className="w-6 h-0.5 bg-[#C49746]" />
              <span>THE KADIYAM LEGACY</span>
            </div>

            {/* Heading */}
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163828] leading-[1.2] text-balance">
              Plants Grown With Experience. Supplied With Confidence.
            </h2>

            {/* Body Copy */}
            <div className="mt-6 space-y-4 text-stone-700 text-sm sm:text-base leading-relaxed">
              <p>
                Headquartered in Kadiyam, Andhra Pradesh — India’s historic nursery heartland — <strong className="text-[#163828] font-semibold">Sri Gopala Krishna Nursery</strong> has cultivated botanical excellence for over a quarter-century. We supply premium-grade horticulture stock for residential villas, commercial campuses, agricultural farmhouses, luxury resorts, and government greenway projects across the country.
              </p>
              <p>
                What distinguishes Kadiyam plants is the extraordinary natural microclimate of the Godavari Delta. The high water table combined with mineral-rich alluvial soil encourages dense, fibrous root systems that establish rapidly and thrive in diverse Indian terrains — from humid coastal zones to arid urban centers.
              </p>
              <p>
                From seedling propagation to 20-foot crane-ready avenue palms, every specimen is grown under strict horticultural standards, ensuring genetic purity, balanced canopy growth, and disease resistance.
              </p>
            </div>

            {/* Feature Highlights Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-stone-200">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-50 text-[#1d5337] shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-stone-900">Direct From Source</h4>
                  <p className="text-xs text-stone-600 mt-0.5">Zero middlemen markup. Authentic Kadiyam farm-gate pricing.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-50 text-[#1d5337] shrink-0">
                  <Sprout className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-stone-900">Root-Ball Integrity</h4>
                  <p className="text-xs text-stone-600 mt-0.5">High-retention packaging for zero transit transplant shock.</p>
                </div>
              </div>
            </div>

            {/* Action Row */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#plants"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold text-white bg-[#163828] hover:bg-[#1d5337] rounded-lg transition-all shadow-sm"
              >
                <span>Explore Plant Catalog</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#wholesale"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold text-[#163828] bg-stone-200/70 hover:bg-stone-200 rounded-lg transition-all"
              >
                <span>Wholesale Supply Info</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
