import React, { useState } from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { WholesaleQuoteModal } from './components/modals/WholesaleQuoteModal';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CategoriesDirectoryPage } from './pages/CategoriesDirectoryPage';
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

    if (currentPath === '/plant-categories/') {
      return <CategoriesDirectoryPage onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    if (currentPath === '/wholesale-plants-india/') {
      return <WholesalePillarPage onOpenQuoteModal={() => handleOpenQuoteModal()} />;
    }

    if (currentPath === '/wholesale-plant-supplier-india/') {
      return <WholesaleSupplierPage onOpenQuoteModal={() => handleOpenQuoteModal()} />;
    }

    // 3. Category Detail Pages (e.g. /wholesale-fruit-plants/)
    const matchedCategory = PLANT_CATEGORIES.find(
      (cat) => `/${cat.slug}/` === currentPath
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

    // 8. Blog Detail Pages (e.g. /blog/wholesale-plants-india-buyers-guide/)
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace(/^\/blog\//, '').replace(/\/$/, '');
      const matchedPost = BLOG_POSTS.find((p) => p.slug === slug);
      if (matchedPost) {
        return <BlogDetailPage post={matchedPost} onOpenQuoteModal={handleOpenQuoteModal} />;
      }
    }

    // 9. 404 Not Found Page
    return (
      <div className="py-24 text-center px-4 max-w-xl mx-auto space-y-4">
        <h1 className="font-serif-editorial text-4xl font-bold text-[#173F32]">Page Not Found</h1>
        <p className="text-sm text-[#60685F]">
          The page you are looking for does not exist or may have been relocated.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
          <Link href="/plant-categories/" className="btn-secondary">
            <span>Explore Plant Categories</span>
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#242923]">
      {/* Sticky Header */}
      <Navbar onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Main Routed Content */}
      <main className="flex-1">
        {renderCurrentRoute()}
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Button (Clean, Non-intrusive) */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col items-end gap-3 pointer-events-auto">
        <button
          onClick={() => handleOpenQuoteModal()}
          className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#173F32] text-white text-xs font-semibold shadow-xl border border-emerald-800 hover:bg-[#123328] transition-all transform hover:scale-105"
        >
          <ShoppingBag className="w-4 h-4 text-[#B86B45]" />
          <span>Bulk Quote</span>
        </button>

        <a
          href={NURSERY_CONTACT.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Direct WhatsApp Chat"
          className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#0B3319] shadow-2xl flex items-center justify-center transition-all transform hover:scale-110 border-2 border-white"
        >
          <MessageCircle className="w-7 h-7 fill-current" />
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
