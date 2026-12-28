import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../../data/nurseryData';
import { Link } from '../../context/RouterContext';
import { PictureImg } from '../common/SafeImage';

export const JournalBlog: React.FC = () => {
  const featuredArticles = BLOG_POSTS.slice(0, 4);

  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F4] text-[#1C241E] border-b border-[#E3DFD4]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8A2C] mb-3">
              Horticultural Journal &amp; Guides
            </p>
            <h2
              className="font-serif-editorial font-semibold text-[#122B22] leading-[1.15]"
              style={{ fontSize: 'clamp(1.95rem, 3.6vw, 2.9rem)' }}
            >
              From the Nursery
            </h2>
          </div>

          <Link
            href="/blog/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#122B22] hover:text-[#D95D24] transition-colors shrink-0"
          >
            <span>View All Plant Guides</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
          {featuredArticles.map((post) => (
            <article key={post.id} className="group flex flex-col justify-between">
              <div>
                <Link
                  href={`/blog/${post.slug}/`}
                  className="block overflow-hidden rounded-xl aspect-[4/3] bg-[#F2EEE4]"
                >
                  <PictureImg
                    src={post.image}
                    alt={`${post.title} — ${post.category} guide by Kadiyam Plants Nursery`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#4F8A2C]">
                  {post.category} <span className="text-stone-400">·</span>{' '}
                  <span className="text-[#515E55]">{post.readTime}</span>
                </div>

                <h3 className="font-serif-editorial text-xl font-semibold text-[#122B22] mt-2 leading-snug group-hover:text-[#D95D24] transition-colors">
                  <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
                </h3>

                <p className="mt-2 text-sm text-[#515E55] leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4">
                <Link
                  href={`/blog/${post.slug}/`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#122B22] hover:text-[#D95D24]"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
