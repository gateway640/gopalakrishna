import React from 'react';
import { ArrowDown, MessageCircle, ShoppingBag, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center bg-[#163828] text-white overflow-hidden">
      {/* Cinematic Nursery Background Image with Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=2000&q=85"
          alt="Sri Gopala Krishna Nursery Kadiyam acres of healthy tropical plants"
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
          loading="eager"
        />
        {/* Measured Contrast Botanical Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E241A]/95 via-[#163828]/85 to-[#0E241A]/90 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#163828] via-transparent to-black/40" />
      </div>

      {/* Decorative Botanical Pattern Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#C49746_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
        {/* Heritage Trust Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-[#C49746]/40 text-xs text-stone-200 mb-6 shadow-inner backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#C49746]" />
          <span className="tracking-wide">Sri Gopala Krishna Nursery · Kadiyam, East Godavari</span>
        </div>

        {/* Master Display Headline */}
        <h1 className="font-serif-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#FAF8F5] leading-[1.1] max-w-4xl text-balance">
          Where Great Landscapes Begin.
        </h1>

        {/* Supporting Copy */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-stone-200 max-w-2xl font-light leading-relaxed text-balance">
          Premium nursery plants grown in Kadiyam, Andhra Pradesh — supplied to homes, landscapers, farms, resorts and commercial projects across India.
        </p>

        {/* Action CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <a
            href="#plants"
            className="w-full sm:w-auto px-8 py-4 text-sm font-semibold text-emerald-950 bg-[#FAF8F5] hover:bg-white rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-center"
          >
            Explore Our Plants
          </a>

          <button
            onClick={onOpenQuoteModal}
            className="w-full sm:w-auto px-8 py-4 text-sm font-semibold text-white bg-[#C49746] hover:bg-[#b08436] rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2 border border-[#d4a858]/40"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Get a Wholesale Quote</span>
          </button>
        </div>

        {/* Clean Trust Statement */}
        <div className="mt-12 pt-8 border-t border-emerald-800/40 w-full max-w-2xl flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-stone-300">
          <span className="flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-4 h-4 text-[#C49746]" />
            25+ Years Experience
          </span>
          <span className="text-emerald-500/60">·</span>
          <span className="font-medium">500+ Plant Varieties</span>
          <span className="text-emerald-500/60">·</span>
          <span className="flex items-center gap-1.5 font-medium">
            <Truck className="w-4 h-4 text-[#C49746]" />
            Pan-India Direct Supply
          </span>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-stone-300 hover:text-white transition-colors animate-bounce p-2"
      >
        <ArrowDown className="w-5 h-5 text-[#C49746]" />
      </a>
    </section>
  );
};
