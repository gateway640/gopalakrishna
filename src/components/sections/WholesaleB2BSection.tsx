import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Truck, FileText, ClipboardList, Layers, Scale } from 'lucide-react';
import { Link } from '../../context/RouterContext';

interface WholesaleB2BSectionProps {
  onOpenQuoteModal: () => void;
}

export const WholesaleB2BSection: React.FC<WholesaleB2BSectionProps> = ({ onOpenQuoteModal }) => {
  const buyerSteps = [
    {
      step: '01',
      title: 'Plant Variety & Specifications',
      desc: 'Submit your species list, preferred bag size, trunk caliper, or height requirements to match project BOQ.',
      icon: Layers,
    },
    {
      step: '02',
      title: 'Estimated Quantities',
      desc: 'Whether 200 avenue trees or 10,000 flowering hedge shrubs, volume orders receive verified farm-gate batch rates.',
      icon: Scale,
    },
    {
      step: '03',
      title: 'Availability & Batch Confirmation',
      desc: 'Our nursery agronomy team inspects growing beds in Kadiyam to confirm health, branching, and readiness for transit.',
      icon: ClipboardList,
    },
    {
      step: '04',
      title: 'Transportation Planning',
      desc: 'Consolidated loading into 20ft, 24ft, or 32ft ventilated container trucks with transit passes and e-way bills.',
      icon: Truck,
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#102F25] text-[#F4F1E7] relative overflow-hidden">
      {/* Subtle Botanical Ambient Lighting */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1C4938]/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#0A1F18]/60 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5E6A2] mb-3">
            COMMERCIAL B2B SUPPLY PROTOCOL
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Wholesale Plants for Projects Across India
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#E5E9E2]/85 leading-relaxed font-light">
            We supply landscape contractors, township developers, hospitality resorts, and farm owners with transparent farm-gate pricing, verified species authenticity, and coordinated interstate road freight directly from Kadiyam.
          </p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {buyerSteps.map((step) => {
            const IconComp = step.icon;
            return (
              <div
                key={step.step}
                className="p-7 rounded-2xl bg-[#0D271D]/90 border border-[rgba(235,245,221,0.18)] shadow-lg flex flex-col justify-between hover:border-[#D5E6A2]/40 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-bold text-[#D5E6A2] bg-[#D5E6A2]/10 px-2.5 py-1 rounded-full border border-[#D5E6A2]/20">
                      STEP {step.step}
                    </span>
                    <IconComp className="w-5 h-5 text-[#AAB8A9] group-hover:text-[#D5E6A2] transition-colors" />
                  </div>
                  <h3 className="font-serif-editorial text-xl font-bold text-white mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#E5E9E2]/80 leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-[11px] text-[#AAB8A9]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D5E6A2]" />
                  <span>Quality Assured</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Callout & Action Bar */}
        <div className="mt-14 p-8 rounded-3xl bg-[#0A1F18] border border-[rgba(235,245,221,0.22)] shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-white">
              Ready to submit your Bill of Quantities (BOQ)?
            </h3>
            <p className="text-xs sm:text-sm text-[#AAB8A9] mt-1 font-light">
              Send your species schedule and destination to receive a detailed farm-gate quotation within 2–4 hours.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="btn-primary"
            >
              <span>Request Bulk Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              href="/wholesale-plant-nursery-india/"
              className="btn-glass-hero"
            >
              <span>Learn About Sourcing</span>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};
