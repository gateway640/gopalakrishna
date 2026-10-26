import React from 'react';
import { MessageCircle, ShoppingBag, PhoneCall } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';

interface FinalCtaProps {
  onOpenQuoteModal: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="relative py-24 lg:py-32 bg-[#06140F] text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=2000&q=85"
          alt="Lush green botanical canopy at Kadiyam Sri Gopala Krishna Nursery"
          className="w-full h-full object-cover object-center opacity-25"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06140F]/98 via-[#0A2218]/90 to-[#06140F]/98" />
        <div className="absolute inset-0 bg-[radial-gradient(#C49746_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.05]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <span className="text-xs uppercase tracking-widest text-[#DFC07A] font-semibold mb-3">
          Direct Commercial Supply & Logistics
        </span>

        <h2 className="font-serif-editorial text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#FAF8F5] leading-tight text-balance">
          Your Next Project Starts With the Right Plants.
        </h2>

        <p className="mt-5 text-base sm:text-lg text-stone-300 font-light leading-relaxed max-w-2xl text-balance">
          Discuss species availability, container specifications, root health certificates, and pan-India container dispatch with our Kadiyam nursery desk.
        </p>

        {/* Action Buttons */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenQuoteModal}
            className="btn-primary w-full sm:w-auto min-h-[50px] px-8 text-sm shadow-xl"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Request Bulk Quote</span>
          </button>

          <a
            href={NURSERY_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-[#1B5E20]/60 hover:bg-[#2E7D32] text-[#D5E6A2] hover:text-white border border-[#4CAF50]/30 transition-all text-sm font-semibold shadow-lg min-h-[50px]"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Contact on WhatsApp</span>
          </a>

          <a
            href={`tel:${NURSERY_CONTACT.primaryPhone}`}
            className="btn-glass-hero w-full sm:w-auto min-h-[50px] px-6 text-sm"
          >
            <PhoneCall className="w-4 h-4 text-[#D5E6A2]" />
            <span>Call +91 9866594908</span>
          </a>
        </div>
      </div>
    </section>
  );
};
