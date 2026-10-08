import React from 'react';
import { MessageCircle, ShoppingBag, PhoneCall } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';

interface FinalCtaProps {
  onOpenQuoteModal: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="relative py-24 lg:py-32 bg-[#163828] text-white overflow-hidden">
      {/* Background Image with Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=2000&q=85"
          alt="Lush green botanical canopy at Kadiyam Sri Gopala Krishna Nursery"
          className="w-full h-full object-cover object-center transform scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E241A]/95 via-[#163828]/90 to-[#0E241A]/95" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <h2 className="font-serif-editorial text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#FAF8F5] leading-tight text-balance">
          Looking for the Right Plants for Your Next Project?
        </h2>

        <p className="mt-6 text-sm sm:text-base md:text-lg text-stone-200 font-light leading-relaxed max-w-2xl text-balance">
          Talk to our team for plant selection, wholesale requirements, landscaping supply and transportation across India.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenQuoteModal}
            className="w-full sm:w-auto px-8 py-4 text-xs sm:text-sm font-semibold text-white bg-[#C49746] hover:bg-[#b08436] rounded-xl transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 border border-[#d4a858]/40"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Get a Wholesale Quote</span>
          </button>

          <a
            href={NURSERY_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 text-xs sm:text-sm font-semibold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>WhatsApp Us</span>
          </a>

          <a
            href={`tel:${NURSERY_CONTACT.primaryPhone}`}
            className="w-full sm:w-auto px-6 py-4 text-xs sm:text-sm font-semibold text-stone-200 bg-white/10 hover:bg-white/20 rounded-xl transition-all flex items-center justify-center gap-2 border border-white/20"
          >
            <PhoneCall className="w-4 h-4 text-[#C49746]" />
            <span>Call +91 9866594908</span>
          </a>
        </div>
      </div>
    </section>
  );
};
