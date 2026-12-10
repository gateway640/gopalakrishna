import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { BlogPost } from '../types';
import { SafeImage } from '../components/common/SafeImage';
import { BLOG_POSTS, CITY_LOCATIONS, NURSERY_CONTACT, PLANT_CATEGORIES } from '../data/nurseryData';
import { SITE_URL, toAbsoluteUrl, toCanonicalUrl } from '../seo/seoConfig';
import { BookOpen, Clock, Calendar, CheckCircle2, ShoppingBag, MessageCircle, ArrowRight, User } from 'lucide-react';
import { Link } from '../context/RouterContext';

interface BlogDetailPageProps {
  post: BlogPost;
  onOpenQuoteModal: (topic?: string) => void;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ post, onOpenQuoteModal }) => {
  const canonicalPath = `/blog/${post.slug}/`;
  const canonicalUrl = toCanonicalUrl(canonicalPath);
  const absoluteImg = toAbsoluteUrl(post.image);

  const schema = {
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: [absoluteImg],
    datePublished: post.publishedDate,
    dateModified: post.publishedDate,
    keywords: post.targetKeyword,
    author: {
      '@type': 'Organization',
      name: post.author || 'Sri Gopala Krishna Nursery Editorial Desk',
      url: SITE_URL,
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
    },
  };

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title={post.metaTitle || `${post.title} | Sri Gopala Krishna Nursery Blog`}
        description={post.metaDescription || post.excerpt.slice(0, 155)}
        keywords={`${post.targetKeyword}, ${post.category}, Sri Gopala Krishna Nursery, Kadiyam Plants Nursery`}
        canonicalPath={canonicalPath}
        ogType="article"
        ogImage={post.image}
        ogImageAlt={`${post.title} — Kadiyam Plants Nursery`}
        publishedTime={post.publishedDate}
        modifiedTime={post.publishedDate}
        breadcrumbs={[
          { label: 'Resources & Blog', href: '/blog/' },
          { label: post.title },
        ]}
        faqs={post.faqs?.map((f) => ({ question: f.q, answer: f.a }))}
        jsonLd={schema}
      />

      <Breadcrumbs
        items={[
          { label: 'Resources & Blog', href: '/blog/' },
          { label: post.title },
        ]}
      />

      {/* Article Header */}
      <header className="py-12 lg:py-16 bg-[#06140F] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-left">
          <div className="flex items-center gap-2 text-xs text-[#B86B45] font-semibold uppercase tracking-wider mb-3">
            <span>{post.category}</span>
            <span className="text-stone-400">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7F5EE] leading-tight text-balance">
            {post.title}
          </h1>

          <div className="mt-5 flex items-center gap-4 text-xs text-stone-300">
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#B86B45]" />
              <span>{post.author}</span>
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#B86B45]" />
              <span>Published: {post.publishedDate}</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Article Body (8 cols) */}
          <article className="lg:col-span-8 space-y-8">
            {/* Lead Image */}
            <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-[#E1E5DC] shadow-sm">
              <SafeImage
                src={post.image}
                alt={post.title}
                aspectRatio="aspect-[16/10]"
                categoryTag={post.category}
                priority={true}
              />
            </div>

            {/* Introduction / Excerpt */}
            <div className="text-base sm:text-lg text-[#242923] font-normal leading-relaxed border-l-4 border-[#1E4E3B] pl-4 italic">
              {post.excerpt}
            </div>

            {/* Table of Contents */}
            {post.toc && post.toc.length > 0 && (
              <nav
                aria-label="Article Table of Contents"
                className="p-6 bg-[#F7F5EE] rounded-xl border border-[#E1E5DC] space-y-3"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#081B15] flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#B86B45]" />
                  <span>Table of Contents</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#60685F]">
                  {post.toc.map((t, i) => (
                    <li key={i}>
                      <a
                        href={`#section-${i}`}
                        className="hover:text-[#081B15] hover:underline transition-colors"
                      >
                        {t}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {/* Key Takeaways Box */}
            <div className="p-6 bg-[#E2ECE5]/40 rounded-xl border border-[#E2ECE5]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#081B15] mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1E4E3B]" />
                <span>Key Horticultural Takeaways</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#242923]">
                {post.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#1E4E3B] font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Body Sections */}
            <div className="space-y-8 text-sm sm:text-base text-[#60685F] leading-relaxed">
              {post.sections.map((sec, idx) => (
                <div key={idx} id={`section-${idx}`} className="scroll-mt-24 space-y-3">
                  <h2 className="font-serif-editorial text-2xl font-bold text-[#081B15] pt-3">
                    {sec.heading}
                  </h2>
                  {sec.body.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              ))}
            </div>

            {/* Contextual FAQs if present */}
            {post.faqs && post.faqs.length > 0 && (
              <div
                id={`section-${post.sections.length}`}
                className="scroll-mt-24 mt-10 pt-8 border-t border-[#E1E5DC] space-y-4"
              >
                <h2 className="font-serif-editorial text-2xl font-bold text-[#081B15]">
                  Frequently Asked Questions
                </h2>
                {post.faqs.map((faq, fIdx) => (
                  <div key={fIdx} className="p-5 bg-white rounded-xl border border-[#E1E5DC]">
                    <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">
                      {faq.q}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#60685F] leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Related Guides & Regional Supply Hubs */}
            <div className="mt-10 pt-8 border-t border-[#E1E5DC] space-y-6">
              <div>
                <h2 className="font-serif-editorial text-xl font-bold text-[#081B15] mb-3">
                  Related Nursery &amp; Garden Guides
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BLOG_POSTS.filter((p) => p.slug !== post.slug)
                    .slice(0, 4)
                    .map((related) => (
                      <Link
                        key={related.slug}
                        href={`/blog/${related.slug}/`}
                        className="p-4 rounded-xl bg-white border border-[#E1E5DC] hover:border-[#081B15] transition-colors group"
                      >
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#4F8A2C]">
                          {related.category}
                        </div>
                        <div className="font-serif-editorial text-sm font-bold text-[#081B15] group-hover:text-[#1E4E3B] mt-1 line-clamp-2">
                          {related.title}
                        </div>
                      </Link>
                    ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#60685F] mb-2.5">
                  Regional Plant Supply Pages
                </div>
                <div className="flex flex-wrap gap-2">
                  {CITY_LOCATIONS.filter((c) =>
                    ['visakhapatnam', 'srikakulam', 'vizianagaram', 'rajahmundry', 'hyderabad', 'bengaluru'].includes(
                      c.slug
                    )
                  ).map((city) => (
                    <Link
                      key={city.slug}
                      href={city.path}
                      className="px-3 py-1.5 rounded-lg bg-white border border-[#E1E5DC] text-xs font-medium text-[#081B15] hover:border-[#081B15] transition-colors"
                    >
                      Nursery in {city.city === 'Visakhapatnam' ? 'Visakhapatnam (Vizag)' : city.city} →
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* In-Article Conversion Banner */}
            <div className="mt-12 p-8 rounded-2xl bg-[#06140F] text-white flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="font-serif-editorial text-xl font-bold text-white">
                  Have a Project Requirement for this Category?
                </h2>
                <p className="text-xs text-stone-200 mt-1 max-w-md">
                  Discuss live nursery stock, container sizes, and truckload rates directly with our Kadiyam horticulturists.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 shrink-0 w-full sm:w-auto">
                <button
                  onClick={() => onOpenQuoteModal(post.title)}
                  className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white text-xs py-2.5 px-5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Request Quote</span>
                </button>
                <a
                  href={`https://wa.me/919866594908?text=Hello%20Sri%20Gopala%20Krishna%20Nursery,%20I%20am%20reading%20"${encodeURIComponent(post.title)}"%20and%20would%20like%20to%20discuss%20plant%20supply.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp text-xs py-2.5 px-4"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </article>

          {/* Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Quick Sourcing Action Box */}
            <div className="bg-white rounded-xl p-6 border border-[#E1E5DC] shadow-sm space-y-4">
              <h2 className="font-serif-editorial text-lg font-bold text-[#081B15]">
                Wholesale Sourcing Desk
              </h2>
              <p className="text-xs text-[#60685F] leading-relaxed">
                Sri Gopala Krishna Nursery supplies garden &amp; project-scale botanical stock direct from Kadiyam, Andhra Pradesh to Visakhapatnam (Vizag), Srikakulam, and all Indian states.
              </p>

              <div className="space-y-2 text-xs text-[#242923] pt-2 border-t border-[#E1E5DC]">
                <div>📞 <strong>Kadiyam Desk:</strong> <a href="tel:+918688645451" className="hover:underline">+91 86886 45451</a></div>
                <div>📞 <strong>Vizag &amp; Srikakulam Region:</strong> <a href={`tel:${NURSERY_CONTACT.visakhapatnamRawPhone}`} className="text-[#1E4E3B] font-semibold hover:underline">{NURSERY_CONTACT.visakhapatnamPhone}</a></div>
                <div>💬 <strong>WhatsApp:</strong> Instant BOQ review</div>
                <div>📍 <strong>Location:</strong> Kadiyam, East Godavari, AP</div>
              </div>

              <button
                onClick={() => onOpenQuoteModal(post.title)}
                className="btn-primary w-full bg-[#06140F] hover:bg-[#0A1F18] text-white text-xs py-3"
              >
                <span>Request Bulk Quotation</span>
              </button>
            </div>

            {/* Quick Links to Core Categories */}
            <div className="bg-[#F7F5EE] rounded-xl p-6 border border-[#E1E5DC] space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#081B15]">
                Explore Plant Categories
              </div>
              <ul className="space-y-2 text-xs text-[#60685F]">
                {PLANT_CATEGORIES.slice(0, 6).map((c) => (
                  <li key={c.id}>
                    <Link href={`/${c.slug}/`} className="hover:text-[#081B15] flex items-center justify-between">
                      <span>{c.name}</span>
                      <ArrowRight className="w-3 h-3 text-[#B86B45]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
