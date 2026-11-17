import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../../data/nurseryData';

export const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="py-20 lg:py-28 bg-[#FAF8F4] text-[#1C241E] border-b border-[#E3DFD4]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8A2C] mb-3">
            Nursery Ordering &amp; Logistics
          </p>
          <h2
            className="font-serif-editorial font-semibold text-[#122B22] leading-[1.15]"
            style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.85rem)' }}
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-[#E3DFD4] border-y border-[#E3DFD4]">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={faq.question} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left flex items-center justify-between gap-4 py-1 cursor-pointer group focus:outline-none"
                >
                  <span className="font-serif-editorial text-lg sm:text-xl font-semibold text-[#122B22] group-hover:text-[#D95D24] transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#122B22] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#D95D24]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="mt-3 pr-8 text-sm sm:text-base text-[#515E55] leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
