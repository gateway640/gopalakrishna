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
import { FAQS } from '../data/nurseryData';

interface HomePageProps {
  onOpenQuoteModal: (topic?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuoteModal }) => {
  return (
    <>
      <SeoHead
        title="Sri Gopala Krishna Nursery | Kadiyam Plant & Garden Nursery India"
        description="Sri Gopala Krishna Nursery (Kadiyam Plants Nursery) — Trusted wholesale & retail plant nursery in Kadiyam, Andhra Pradesh. 500+ garden plants, fruit grafts, flowering shrubs, palms & avenue trees delivered to Visakhapatnam (Vizag), Srikakulam, Hyderabad & pan-India."
        keywords="Sri Gopala Krishna Nursery, Kadiyam Plants Nursery, Plant Nursery, Garden Plants, Nursery in Vizag, Nursery in Visakhapatnam, Nursery in Srikakulam, Wholesale Plant Nursery in India, Fruit Plants, Flowering Plants, Landscaping Plants, Avenue Trees, Indoor Plants"
        canonicalPath="/"
        ogImage="/nursery/hero-nursery.jpg"
        ogImageAlt="Sri Gopala Krishna Nursery in Kadiyam supplying garden and landscaping plants across Vizag, Srikakulam and India"
        faqs={FAQS}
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
