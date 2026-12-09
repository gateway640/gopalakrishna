import React, { useState } from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { BLOG_POSTS, NURSERY_CONTACT } from '../data/nurseryData';
import { SafeImage } from '../components/common/SafeImage';
import { toCanonicalUrl } from '../seo/seoConfig';
import { BookOpen, ArrowRight, Search, Clock, Calendar } from 'lucide-react';
import { Link } from '../context/RouterContext';

export const BlogListingPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const categories = ['All', ...Array.from(new Set(BLOG_POSTS.map((post) => post.category)))];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      searchTerm.trim() === '' ||
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const blogSchema = {
    '@type': 'ItemList',
    name: 'Sri Gopala Krishna Nursery — Horticulture & Plant Guides',
    numberOfItems: BLOG_POSTS.length,
    itemListElement: BLOG_POSTS.map((post, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: post.title,
      url: toCanonicalUrl(`/blog/${post.slug}/`),
    })),
  };

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title="Plant Nursery & Garden Procurement Blog | Sri Gopala Krishna Nursery"
        description="Expert horticultural guides from Kadiyam growers on choosing garden plants, Visakhapatnam & Srikakulam coastal species, orchard fruit grafts, avenue trees & wholesale plant logistics."
        keywords="Kadiyam nursery blog, garden plants guide, Visakhapatnam coastal plants guide, Srikakulam nursery guide, wholesale plant procurement India"
        canonicalPath="/blog/"
        pageType="CollectionPage"
        breadcrumbs={[{ label: 'Resources & Blog' }]}
        jsonLd={blogSchema}
      />

      <Breadcrumbs items={[{ label: 'Resources & Blog' }]} />

      {/* Hero Header */}
      <section className="py-14 lg:py-20 bg-[#06140F] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#B86B45] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <BookOpen className="w-3.5 h-3.5" />
            <span>COMMERCIAL HORTICULTURE ARCHIVES</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#F7F5EE] leading-tight text-balance">
            Wholesale Plant Procurement & Sourcing Guides
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            Practical insights on plant specifications, truck logistics, commercial orchard planning, and architectural plant selection from the growers of Kadiyam.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-8 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === c
                    ? 'bg-[#06140F] text-white'
                    : 'bg-[#FAF8F5] text-[#242923] hover:bg-[#E2ECE5]/50'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF8F5] rounded-lg border border-[#E1E5DC] text-[#242923] focus:outline-none focus:ring-1 focus:ring-[#081B15]"
            />
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-[#F7F5EE] border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl overflow-hidden border border-[#E1E5DC] shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden">
                    <SafeImage
                      src={post.image}
                      alt={`${post.title} — ${post.category} by Sri Gopala Krishna Nursery`}
                      aspectRatio="aspect-[16/10]"
                      categoryTag={post.category}
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-[11px] text-[#60685F] font-medium mb-2">
                      <span className="text-[#1E4E3B] font-semibold">{post.category}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h2 className="font-serif-editorial text-xl font-bold text-[#081B15] group-hover:text-[#1E4E3B] transition-colors leading-snug">
                      <Link href={`/blog/${post.slug}/`}>
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mt-2.5 text-xs text-[#60685F] leading-relaxed line-clamp-3 font-light">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="pt-3 border-t border-[#E1E5DC] flex items-center justify-between text-xs font-semibold text-[#081B15] group-hover:text-[#1E4E3B]">
                    <Link href={`/blog/${post.slug}/`} className="flex items-center gap-1">
                      <span>Read Full Article</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#B86B45]" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
