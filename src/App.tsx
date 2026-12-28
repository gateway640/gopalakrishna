import React, { useEffect, useState } from 'react';
import { RouterProvider, useRouter, Link } from './context/RouterContext';
import { SeoProvider } from './context/SeoContext';
import { ResolvedSeoMeta } from './seo/seoConfig';
import { SeoHead } from './components/common/SeoHead';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SocialSideDock } from './components/layout/SocialSideDock';
import { WholesaleQuoteModal } from './components/modals/WholesaleQuoteModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PlantCataloguePage } from './pages/PlantCataloguePage';
import { CategoriesDirectoryPage } from './pages/CategoriesDirectoryPage';
import { WholesaleNurseryIndiaPage } from './pages/WholesaleNurseryIndiaPage';
import { WholesalePriceListPage } from './pages/WholesalePriceListPage';
import { WholesalePillarPage } from './pages/WholesalePillarPage';
import { WholesaleSupplierPage } from './pages/WholesaleSupplierPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { IndustryDetailPage } from './pages/IndustryDetailPage';
import { LocationsDirectoryPage } from './pages/LocationsDirectoryPage';
import { CityLocationPage } from './pages/CityLocationPage';
import { BlogListingPage } from './pages/BlogListingPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { PlantDetailPage } from './pages/PlantDetailPage';
import { StateLocationPage } from './pages/StateLocationPage';
import { ServicesDirectoryPage } from './pages/ServicesDirectoryPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { GardenPlantsHubPage } from './pages/GardenPlantsHubPage';
import { PillarTopicPage } from './pages/PillarTopicPage';
import { RegionalSupplyPage } from './pages/RegionalSupplyPage';
import { HtmlSitemapPage } from './pages/HtmlSitemapPage';
import { ContactPage } from './pages/ContactPage';

import {
  PLANT_CATEGORIES,
  PLANT_SPECIES,
  BUYER_INDUSTRIES,
  CITY_LOCATIONS,
  STATE_LOCATIONS,
  SERVICES,
  BLOG_POSTS,
  PILLAR_TOPICS,
  REGIONAL_MATRIX_ROUTES,
  NURSERY_CONTACT,
} from './data/nurseryData';
import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';

function AppContent() {
  const { currentPath, navigate } = useRouter();
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [preselectedTopic, setPreselectedTopic] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (currentPath === '/sri-gopala-krishna-nursery/') {
      navigate('/gopala-krishna-nursery/', { replace: true });
    }
  }, [currentPath, navigate]);

  const handleOpenQuoteModal = (topic?: string) => {
    setPreselectedTopic(topic);
    setQuoteModalOpen(true);
  };

  const renderCurrentRoute = () => {
    if (currentPath === '/') {
      return <HomePage onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    if (currentPath === '/about/') {
      return <AboutPage onOpenQuoteModal={() => handleOpenQuoteModal()} />;
    }

    if (currentPath === '/contact/') {
      return <ContactPage />;
    }

    if (currentPath === '/plant-catalogue/') {
      return <PlantCataloguePage onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    if (currentPath === '/plant-categories/') {
      return <CategoriesDirectoryPage onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    if (currentPath === '/garden-plants/') {
      return <GardenPlantsHubPage onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    const matchedPillarTopic = PILLAR_TOPICS.find(
      (t) =>
        t.path === currentPath ||
        (t.slug === 'gopala-krishna-nursery' && currentPath === '/sri-gopala-krishna-nursery/')
    );
    if (matchedPillarTopic) {
      return <PillarTopicPage topic={matchedPillarTopic} onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    const matchedRegional = REGIONAL_MATRIX_ROUTES.find((r) => r.path === currentPath);
    if (matchedRegional) {
      const matchedRegionalCity = CITY_LOCATIONS.find((c) => c.slug === matchedRegional.citySlug);
      if (matchedRegionalCity) {
        return (
          <RegionalSupplyPage
            category={matchedRegional.category}
            cityData={matchedRegionalCity}
            routePath={matchedRegional.path}
            onOpenQuoteModal={handleOpenQuoteModal}
          />
        );
      }
    }

    if (currentPath === '/services/') {
      return <ServicesDirectoryPage onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    const matchedService = SERVICES.find((s) => s.path === currentPath);
    if (matchedService) {
      return <ServiceDetailPage service={matchedService} onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    if (currentPath.startsWith('/plants/')) {
      const slug = currentPath.replace(/^\/plants\//, '').replace(/\/$/, '');
      const matchedSpecies = PLANT_SPECIES.find((p) => p.slug === slug);
      if (matchedSpecies) {
        return <PlantDetailPage species={matchedSpecies} onOpenQuoteModal={handleOpenQuoteModal} />;
      }
    }

    if (currentPath === '/sitemap/') {
      return <HtmlSitemapPage />;
    }

    if (currentPath === '/wholesale-plant-nursery-india/') {
      return <WholesaleNurseryIndiaPage onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    if (currentPath === '/wholesale-price-list/') {
      return <WholesalePriceListPage onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    if (currentPath === '/wholesale-plants-india/') {
      return <WholesalePillarPage onOpenQuoteModal={() => handleOpenQuoteModal()} />;
    }

    if (currentPath === '/wholesale-plant-supplier-india/') {
      return <WholesaleSupplierPage onOpenQuoteModal={() => handleOpenQuoteModal()} />;
    }

    const matchedCategory = PLANT_CATEGORIES.find(
      (cat) =>
        `/${cat.slug}/` === currentPath ||
        (cat.slug === 'wholesale-palm-plants' && currentPath === '/wholesale-palm-trees/')
    );
    if (matchedCategory) {
      return <CategoryDetailPage category={matchedCategory} onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    const matchedIndustry = BUYER_INDUSTRIES.find(
      (ind) => ind.path === currentPath || `/${ind.slug}/` === currentPath
    );
    if (matchedIndustry) {
      return <IndustryDetailPage data={matchedIndustry} onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    if (currentPath === '/locations/') {
      return <LocationsDirectoryPage onOpenQuoteModal={() => handleOpenQuoteModal()} />;
    }

    const matchedState = STATE_LOCATIONS.find((s) => s.path === currentPath);
    if (matchedState) {
      return <StateLocationPage stateData={matchedState} onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    const matchedCity = CITY_LOCATIONS.find((city) => city.path === currentPath);
    if (matchedCity) {
      return <CityLocationPage cityData={matchedCity} onOpenQuoteModal={handleOpenQuoteModal} />;
    }

    if (currentPath === '/blog/') {
      return <BlogListingPage />;
    }

    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace(/^\/blog\//, '').replace(/\/$/, '');
      const matchedPost = BLOG_POSTS.find((p) => p.slug === slug);
      if (matchedPost) {
        return <BlogDetailPage post={matchedPost} onOpenQuoteModal={handleOpenQuoteModal} />;
      }
    }

    return (
      <>
        <SeoHead
          title="Page Not Found | Gopala Krishna Nursery — Kadiyam Plants Nursery"
          description="The requested page could not be found. Browse our wholesale plant catalogue, categories, and city nursery supply pages."
          canonicalPath={currentPath}
          noIndex={true}
        />
        <div className="pt-28 pb-24 text-center px-4 max-w-xl mx-auto space-y-4">
          <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[#122B22]">
            Page Not Found
          </h1>
          <p className="text-sm text-[#515E55]">
            The page you requested could not be located. Explore our wholesale plant categories, Visakhapatnam &amp; Srikakulam supply pages, or return to the homepage.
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
      </>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C241E]">
      <Navbar onOpenQuoteModal={handleOpenQuoteModal} />

      <main className="flex-1">{renderCurrentRoute()}</main>

      <Footer onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Left-Edge Sticky Social Media Side Boxes Across All Pages */}
      <SocialSideDock />

      {/* Floating Quick-Contact Action Stack (Phone & WhatsApp) */}
      <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5">
        <a
          href={`tel:${NURSERY_CONTACT.primaryPhone}`}
          aria-label="Call Gopala Krishna Nursery"
          title={`Call Kadiyam Nursery (${NURSERY_CONTACT.primaryPhoneDisplay})`}
          className="w-12 h-12 rounded-full bg-[#122B22] hover:bg-[#1E4033] text-[#FAF8F4] shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-105 border-2 border-[#FAF8F4]"
        >
          <Phone className="w-5 h-5" />
        </a>
        <a
          href={NURSERY_CONTACT.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Direct WhatsApp Enquiry to Gopala Krishna Nursery"
          title={`Chat with Kadiyam Nursery on WhatsApp (${NURSERY_CONTACT.whatsappPhone})`}
          className="w-12 h-12 rounded-full bg-[#1B5E20] hover:bg-[#144A18] text-white shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-105 border-2 border-[#FAF8F4]"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>

      <WholesaleQuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        preselectedServiceName={preselectedTopic}
      />
    </div>
  );
}

export interface AppProps {
  initialPath?: string;
  initialSearch?: string;
  onCollectSeo?: (meta: ResolvedSeoMeta) => void;
}

export default function App({ initialPath, initialSearch, onCollectSeo }: AppProps = {}) {
  return (
    <SeoProvider onCollectSeo={onCollectSeo}>
      <RouterProvider initialPath={initialPath} initialSearch={initialSearch}>
        <AppContent />
      </RouterProvider>
    </SeoProvider>
  );
}
