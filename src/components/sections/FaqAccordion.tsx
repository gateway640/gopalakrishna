import React, { useState } from 'react';
import { FAQS } from '../../data/nurseryData';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#1A2421]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1d5337] mb-3">
            <HelpCircle className="w-4 h-4 text-[#C49746]" />
            <span>COMMONLY ASKED QUESTIONS</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163828]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-stone-600 font-light max-w-xl mx-auto">
            Everything you need to know about plant selection, wholesale orders, root-ball packaging, and Pan-India delivery from Kadiyam.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163828]"
                >
                  <span className="font-serif-editorial text-base sm:text-lg font-bold text-[#163828]">
                    {faq.question}
                  </span>
                  <div
                    className={`p-1.5 rounded-full bg-stone-100 text-stone-600 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 bg-[#163828] text-white' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 text-xs sm:text-sm text-stone-600 leading-relaxed font-light border-t border-stone-100 pt-4 animate-in fade-in duration-200">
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
