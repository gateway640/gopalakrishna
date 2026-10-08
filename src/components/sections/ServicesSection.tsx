import React from 'react';
import { SERVICES } from '../../data/nurseryData';
import { SafeImage } from '../common/SafeImage';
import { CheckCircle, ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onOpenQuoteModal: (serviceName?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenQuoteModal }) => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#1A2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1d5337] mb-3">
            <span className="w-6 h-0.5 bg-[#C49746]" />
            <span>HORTICULTURAL SERVICES</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163828] text-balance">
            Comprehensive Plant & Greenery Solutions
          </h2>
          <p className="mt-4 text-sm sm:text-base text-stone-600 font-light leading-relaxed text-balance">
            From landscape architectural supply to vertical green bio-walls, our nursery provides end-to-end expertise for green environments.
          </p>
        </div>

        {/* Services Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Banner */}
              <div className="relative">
                <SafeImage
                  src={service.image}
                  alt={`${service.title} by Sri Gopala Krishna Nursery`}
                  aspectRatio="aspect-[16/9]"
                  categoryTag={service.title}
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#163828]/90 text-white font-mono text-xs font-semibold">
                  0{idx + 1}. SERVICE
                </div>
              </div>

              {/* Service Details */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-editorial text-2xl font-bold text-[#163828]">
                    {service.title}
                  </h3>
                  <p className="text-xs font-medium text-[#1d5337] mt-1">
                    {service.subtitle}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="mt-5 space-y-2 pt-4 border-t border-stone-100">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-stone-700">
                        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Service CTA */}
                <div className="mt-8 pt-4">
                  <button
                    onClick={() => onOpenQuoteModal(service.title)}
                    className="w-full py-3 px-4 text-xs font-semibold text-white bg-[#163828] hover:bg-[#1d5337] rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <span>{service.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C49746]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
