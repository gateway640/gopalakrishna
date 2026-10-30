import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Hero } from '../components/sections/Hero';
import { NurseryIntroSection } from '../components/sections/NurseryIntroSection';
import { PlantCategories } from '../components/sections/PlantCategories';
import { WholesaleB2BSection } from '../components/sections/WholesaleB2BSection';
import { GalleryMasonry } from '../components/sections/GalleryMasonry';
import { PlantsByCategoryDirectory } from '../components/sections/PlantsByCategoryDirectory';
import { BuyerCategoriesSection } from '../components/sections/BuyerCategoriesSection';
import { WholesaleGuidesSection } from '../components/sections/WholesaleGuidesSection';
import { PanIndiaSupply } from '../components/sections/PanIndiaSupply';
import { WhyKadiyamSection } from '../components/sections/WhyKadiyamSection';
import { BulkOrderSection } from '../components/sections/BulkOrderSection';
import { FaqAccordion } from '../components/sections/FaqAccordion';
import { FinalCta } from '../components/sections/FinalCta';

interface HomePageProps {
  onOpenQuoteModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuoteModal }) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'GardenStore',
    name: 'Kadiyam Plants Nursery — India’s Wholesale Plant Supplier',
    alternateName: 'Sri Gopala Krishna Nursery',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80',
    description:
      'Established wholesale plant nursery in Kadiyam, Andhra Pradesh. Supplying commercial nursery plants, avenue trees, palms, fruit grafts, and landscape plants to bulk buyers across India.',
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
    url: 'https://www.wholesaleplantsindia.com',
    priceRange: '₹₹',
    areaServed: 'India',
  };

  return (
    <>
      <SeoHead
        title="India’s Wholesale Plant Nursery | Kadiyam Plants Nursery"
        description="Kadiyam Plants Nursery is an established wholesale plant nursery in Kadiyam, Andhra Pradesh. Supplying wholesale nursery plants, avenue trees, palms, fruit grafts, and landscaping plants to buyers across India."
        canonicalPath="/"
        jsonLd={schema}
      />

      {/* SECTION 1 — IMMERSIVE HERO WITH CATEGORY RAIL */}
      <Hero onOpenQuoteModal={onOpenQuoteModal} />

      {/* SECTION 2 — NURSERY IDENTITY: "Rooted in Kadiyam. Ready for Wholesale Enquiries." */}
      <NurseryIntroSection onOpenQuoteModal={onOpenQuoteModal} />

      {/* SECTION 3 — PLANT COLLECTIONS: Asymmetrical Catalogue Grid */}
      <PlantCategories />

      {/* SECTION 4 — WHOLESALE SUPPLY: "Wholesale Plants for Projects Across India" */}
      <WholesaleB2BSection onOpenQuoteModal={onOpenQuoteModal} />

      {/* SECTION 5 — NURSERY PHOTOGRAPHIC STORY: Magazine Collage */}
      <GalleryMasonry />

      {/* SECTION 6 — PLANTS BY CATEGORY: 12-Category Complete Directory */}
      <PlantsByCategoryDirectory />

      {/* SECTION 7 — WHO BUYS FROM A WHOLESALE NURSERY? */}
      <BuyerCategoriesSection />

      {/* GODAVARI DELTA ROOTS & ADVANTAGE */}
      <WhyKadiyamSection />

      {/* SECTION 8 — WHOLESALE BUYING GUIDES */}
      <WholesaleGuidesSection />

      {/* SECTION 9 — NATIONWIDE CORRIDORS & LOGISTICS */}
      <PanIndiaSupply />

      {/* SECTION 10 — BULK ENQUIRY (Dark Botanical Glass Architecture) */}
      <BulkOrderSection />

      {/* FAQS & ACCORDION */}
      <FaqAccordion />

      {/* FINAL DIRECT CONSULTATION CTA */}
      <FinalCta onOpenQuoteModal={onOpenQuoteModal} />
    </>
  );
};
