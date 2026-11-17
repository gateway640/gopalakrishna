import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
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
    telephone: ['+919866594908', '+918688645451'],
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
      <LegacyStory />

      {/* 3. Key Nursery Figures */}
      <StatsBanner />

      {/* 4. Asymmetric Curated Plant Collection */}
      <PlantCategories />

      {/* 5. Featured Signature Plants Showcase */}
      <FeaturedPlantsSection />

      {/* 6. Wholesale & Bulk Project Supply */}
      <WholesaleSection onOpenQuoteModal={onOpenQuoteModal} />

      {/* 7. Horticultural Services */}
      <ServicesSection onOpenQuoteModal={onOpenQuoteModal} />

      {/* 8. Why Grow With Us */}
      <WhyChooseUs />

      {/* 9. Atmospheric Full-Width Nursery Break */}
      <CinematicBreak />

      {/* 10. Pan-India Logistics & SVG Map */}
      <PanIndiaSupply />

      {/* 11. Interactive Masonry Gallery & Lightbox */}
      <GalleryMasonry />

      {/* 12. From the Nursery Editorial Blog */}
      <JournalBlog />

      {/* 13. Client Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* 14. Frequently Asked Questions */}
      <FaqAccordion />

      {/* 15. Final Conversion Banner */}
      <FinalCta onOpenQuoteModal={onOpenQuoteModal} />

      {/* 16. Nursery Contact & Embedded Map */}
      <ContactSection />
    </>
  );
};
