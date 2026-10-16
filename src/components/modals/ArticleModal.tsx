import React from 'react';
import { BlogPost } from '../../types';
import { SafeImage } from '../common/SafeImage';
import { X, BookOpen, Clock, Calendar, CheckCircle2, MessageCircle } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';

interface ArticleModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ post, onClose }) => {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-stone-300 relative my-8 max-h-[90vh] flex flex-col">
        {/* Top Bar with Close Button */}
        <div className="bg-[#163828] text-white p-6 sm:p-8 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C49746] mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{post.category} · {post.readTime}</span>
            </div>
            <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-white max-w-xl leading-snug">
              {post.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close article"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="rounded-2xl overflow-hidden shadow-sm">
            <SafeImage
              src={post.image}
              alt={post.title}
              aspectRatio="aspect-[16/9]"
              categoryTag={post.category}
            />
          </div>

          {/* Key Takeaways Box */}
          <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200/80">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#163828] mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>Key Horticultural Takeaways:</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-stone-700">
              {post.keyTakeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#1d5337] font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Full Narrative Content */}
          <div className="space-y-6 text-sm text-stone-700 leading-relaxed font-light">
            {post.sections?.map((sec, idx) => (
              <div key={idx} className="space-y-2">
                <h4 className="font-serif-editorial text-lg font-bold text-[#163828]">{sec.heading}</h4>
                {sec.body.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            ))}
          </div>

          {/* Footer Callout */}
          <div className="p-5 rounded-2xl bg-white border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h5 className="text-xs font-bold text-[#163828] uppercase tracking-wider">
                Need Specific Cultivar Guidance?
              </h5>
              <p className="text-xs text-stone-600 mt-0.5">
                Our Kadiyam master growers are available on WhatsApp for project recommendations.
              </p>
            </div>

            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 text-xs font-semibold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-all flex items-center gap-1.5 shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>Chat with Grower</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
