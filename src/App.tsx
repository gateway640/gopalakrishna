import React, { useState } from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { WholesaleQuoteModal } from './components/modals/WholesaleQuoteModal';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PlantCataloguePage } from './pages/PlantCataloguePage';
import { CategoriesDirectoryPage } from './pages/CategoriesDirectoryPage';
import { WholesaleNurseryIndiaPage } from './pages/WholesaleNurseryIndiaPage';
import { WholesalePillarPage } from './pages/WholesalePillarPage';
import { WholesaleSupplierPage } from './pages/WholesaleSupplierPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { IndustryDetailPage } from './pages/IndustryDetailPage';
import { LocationsDirectoryPage } from './pages/LocationsDirectoryPage';
import { CityLocationPage } from './pages/CityLocationPage';
import { BlogListingPage } from './pages/BlogListingPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ContactPage } from './pages/ContactPage';

import { PLANT_CATEGORIES, BUYER_INDUSTRIES, CITY_LOCATIONS, BLOG_POSTS, NURSERY_CONTACT } from './data/nurseryData';
import { MessageCircle, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Link } from './context/RouterContext';

function AppContent() {
  const { currentPath } = useRouter();
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [preselectedTopic, setPreselectedTopic] = useState<string | undefined>(undefined);

  const handleOpenQuoteModal = (topic?: string) => {
    setPreselectedTopic(topic);
    setQuoteModalOpen(true);
  };

  // Route Dispatcher
  const renderCurrentRoute = () => {
    // 1. Root Homepage
    if (currentPath === '/') {
      return <HomePage onOpenQuoteModal={() => handleOpenQuoteModal()} />;
    }

    // 2. Core Static Pages
    if (currentPath === '/about/') {
      return <AboutPage onOpenQuoteModal={() => handleOpenQuoteModal()} />;
    }

    if (currentPath === '/contact/') {
      return <ContactPage />;
    }

    // Dedicated Plant Catalogue (Section 6)
    if (currentPath === '/plant-catalogue/' || currentPath === '/plant-categories/') {
      return <PlantCataloguePage onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    // Core Wholesale Landing Page (Section 7)
    if (currentPath === '/wholesale-plant-nursery-india/') {
      return <WholesaleNurseryIndiaPage onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    // Wholesale Plants Sourcing & Nationwide Supply Page
    if (currentPath === '/wholesale-plants-india/') {
      return <WholesalePillarPage onOpenQuoteModal={() => handleOpenQuoteModal()} />;
    }

    if (currentPath === '/wholesale-plant-supplier-india/') {
      return <WholesaleSupplierPage onOpenQuoteModal={() => handleOpenQuoteModal()} />;
    }

    // 3. Category Detail Pages (e.g. /wholesale-fruit-plants/, /wholesale-palm-plants/, /wholesale-palm-trees/)
    const matchedCategory = PLANT_CATEGORIES.find(
      (cat) => `/${cat.slug}/` === currentPath || 
               (cat.slug === 'wholesale-palm-plants' && currentPath === '/wholesale-palm-trees/')
    );
    if (matchedCategory) {
      return <CategoryDetailPage category={matchedCategory} onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    // 4. Industry Buyer Pages (e.g. /bulk-plants-for-landscaping-projects/)
    const matchedIndustry = BUYER_INDUSTRIES.find(
      (ind) => ind.path === currentPath || `/${ind.slug}/` === currentPath
    );
    if (matchedIndustry) {
      return <IndustryDetailPage data={matchedIndustry} onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    // 5. Locations Directory
    if (currentPath === '/locations/') {
      return <LocationsDirectoryPage onOpenQuoteModal={() => handleOpenQuoteModal()} />;
    }

    // 6. City Location Landing Pages (e.g. /wholesale-plants-india/telangana/hyderabad/)
    const matchedCity = CITY_LOCATIONS.find(
      (city) => city.path === currentPath
    );
    if (matchedCity) {
      return <CityLocationPage cityData={matchedCity} onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    // 7. Blog Listing Page
    if (currentPath === '/blog/') {
      return <BlogListingPage />;
    }

    // 8. Blog Detail Pages (e.g. /blog/wholesale-plant-nursery-india-bulk-buyer-guide/)
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace(/^\/blog\//, '').replace(/\/$/, '');
      const matchedPost = BLOG_POSTS.find((p) => p.slug === slug);
      if (matchedPost) {
        return <BlogDetailPage post={matchedPost} onOpenQuoteModal={handleOpenQuoteModal} />;
      }
    }

    // 9. 404 Not Found Page
    return (
      <div className="pt-24 pb-20 text-center px-4 max-w-xl mx-auto space-y-4">
        <h1 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#081B15]">Page Not Found</h1>
        <p className="text-sm text-[#536259]">
          The page you requested could not be located. Explore our wholesale plant categories or return to the homepage.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
          <Link href="/plant-catalogue/" className="btn-secondary">
            <span>Browse Plant Catalogue</span>
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#14201A]">
      {/* Rebuilt Sticky Navigation Bar */}
      <Navbar onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Main Routed Content */}
      <main className="flex-1">
        {renderCurrentRoute()}
      </main>

      {/* Rebuilt Footer */}
      <Footer onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Floating Action Button (Dignified, Non-intrusive) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-auto">
        <button
          onClick={() => handleOpenQuoteModal()}
          className="hidden md:flex items-center gap-2 px-4.5 py-2.5 rounded-full bg-[#D5E6A2] text-[#102F25] text-xs font-semibold shadow-xl border border-[#102F25]/20 hover:bg-[#c2d787] transition-all transform hover:-translate-y-0.5 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4 text-[#102F25]" />
          <span>REQUEST BULK QUOTE</span>
        </button>

        <a
          href={NURSERY_CONTACT.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Direct WhatsApp Chat"
          className="w-12 h-12 rounded-full bg-[#1B5E20] hover:bg-[#2E7D32] text-white shadow-xl flex items-center justify-center transition-all transform hover:scale-105 border-2 border-white/80"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.97.53 1.771.82 2.796.82 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.767-5.768-5.767zm7.575 5.766c-.002 4.175-3.4 7.572-7.575 7.572-1.328 0-2.483-.344-3.528-.963l-4.143 1.087 1.107-4.041c-.689-1.096-1.011-2.298-1.01-3.655.002-4.175 3.4-7.572 7.576-7.572 4.174 0 7.573 3.398 7.573 7.572z"/>
          </svg>
        </a>
      </div>

      {/* Global Interactive Wholesale Quote Modal */}
      <WholesaleQuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        preselectedServiceName={preselectedTopic}
      />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
