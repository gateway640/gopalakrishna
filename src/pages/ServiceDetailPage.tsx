import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SafeImage } from '../components/common/SafeImage';
import { Link } from '../context/RouterContext';
import { ServiceItem } from '../types';
import { BUYER_INDUSTRIES, NURSERY_CONTACT, SERVICES } from '../data/nurseryData';
import { SITE_URL, toCanonicalUrl } from '../seo/seoConfig';
import {
  CheckCircle2,
  ArrowRight,
  ShoppingBag,
  MessageCircle,
  ClipboardCheck,
} from 'lucide-react';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onOpenQuoteModal: (topic?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onOpenQuoteModal,
}) => {
  const canonicalUrl = toCanonicalUrl(service.path);
  const serviceSchema = {
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: 'India',
    description: service.overview || service.description,
    url: canonicalUrl,
  };

  return (
    <div className="bg-[#FAF8F4]">
      <SeoHead
        title={service.metaTitle || `${service.title} | Sri Gopala Krishna Nursery Kadiyam`}
        description={service.metaDesc || service.description}
        keywords={
          service.keywords ||
          `${service.title}, Kadiyam nursery services, landscaping plant supply Vizag Srikakulam India`
        }
        canonicalPath={service.path}
        ogImage={service.image}
        ogImageAlt={`${service.title} by Sri Gopala Krishna Nursery`}
        breadcrumbs={[
          { label: 'Services', href: '/services/' },
          { label: service.title },
        ]}
        faqs={service.faqs}
        jsonLd={serviceSchema}
      />

      <Breadcrumbs
        items={[
          { label: 'Services', href: '/services/' },
          { label: service.title },
        ]}
      />

      {/* Hero Header */}
      <section className="py-12 lg:py-18 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2ECE5] text-[#1E4E3B] text-xs font-semibold uppercase tracking-wider">
              <span>{service.subtitle}</span>
            </span>
            <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#122B22] leading-tight">
              {service.title}
            </h1>
            <p className="text-base text-[#515E55] leading-relaxed">
              {service.overview || service.description}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuoteModal(service.title)}
                className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] text-white min-h-[46px] px-6 text-xs"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{service.ctaText}</span>
              </button>
              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp min-h-[46px] px-5 text-xs"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp Nursery Desk</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#E3DFD4] aspect-[16/10] shadow-md bg-[#F2EEE4]">
              <SafeImage
                src={service.image}
                alt={`${service.title} — ${service.subtitle}`}
                aspectRatio="aspect-[16/10]"
                categoryTag={service.title}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Execution Steps */}
      <section className="py-14 bg-[#FAF8F4] border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 bg-white p-7 rounded-2xl border border-[#E3DFD4]">
            <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22] mb-5">
              Core Capabilities Included
            </h2>
            <ul className="space-y-3">
              {service.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#1C241E]">
                  <CheckCircle2 className="w-4 h-4 text-[#1E4E3B] mt-0.5 shrink-0" />
                  <span className="leading-relaxed text-[#515E55]">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {service.processSteps && (
            <div className="lg:col-span-6 bg-[#122B22] text-white p-7 rounded-2xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#DFC07A] mb-3">
                <ClipboardCheck className="w-4 h-4" />
                <span>EXECUTION WORKFLOW</span>
              </div>
              <h2 className="font-serif-editorial text-2xl font-bold text-white mb-5">
                How We Fulfill Your Order From Kadiyam
              </h2>
              <div className="space-y-4">
                {service.processSteps.map((step, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/8 border border-white/10">
                    <div className="text-sm font-bold text-[#DFC07A]">
                      {i + 1}. {step.step}
                    </div>
                    <p className="text-xs text-stone-200 mt-1 leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Buyer Sectors + Other Services */}
      <section className="py-14 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22] mb-4">
              Sectors &amp; Buyers Using This Service
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {BUYER_INDUSTRIES.map((ind) => (
                <Link
                  key={ind.id}
                  href={ind.path}
                  className="px-3.5 py-2 rounded-lg bg-[#FAF8F4] border border-[#E3DFD4] text-xs font-semibold text-[#122B22] hover:border-[#122B22] transition-colors"
                >
                  {ind.title} →
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22] mb-4">
              Explore All Nursery Services
            </h2>
            <div className="space-y-2.5">
              {SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
                <Link
                  key={s.id}
                  href={s.path}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4] hover:border-[#122B22] text-sm font-semibold text-[#122B22] transition-colors"
                >
                  <span>{s.title}</span>
                  <ArrowRight className="w-4 h-4 text-[#B86B45]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {service.faqs && service.faqs.length > 0 && (
        <section className="py-14 bg-[#FAF8F4]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22] text-center mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {service.faqs.map((faq, idx) => (
                <div key={idx} className="p-5 bg-white rounded-xl border border-[#E3DFD4]">
                  <h3 className="font-serif-editorial text-base font-bold text-[#122B22]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#515E55] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
