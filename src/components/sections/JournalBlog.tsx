import React from 'react';
import { BLOG_POSTS } from '../../data/nurseryData';
import { BlogPost } from '../../types';
import { SafeImage } from '../common/SafeImage';
import { BookOpen, ArrowUpRight } from 'lucide-react';

interface JournalBlogProps {
  onOpenArticle: (post: BlogPost) => void;
}

export const JournalBlog: React.FC<JournalBlogProps> = ({ onOpenArticle }) => {
  return (
    <section id="journal" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#1A2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1d5337] mb-2">
              <BookOpen className="w-4 h-4 text-[#C49746]" />
              <span>HORTICULTURAL INSIGHTS</span>
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163828]">
              From the Nursery
            </h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md font-light">
            Generational wisdom on plant propagation, avenue tree planning, and commercial landscape cultivation.
          </p>
        </div>

        {/* Editorial Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => onOpenArticle(post)}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative overflow-hidden">
                <SafeImage
                  src={post.image}
                  alt={post.title}
                  aspectRatio="aspect-[16/10]"
                  categoryTag={post.category}
                  className="transform transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Clean unboxed metadata with dot separators (Zero-Pill discipline) */}
                  <div className="flex items-center gap-2 text-[11px] text-stone-500 font-medium">
                    <span className="text-[#1d5337] font-semibold">{post.category}</span>
                    <span aria-hidden="true" className="text-stone-300">·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="font-serif-editorial text-lg font-bold text-[#163828] mt-2 group-hover:text-[#1d5337] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="mt-2 text-xs text-stone-600 font-light leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#1d5337]">
                  <span>Read Full Article</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C49746] transform transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
