import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Link } from '../context/RouterContext';
import { PillarTopicData } from '../data/hubPagesData';
import { NURSERY_CONTACT } from '../data/nurseryData';
import { SITE_URL, toCanonicalUrl } from '../seo/seoConfig';
import {
  CheckCircle2,
  ArrowRight,
  ShoppingBag,
  MessageCircle,
  Phone,
  Sprout,
} from 'lucide-react';

interface PillarTopicPageProps {
  topic: PillarTopicData;
  onOpenQuoteModal: (topic?: string) => void;
}

export const PillarTopicPage: React.FC<PillarTopicPageProps> = ({
  topic,
  onOpenQuoteModal,
}) => {
  const schema = {
    '@type': 'Service',
    name: topic.heroH1,
    serviceType: topic.badge,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: 'India',
    description: topic.metaDesc,
    url: toCanonicalUrl(topic.path),
  };

  return (
    <div className="bg-[#FAF8F4]">
      <SeoHead
        title={topic.metaTitle}
        description={topic.metaDesc}
        keywords={topic.keywords}
        canonicalPath={topic.path}
        breadcrumbs={[{ label: topic.heroH1.split(':')[0].split('—')[0].trim() }]}
        faqs={topic.faqs}
        jsonLd={schema}
      />

      <Breadcrumbs
        items={[{ label: topic.heroH1.split(':')[0].split('—')[0].trim() }]}
      />

      <section className="py-14 lg:py-20 bg-[#122B22] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#DFC07A] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <Sprout className="w-3.5 h-3.5" />
            <span>{topic.badge}</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#FAF8F4] leading-tight text-balance">
            {topic.heroH1}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            {topic.heroSub}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenQuoteModal(topic.slug)}
              className="btn-hero-primary text-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Request Live Photos &amp; Estimate</span>
            </button>
            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-xs py-2.5 px-5"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp Nursery Desk</span>
            </a>
            <a
              href={`tel:${NURSERY_CONTACT.visakhapatnamRawPhone}`}
              className="btn-hero-secondary text-xs"
            >
              <Phone className="w-4 h-4" />
              <span>Vizag Desk: {NURSERY_CONTACT.visakhapatnamPhone}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22]">
              {topic.introHeading}
            </h2>
            {topic.introParagraphs.map((para, i) => (
              <p key={i} className="text-sm sm:text-base text-[#515E55] leading-relaxed">
                {para}
              </p>
            ))}

            <div className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#E3DFD4] space-y-3">
              <h3 className="font-serif-editorial text-lg font-bold text-[#122B22]">
                {topic.quickLinksTitle}
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {topic.quickLinks.map((ql) => (
                  <li key={ql.href}>
                    <Link
                      href={ql.href}
                      className="text-[#122B22] hover:text-[#D95D24] font-medium inline-flex items-center gap-1.5"
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-[#B86B45]" />
                      <span>{ql.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22]">
              {topic.highlightsTitle}
            </h2>
            <div className="space-y-3.5">
              {topic.highlights.map((hl, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl bg-[#FAF8F4] border border-[#E3DFD4] flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#1E4E3B] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif-editorial text-lg font-bold text-[#122B22]">
                      {hl.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#515E55] mt-1 leading-relaxed">
                      {hl.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FAF8F4]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22] text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {topic.faqs.map((faq, idx) => (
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
    </div>
  );
};
