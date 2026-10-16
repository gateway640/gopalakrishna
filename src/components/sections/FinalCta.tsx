import React from 'react';
import { MessageCircle, ShoppingBag, PhoneCall } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';

interface FinalCtaProps {
  onOpenQuoteModal: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="relative py-20 lg:py-28 bg-[#173F32] text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=2000&q=85"
          alt="Lush green botanical canopy at Kadiyam Sri Gopala Krishna Nursery"
          className="w-full h-full object-cover object-center opacity-30"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2920]/95 via-[#173F32]/90 to-[#0F2920]/95" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <h2 className="font-serif-editorial text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#F7F5EE] leading-tight text-balance">
          Your Next Project Starts With the Right Plants.
        </h2>

        <p className="mt-5 text-base sm:text-lg text-stone-200 font-light leading-relaxed max-w-2xl text-balance">
          Discuss your plant requirements, container specifications, and delivery timelines with our Kadiyam nursery desk.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenQuoteModal}
            className="btn-primary w-full sm:w-auto bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white min-h-[50px] px-8 text-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Request Bulk Quote</span>
          </button>

          <a
            href={NURSERY_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-full sm:w-auto min-h-[50px] px-8 text-sm"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Contact on WhatsApp</span>
          </a>

          <a
            href={`tel:${NURSERY_CONTACT.primaryPhone}`}
            className="btn-secondary w-full sm:w-auto border-white/40 text-white hover:bg-white/10 min-h-[50px] px-6 text-sm"
          >
            <PhoneCall className="w-4 h-4 text-[#B86B45]" />
            <span>Call +91 9866594908</span>
          </a>
        </div>
      </div>
    </section>
  );
};
