import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { LegacyStory } from './components/sections/LegacyStory';
import { StatsBanner } from './components/sections/StatsBanner';
import { PlantCategories } from './components/sections/PlantCategories';
import { PlantCatalogue } from './components/sections/PlantCatalogue';
import { WholesaleSection } from './components/sections/WholesaleSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { CinematicBreak } from './components/sections/CinematicBreak';
import { PanIndiaSupply } from './components/sections/PanIndiaSupply';
import { GalleryMasonry } from './components/sections/GalleryMasonry';
import { JournalBlog } from './components/sections/JournalBlog';
import { TestimonialsCarousel } from './components/sections/TestimonialsCarousel';
import { FaqAccordion } from './components/sections/FaqAccordion';
import { FinalCta } from './components/sections/FinalCta';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { WholesaleQuoteModal } from './components/modals/WholesaleQuoteModal';
import { PlantDetailModal } from './components/modals/PlantDetailModal';
import { ArticleModal } from './components/modals/ArticleModal';
import { PlantItem, BlogPost } from './types';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { NURSERY_CONTACT } from './data/nurseryData';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedPlantForQuote, setSelectedPlantForQuote] = useState<string | undefined>(undefined);
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string | undefined>(undefined);
  
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activePlantDetail, setActivePlantDetail] = useState<PlantItem | null>(null);
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  const handleOpenQuoteModal = (plantOrServiceName?: string) => {
    if (plantOrServiceName) {
      if (plantOrServiceName.includes('Service') || plantOrServiceName.includes('Solutions') || plantOrServiceName.includes('Supply') || plantOrServiceName.includes('Gardening') || plantOrServiceName.includes('Advisory')) {
        setSelectedServiceForQuote(plantOrServiceName);
        setSelectedPlantForQuote(undefined);
      } else {
        setSelectedPlantForQuote(plantOrServiceName);
        setSelectedServiceForQuote(undefined);
      }
    } else {
      setSelectedPlantForQuote(undefined);
      setSelectedServiceForQuote(undefined);
    }
    setQuoteModalOpen(true);
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    const catalogueEl = document.getElementById('plants');
    if (catalogueEl) {
      catalogueEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1A2421] selection:bg-[#1d5337] selection:text-[#F4F0EA]">
      {/* Sticky Top Navigation */}
      <Navbar onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Main Content Flow */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* 2. Legacy / About Section (Split Layout) */}
        <LegacyStory onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* 3. Refined Statistics Banner */}
        <StatsBanner />

        {/* 4. Plant Categories Grid */}
        <PlantCategories onSelectCategory={handleCategorySelect} />

        {/* 5. Plant Specimen Catalogue */}
        <PlantCatalogue
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenPlantDetail={(plant) => setActivePlantDetail(plant)}
          onOpenQuoteModal={handleOpenQuoteModal}
        />

        {/* 6. Wholesale & B2B Section */}
        <WholesaleSection onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* 7. Horticultural Services */}
        <ServicesSection onOpenQuoteModal={handleOpenQuoteModal} />

        {/* 8. Why Choose Gopala Krishna Nursery */}
        <WhyChooseUs />

        {/* 9. Cinematic Nursery Atmospheric Break */}
        <CinematicBreak />

        {/* 10. Pan-India Supply Map & State Logistics */}
        <PanIndiaSupply />

        {/* 11. Visual Gallery & Lightbox */}
        <GalleryMasonry />

        {/* 12. Horticultural Insights & Blog */}
        <JournalBlog onOpenArticle={(post) => setActiveArticle(post)} />

        {/* 13. Client Testimonials */}
        <TestimonialsCarousel />

        {/* 14. Frequently Asked Questions */}
        <FaqAccordion />

        {/* 15. Final Conversion CTA */}
        <FinalCta onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* 16. Contact & Google Map */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Button for Instant WhatsApp & Quick Quote (Mobile-friendly, discreet) */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col items-end gap-3 pointer-events-auto">
        <button
          onClick={() => handleOpenQuoteModal()}
          className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#163828] text-white text-xs font-semibold shadow-xl border border-emerald-800 hover:bg-[#1d5337] transition-all transform hover:scale-105"
        >
          <ShoppingBag className="w-4 h-4 text-[#C49746]" />
          <span>Quick Quote</span>
        </button>

        <a
          href={NURSERY_CONTACT.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Direct WhatsApp Chat"
          className="w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-2xl flex items-center justify-center transition-all transform hover:scale-110 border-2 border-white"
        >
          <MessageCircle className="w-7 h-7 fill-current" />
        </a>
      </div>

      {/* Interactive Modals */}
      <WholesaleQuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        preselectedPlantId={selectedPlantForQuote}
        preselectedServiceName={selectedServiceForQuote}
      />

      <PlantDetailModal
        plant={activePlantDetail}
        onClose={() => setActivePlantDetail(null)}
        onInquire={(plantId) => handleOpenQuoteModal(plantId)}
      />

      <ArticleModal
        post={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </div>
  );
}
