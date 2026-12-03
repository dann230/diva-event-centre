import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {PAGE_METADATA} from './data/venueData';
import {AboutPage} from './pages/AboutPage';
import {BookTourPage} from './pages/BookTourPage';
import {ContactPage} from './pages/ContactPage';
import {EventsFacilitiesPage} from './pages/EventsFacilitiesPage';
import {GalleryPage} from './pages/GalleryPage';
import {HomePage} from './pages/HomePage';
import {ReviewsPage} from './pages/ReviewsPage';
import {SpacesPage} from './pages/SpacesPage';
import type {PageRoute} from './types/venue';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'about',
  'spaces',
  'gallery',
  'events-facilities',
  'reviews',
  'contact',
  'book-tour',
];

function parseRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').trim() as PageRoute;
  return VALID_ROUTES.includes(raw) ? raw : 'home';
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(parseRouteFromHash);
  const [preselectedSpace, setPreselectedSpace] = useState<string>('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parseRouteFromHash());
    };
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    const meta = PAGE_METADATA[currentPage];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentPage]);

  const navigate = (page: PageRoute, spaceName?: string) => {
    if (spaceName !== undefined) {
      setPreselectedSpace(spaceName);
    } else if (page !== 'book-tour') {
      setPreselectedSpace('');
    }
    setCurrentPage(page);
    window.location.hash = `#/${page}`;
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1B1A18]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header currentPage={currentPage} onNavigate={(p) => navigate(p)} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={shouldReduceMotion ? false : {opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            exit={shouldReduceMotion ? {opacity: 1} : {opacity: 0, y: -6}}
            transition={{duration: 0.25, ease: LUXURY_EASE}}
          >
            {currentPage === 'home' && <HomePage onNavigate={navigate} />}
            {currentPage === 'about' && (
              <AboutPage onNavigate={(p) => navigate(p)} />
            )}
            {currentPage === 'spaces' && <SpacesPage onNavigate={navigate} />}
            {currentPage === 'gallery' && (
              <GalleryPage onNavigate={(p) => navigate(p)} />
            )}
            {currentPage === 'events-facilities' && (
              <EventsFacilitiesPage onNavigate={(p) => navigate(p)} />
            )}
            {currentPage === 'reviews' && (
              <ReviewsPage onNavigate={(p) => navigate(p)} />
            )}
            {currentPage === 'contact' && <ContactPage />}
            {currentPage === 'book-tour' && (
              <BookTourPage preselectedSpace={preselectedSpace} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={(p) => navigate(p)} />
    </div>
  );
}
