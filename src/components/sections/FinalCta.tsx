import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';
import { NURSERY_IMAGES } from '../../data/nurseryImages';
import { PictureImg } from '../common/SafeImage';

interface FinalCtaProps {
  onOpenQuoteModal: (topic?: string) => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onOpenQuoteModal }) => {
  return (
    <section
      aria-label="Direct Nursery Inquiry"
      className="relative py-24 sm:py-32 overflow-hidden bg-[#0B1D16]"
    >
      <PictureImg
        src={NURSERY_IMAGES.resortLandscape}
        alt="Completed tropical resort landscape featuring palms and flowering borders"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#0B1D16]/76" aria-hidden="true" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC07A] mb-4">
          Direct Grower Desk · Kadiyam
        </p>
        <h2
          className="font-serif-editorial font-semibold text-[#FAF8F4] leading-[1.12]"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
        >
          Looking for the Right Plants for Your Next Project?
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#FAF8F4]/85 max-w-2xl mx-auto leading-relaxed">
          Share your plant list, approximate quantities, or destination city. Our Kadiyam nurserymen respond quickly with honest availability photos and direct farm-gate estimates.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onOpenQuoteModal('Homepage Final CTA')}
            className="btn-hero-primary"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href={NURSERY_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hero-secondary"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </section>
  );
};
