import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Hero } from '../components/sections/Hero';
import { BuyerCategoriesSection } from '../components/sections/BuyerCategoriesSection';
import { PlantCategories } from '../components/sections/PlantCategories';
import { WhyKadiyamSection } from '../components/sections/WhyKadiyamSection';
import { BulkOrderSection } from '../components/sections/BulkOrderSection';
import { GalleryMasonry } from '../components/sections/GalleryMasonry';
import { WholesaleGuidesSection } from '../components/sections/WholesaleGuidesSection';
import { PanIndiaSupply } from '../components/sections/PanIndiaSupply';
import { TestimonialsCarousel } from '../components/sections/TestimonialsCarousel';
import { FaqAccordion } from '../components/sections/FaqAccordion';
import { FinalCta } from '../components/sections/FinalCta';

interface HomePageProps {
  onOpenQuoteModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuoteModal }) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'GardenStore',
    name: 'Sri Gopala Krishna Nursery — Kadiyam Plants Nursery',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80',
    description:
      'Premier wholesale plant nursery in Kadiyam, Andhra Pradesh supplying 500+ botanical plant varieties, avenue trees, palms, and fruit grafts across India.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '257/7, Veeravaram Road',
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
    url: 'https://kadiyamplantsnursery.com',
    priceRange: '₹₹',
    areaServed: 'India',
  };

  return (
    <>
      <SeoHead
        title="Wholesale Plants India | Sri Gopala Krishna Nursery Kadiyam"
        description="Source wholesale plants in India direct from Kadiyam, Andhra Pradesh. 500+ varieties of avenue trees, palms, fruit grafts & landscape shrubs for projects nationwide."
        canonicalPath="/"
        jsonLd={schema}
      />

      {/* Section B — Wholesale Hero */}
      <Hero onOpenQuoteModal={onOpenQuoteModal} />

      {/* Section C — Wholesale Buyer Categories */}
      <BuyerCategoriesSection />

      {/* Section D — Plant Category Catalogue */}
      <PlantCategories />

      {/* Section E — Why Source Plants from Kadiyam? */}
      <WhyKadiyamSection />

      {/* Section F — Bulk-Order Conversion Block */}
      <BulkOrderSection />

      {/* Section G — Project and Nursery Imagery */}
      <GalleryMasonry />

      {/* Section H — Wholesale Buying Guide */}
      <WholesaleGuidesSection />

      {/* Section I — Nationwide Service & State Routes */}
      <PanIndiaSupply />

      {/* Client Testimonials */}
      <TestimonialsCarousel />

      {/* Section J — FAQs */}
      <FaqAccordion />

      {/* Section K — Final CTA */}
      <FinalCta onOpenQuoteModal={onOpenQuoteModal} />
    </>
  );
};
