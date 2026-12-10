import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SafeImage } from '../components/common/SafeImage';
import { Link } from '../context/RouterContext';
import { BUYER_INDUSTRIES, NURSERY_CONTACT, SERVICES } from '../data/nurseryData';
import { toCanonicalUrl } from '../seo/seoConfig';
import { ArrowRight, CheckCircle2, MessageCircle, ShoppingBag } from 'lucide-react';

interface ServicesDirectoryPageProps {
  onOpenQuoteModal: (topic?: string) => void;
}

export const ServicesDirectoryPage: React.FC<ServicesDirectoryPageProps> = ({
  onOpenQuoteModal,
}) => {
  const schema = {
    '@type': 'ItemList',
    name: 'Horticultural, Wholesale & Landscaping Services — Sri Gopala Krishna Nursery',
    numberOfItems: SERVICES.length,
    itemListElement: SERVICES.map((s, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: s.title,
      url: toCanonicalUrl(s.path),
    })),
  };

  return (
    <div className="bg-[#FAF8F4]">
      <SeoHead
        title="Plant Supply, Landscaping & Vertical Garden Services | Sri Gopala Krishna Nursery"
        description="Explore complete Kadiyam nursery services: Landscaping BOQ fulfillment, Pan-India wholesale plant supply, vertical green wall plants & ongoing plant care advisory across Vizag, Srikakulam & India."
        keywords="landscaping services Visakhapatnam, wholesale plant supply Kadiyam, vertical garden plants India, garden plant advisory Srikakulam"
        canonicalPath="/services/"
        pageType="CollectionPage"
        breadcrumbs={[{ label: 'Services' }]}
        jsonLd={schema}
      />

      <Breadcrumbs items={[{ label: 'Services' }]} />

      <section className="py-14 lg:py-20 bg-[#122B22] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC07A] mb-3">
            COMPLETE NURSERY CAPABILITIES
          </p>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#FAF8F4] leading-tight">
            From Direct Grower Stock to Full Site Execution
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed">
            Whether curating home gardens across Visakhapatnam and Srikakulam or staging multi-truck avenue deliveries across 28+ Indian states, our Kadiyam horticultural desk supports every step.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#FAF8F4] border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-[#E3DFD4] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-[#F2EEE4] overflow-hidden">
                  <SafeImage
                    src={service.image}
                    alt={`${service.title} — ${service.subtitle}`}
                    aspectRatio="aspect-[16/10]"
                    categoryTag={service.title}
                  />
                </div>
                <div className="p-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1E4E3B]">
                    {service.subtitle}
                  </p>
                  <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22] mt-1">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#515E55] leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-[#E3DFD4] space-y-2 text-xs text-[#1C241E]">
                    {service.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1E4E3B] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-7 pb-7 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={service.path}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#122B22] hover:text-[#D95D24]"
                >
                  <span>Explore Service Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal(service.title)}
                  className="btn-primary text-xs py-2 px-4 rounded-lg"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{service.ctaText}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22]">
                Buyer Solutions &amp; Project Sectors
              </h2>
              <p className="text-sm text-[#515E55] mt-1">
                Dedicated procurement workflows for homeowners, builders, resorts, retail nurseries, and public infrastructure.
              </p>
            </div>
            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-xs py-2.5 px-5 shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Discuss Your Requirements</span>
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BUYER_INDUSTRIES.map((ind) => (
              <Link
                key={ind.id}
                href={ind.path}
                className="p-5 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4] hover:border-[#122B22] transition-colors group"
              >
                <h3 className="font-serif-editorial text-base font-bold text-[#122B22] group-hover:text-[#1E4E3B]">
                  {ind.title}
                </h3>
                <p className="text-xs text-[#60685F] mt-1.5 line-clamp-2">{ind.heroSubtitle}</p>
                <div className="mt-3 text-xs font-semibold text-[#B86B45] inline-flex items-center gap-1">
                  <span>View Guide</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
