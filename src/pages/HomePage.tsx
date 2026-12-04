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

interface HomePageProps {
  onOpenQuoteModal: (topic?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuoteModal }) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'GardenStore',
    name: 'Sri Gopala Krishna Nursery — Kadiyam Plants Nursery',
    alternateName: 'Kadiyam Plants Nursery',
    image: 'https://www.wholesaleplantsindia.com/logo.png',
    description:
      'Established wholesale and retail plant nursery in Kadiyam, Andhra Pradesh. Supplying healthy fruit grafts, flowering plants, palms, bamboo, indoor foliage, and avenue trees across India for over 25 years.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '257/7, Veeravaram Road, Near Kadiyapulanka Bridge',
      addressLocality: 'Kadiyam',
      addressRegion: 'Andhra Pradesh',
      postalCode: '533126',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 16.9158,
      longitude: 81.8315,
    },
    telephone: ['+918688645451', '+919866594908', '+917013681229'],
    email: 'srigopalakrishnanursery@gmail.com',
    url: 'https://www.wholesaleplantsindia.com',
    priceRange: '₹₹',
    areaServed: 'India',
  };

  return (
    <>
      <SeoHead
        title="Sri Gopala Krishna Nursery | Kadiyam Wholesale & Retail Plant Nursery India"
        description="India's trusted wholesale and retail plant nursery in Kadiyam, Andhra Pradesh. Over 25 years of growing 500+ plant varieties—fruit grafts, palms, avenue trees, indoor, outdoor, and landscaping plants supplied across India."
        canonicalPath="/"
        jsonLd={schema}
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
