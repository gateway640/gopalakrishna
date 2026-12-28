import React from 'react';
import { ArrowRight, MessageCircle, Check } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';
import { NURSERY_IMAGES } from '../../data/nurseryImages';
import { Link } from '../../context/RouterContext';
import { PictureImg } from '../common/SafeImage';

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
  'Government & NHAI Projects',
  'Bulk Direct Buyers',
];

const WHOLESALE_HIGHLIGHTS = [
  {
    title: 'Avenue & Shade Trees',
    spec: '6–14 ft · Root-Balled & HDPE Bags',
    href: '/wholesale-avenue-trees/',
  },
  {
    title: 'Architectural Palms',
    spec: '4–20 ft · Burlap Cured Root-Balls',
    href: '/wholesale-palm-plants/',
  },
  {
    title: 'Commercial Fruit Grafts',
    spec: '2–6 ft · True Mother-Block Stock',
    href: '/wholesale-fruit-plants/',
  },
  {
    title: 'Flowering & Hedge Shrubs',
    spec: '6"–12" Polybags · 500–50,000+ Lots',
    href: '/wholesale-flowering-plants/',
  },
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
              Source directly from our Kadiyam fields with batch uniformity, vigorous root-ball protection, and dedicated 17ft to 32ft multi-tier highway truck transport nationwide. Every commercial shipment travels with GST invoices and active e-way bills.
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

            {/* Dual B2B Conversion Buttons + Clean Price/Rate Guide Link */}
            <div className="pt-4 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenQuoteModal('Wholesale B2B Enquiry')}
                className="btn-hero-primary"
              >
                <span>Request Wholesale Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link href="/wholesale-price-list/" className="btn-hero-secondary">
                <span>Wholesale Rate &amp; Size Guide</span>
              </Link>

              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#DFC07A] hover:underline px-1"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Right Nursery Loading Visual */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-[#0B1D16] aspect-[16/11] border border-white/10 shadow-2xl">
              <PictureImg
                src={NURSERY_IMAGES.wholesaleTruckLoading}
                alt="Nursery workers carefully loading mature wholesale plants onto multi-tier trucks in Kadiyam"
                width={1000}
                height={563}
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

        {/* Clean 4-Card Wholesale Grade Strip */}
        <div className="mt-14 pt-10 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHOLESALE_HIGHLIGHTS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group p-5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex flex-col justify-between"
            >
              <div>
                <h3 className="font-serif-editorial text-lg font-semibold text-[#FAF8F4] group-hover:text-[#DFC07A] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-300 mt-1">{item.spec}</p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#DFC07A]">
                <span>Explore Wholesale Stock</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
