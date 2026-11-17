import React from 'react';
import { ArrowRight, MessageCircle, Check } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';
import { NURSERY_IMAGES } from '../../data/nurseryImages';

interface WholesaleSectionProps {
  onOpenQuoteModal: (topic?: string) => void;
}

const BUYER_TYPES = [
  'Landscapers & Architects',
  'Resorts & Luxury Hotels',
  'Builders & Townships',
  'Farmhouses & Orchards',
  'Parks & Botanical Gardens',
  'Universities & Institutions',
  'Commercial Tech Campuses',
  'Retail Plant Nurseries',
  'Government Civic Projects',
  'Bulk Direct Buyers',
];

export const WholesaleSection: React.FC<WholesaleSectionProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="py-20 lg:py-28 bg-[#122B22] text-[#FAF8F4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC07A]">
              Wholesale &amp; Bulk Project Supply
            </p>

            <h2
              className="font-serif-editorial font-semibold text-[#FAF8F4] leading-[1.15]"
              style={{ fontSize: 'clamp(1.95rem, 3.6vw, 3rem)' }}
            >
              From Kadiyam to Projects Across India.
            </h2>

            <p className="text-base sm:text-[17px] text-stone-300 leading-relaxed">
              Source directly from our Kadiyam fields with batch uniformity, vigorous root-ball protection, and dedicated 20ft to 32ft multi-tier highway truck transport nationwide. Every shipment travels with GST invoices and active e-way bills.
            </p>

            {/* Clean Typographic Grid of Who We Supply */}
            <div className="pt-2">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#DFC07A] mb-3.5">
                Who We Supply Across India
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#FAF8F4]/90">
                {BUYER_TYPES.map((buyer) => (
                  <div key={buyer} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#DFC07A] shrink-0" />
                    <span>{buyer}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dual B2B Conversion Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenQuoteModal('Wholesale B2B Enquiry')}
                className="btn-hero-primary"
              >
                <span>Request Wholesale Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero-secondary"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Talk on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Nursery Loading Visual */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-[#0B1D16] aspect-[16/11] border border-white/10 shadow-2xl">
              <img
                src={NURSERY_IMAGES.wholesaleTruckLoading}
                alt="Nursery workers carefully loading mature wholesale plants onto multi-tier trucks in Kadiyam"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-400">
              <span>Dedicated FTL &amp; PTL Highway Freight · Moisture Polymer Root Protection</span>
              <span className="text-[#DFC07A] font-medium">Direct Farm-Gate Pricing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
