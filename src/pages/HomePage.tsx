import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { RevealOnScroll } from '../components/common/RevealOnScroll';
import { Hero } from '../components/sections/Hero';
import { LegacyStory } from '../components/sections/LegacyStory';
import { StatsBanner } from '../components/sections/StatsBanner';
import { PlantCategories } from '../components/sections/PlantCategories';
import { FeaturedPlantsSection } from '../components/sections/FeaturedPlantsSection';
import { WholesaleSection } from '../components/sections/WholesaleSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { CinematicBreak } from '../components/sections/CinematicBreak';
import { PanIndiaSupply } from '../components/sections/PanIndiaSupply';
import { GalleryMasonry } from '../components/sections/GalleryMasonry';
import { JournalBlog } from '../components/sections/JournalBlog';
import { TestimonialsCarousel } from '../components/sections/TestimonialsCarousel';
import { FaqAccordion } from '../components/sections/FaqAccordion';
import { FinalCta } from '../components/sections/FinalCta';
import { ContactSection } from '../components/sections/ContactSection';
import { FAQS, PLANT_CATEGORIES } from '../data/nurseryData';
import { toCanonicalUrl } from '../seo/seoConfig';

interface HomePageProps {
  onOpenQuoteModal: (topic?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuoteModal }) => {
  const homeOfferCatalog = {
    '@type': 'ItemList',
    name: 'Wholesale Plant Nursery Categories — Gopala Krishna Nursery Kadiyam',
    numberOfItems: PLANT_CATEGORIES.length,
    itemListElement: PLANT_CATEGORIES.map((cat, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: cat.name,
      url: toCanonicalUrl(`/${cat.slug}/`),
    })),
  };

  return (
    <>
      <SeoHead
        title="Wholesale Plant Nursery in India | Gopala Krishna Nursery Kadiyam"
        description="Direct wholesale & garden plant nursery in Kadiyam, Andhra Pradesh (Est. 1998). Source 500+ bulk avenue trees, grafted fruit plants, palms, flowering shrubs & indoor foliage at farm-gate rates with pan-India truckload delivery."
        keywords="Wholesale Plant Nursery in India, Wholesale Plants India, Bulk Plant Supplier India, Kadiyam Wholesale Plant Nursery, Gopala Krishna Nursery, Kadiyam Plants Nursery, Wholesale Avenue Trees, Wholesale Palms, Wholesale Fruit Plants, Landscaping Plants India, Nursery in Vizag, Nursery in Srikakulam"
        canonicalPath="/"
        ogImage="/nursery/hero-nursery.jpg"
        ogImageAlt="Gopala Krishna Nursery in Kadiyam supplying wholesale, garden and landscaping plants across India"
        faqs={FAQS}
        jsonLd={homeOfferCatalog}
      />

      {/* 1. Full-Viewport Editorial Hero */}
      <Hero onOpenQuoteModal={() => onOpenQuoteModal('Homepage Hero Enquiry')} />

      {/* 2. Brand Trust & Kadiyam Heritage */}
      <RevealOnScroll yOffset={32} duration={0.8}>
        <LegacyStory />
      </RevealOnScroll>

      {/* 3. Key Nursery Figures */}
      <RevealOnScroll yOffset={24} duration={0.7}>
        <StatsBanner />
      </RevealOnScroll>

      {/* 4. Asymmetric Curated Plant Collection */}
      <RevealOnScroll yOffset={32} duration={0.8}>
        <PlantCategories />
      </RevealOnScroll>

      {/* 5. Featured Signature Plants Showcase */}
      <RevealOnScroll yOffset={32} duration={0.8}>
        <FeaturedPlantsSection />
      </RevealOnScroll>

      {/* 6. Wholesale & Bulk Project Supply */}
      <RevealOnScroll yOffset={32} duration={0.8}>
        <WholesaleSection onOpenQuoteModal={onOpenQuoteModal} />
      </RevealOnScroll>

      {/* 7. Horticultural Services */}
      <RevealOnScroll yOffset={32} duration={0.8}>
        <ServicesSection onOpenQuoteModal={onOpenQuoteModal} />
      </RevealOnScroll>

      {/* 8. Why Grow With Us */}
      <RevealOnScroll yOffset={28} duration={0.75}>
        <WhyChooseUs />
      </RevealOnScroll>

      {/* 9. Atmospheric Full-Width Nursery Break */}
      <RevealOnScroll yOffset={20} scale={0.985} duration={0.85}>
        <CinematicBreak />
      </RevealOnScroll>

      {/* 10. Pan-India Logistics & SVG Map */}
      <RevealOnScroll yOffset={32} duration={0.8}>
        <PanIndiaSupply />
      </RevealOnScroll>

      {/* 11. Interactive Masonry Gallery & Lightbox */}
      <RevealOnScroll yOffset={32} duration={0.8}>
        <GalleryMasonry />
      </RevealOnScroll>

      {/* 12. From the Nursery Editorial Blog */}
      <RevealOnScroll yOffset={32} duration={0.8}>
        <JournalBlog />
      </RevealOnScroll>

      {/* 13. Client Testimonials Carousel */}
      <RevealOnScroll yOffset={28} duration={0.75}>
        <TestimonialsCarousel />
      </RevealOnScroll>

      {/* 14. Frequently Asked Questions */}
      <RevealOnScroll yOffset={28} duration={0.75}>
        <FaqAccordion />
      </RevealOnScroll>

      {/* 15. Final Conversion Banner */}
      <RevealOnScroll yOffset={24} duration={0.75}>
        <FinalCta onOpenQuoteModal={onOpenQuoteModal} />
      </RevealOnScroll>

      {/* 16. Nursery Contact & Embedded Map */}
      <RevealOnScroll yOffset={28} duration={0.75}>
        <ContactSection />
      </RevealOnScroll>
    </>
  );
};
