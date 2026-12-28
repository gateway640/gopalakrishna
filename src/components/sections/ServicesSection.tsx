import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../../data/nurseryData';
import { Link } from '../../context/RouterContext';
import { PictureImg } from '../common/SafeImage';

interface ServicesSectionProps {
  onOpenQuoteModal: (serviceName?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenQuoteModal }) => {
  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-[#FAF8F4] text-[#1C241E] border-b border-[#E3DFD4]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8A2C] mb-3">
            Nursery Capabilities
          </p>
          <h2
            className="font-serif-editorial font-semibold text-[#122B22] leading-[1.15]"
            style={{ fontSize: 'clamp(1.95rem, 3.6vw, 3rem)' }}
          >
            Complete Plant Supply &amp; Landscaping Support
          </h2>
          <p className="mt-3 text-base text-[#515E55] leading-relaxed">
            Whether sourcing bulk saplings for residential developments or curating specimen greenery for luxury hospitality estates, our team guides your project from nursery selection through site planting.
          </p>
        </div>

        {/* 4 Distinct Editorial Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#E3DFD4] flex flex-col justify-between transition-shadow duration-300 hover:shadow-lg"
            >
              <div>
                <div className="overflow-hidden aspect-[16/10] bg-[#F2EEE4]">
                  <PictureImg
                    src={service.image}
                    alt={`${service.title} — ${service.subtitle} at Gopala Krishna Nursery`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#4F8A2C]">
                    {service.subtitle}
                  </p>
                  <h3 className="font-serif-editorial text-2xl sm:text-[26px] font-semibold text-[#122B22] mt-1.5">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#515E55] leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-[#E3DFD4] space-y-2 text-xs sm:text-sm text-[#1C241E]">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#4F8A2C] mt-2 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-7 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal(service.title)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#122B22] hover:text-[#D95D24] transition-colors cursor-pointer"
                >
                  <span>{service.ctaText}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <Link
                  href={service.path}
                  className="text-xs font-semibold text-[#4F8A2C] hover:underline"
                >
                  Service Specs →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
