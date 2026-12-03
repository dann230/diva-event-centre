import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ArrowRight} from 'lucide-react';
import {VENUE_INFO} from '../data/venueData';
import type {PageRoute} from '../types/venue';
import {ScrollProgressBar} from './MotionPrimitives';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const PRIMARY_NAV: {route: PageRoute; label: string}[] = [
  {route: 'home', label: 'Home'},
  {route: 'spaces', label: 'Spaces'},
  {route: 'gallery', label: 'Gallery'},
  {route: 'events-facilities', label: 'Facilities'},
  {route: 'contact', label: 'Contact'},
];

const MOBILE_ALL_ROUTES: {route: PageRoute; label: string}[] = [
  {route: 'home', label: 'Home'},
  {route: 'about', label: 'About Us'},
  {route: 'spaces', label: 'Our Event Spaces'},
  {route: 'gallery', label: 'Gallery'},
  {route: 'events-facilities', label: 'Events & Facilities'},
  {route: 'reviews', label: 'Reviews & Testimonials'},
  {route: 'contact', label: 'Contact Us'},
  {route: 'book-tour', label: 'Book a Tour / Enquiry'},
];

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Header({currentPage, onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileMenuOpen]);

  const handleNav = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E5DFD3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#/home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="font-serif text-2xl md:text-[26px] font-medium tracking-tight text-[#1B1A18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F7E49]"
        >
          {VENUE_INFO.name}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {PRIMARY_NAV.map((item) => {
            const isActive = currentPage === item.route;
            return (
              <a
                key={item.route}
                href={`#/${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative text-sm font-medium tracking-wide whitespace-nowrap shrink-0 pb-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F7E49] ${
                  isActive
                    ? 'text-[#1B1A18]'
                    : 'text-[#68635B] hover:text-[#1B1A18]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{duration: 0.25, ease: LUXURY_EASE}}
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#9F7E49]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action CTA + smooth animated hamburger button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('book-tour')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-wider uppercase bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F7E49]"
          >
            Book a Tour
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="md:hidden inline-flex flex-col items-center justify-center w-11 h-11 text-[#1B1A18] border border-[#E5DFD3] bg-[#FAF8F4] hover:border-[#9F7E49] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F7E49]"
          >
            <span className="sr-only">Menu</span>
            <div className="w-5 h-4 relative flex flex-col justify-between">
              <motion.span
                animate={
                  mobileMenuOpen
                    ? {rotate: 45, y: 7}
                    : {rotate: 0, y: 0}
                }
                transition={{duration: 0.25, ease: LUXURY_EASE}}
                className="block h-[1.5px] w-full bg-[#1B1A18] origin-center"
              />
              <motion.span
                animate={mobileMenuOpen ? {opacity: 0, scaleX: 0} : {opacity: 1, scaleX: 1}}
                transition={{duration: 0.18}}
                className="block h-[1.5px] w-full bg-[#1B1A18]"
              />
              <motion.span
                animate={
                  mobileMenuOpen
                    ? {rotate: -45, y: -7}
                    : {rotate: 0, y: 0}
                }
                transition={{duration: 0.25, ease: LUXURY_EASE}}
                className="block h-[1.5px] w-full bg-[#1B1A18] origin-center"
              />
            </div>
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <ScrollProgressBar />

      {/* Smooth Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={
              shouldReduceMotion
                ? {opacity: 1}
                : {opacity: 0, y: -12}
            }
            animate={{opacity: 1, y: 0}}
            exit={
              shouldReduceMotion
                ? {opacity: 0}
                : {opacity: 0, y: -10}
            }
            transition={{duration: 0.3, ease: LUXURY_EASE}}
            className="md:hidden absolute left-0 right-0 top-full bg-[#FAF8F4] border-b border-[#E5DFD3] shadow-xl px-5 py-6 max-h-[82vh] overflow-y-auto"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col divide-y divide-[#E5DFD3]"
            >
              {MOBILE_ALL_ROUTES.map((item, idx) => {
                const isActive = currentPage === item.route;
                return (
                  <motion.a
                    key={item.route}
                    href={`#/${item.route}`}
                    initial={
                      shouldReduceMotion
                        ? {opacity: 1}
                        : {opacity: 0, x: -10}
                    }
                    animate={{opacity: 1, x: 0}}
                    transition={{
                      duration: 0.25,
                      delay: shouldReduceMotion ? 0 : idx * 0.035,
                      ease: LUXURY_EASE,
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.route);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`py-3.5 flex items-center justify-between text-base font-medium transition-colors ${
                      isActive ? 'text-[#7A5E31]' : 'text-[#1B1A18]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      className={`w-4 h-4 ${
                        isActive ? 'text-[#7A5E31]' : 'text-[#9A9388]'
                      }`}
                    />
                  </motion.a>
                );
              })}
            </nav>

            <div className="pt-5 mt-2 border-t border-[#E5DFD3]">
              <button
                type="button"
                onClick={() => handleNav('book-tour')}
                className="w-full py-3.5 text-xs font-semibold tracking-widest uppercase bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] transition-colors cursor-pointer"
              >
                Book a Private Tour
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
