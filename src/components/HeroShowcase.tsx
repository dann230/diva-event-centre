import {useEffect, useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {ArrowDown, ArrowRight, Calendar} from 'lucide-react';
import {VENUE_IMAGES, VENUE_INFO} from '../data/venueData';
import type {PageRoute} from '../types/venue';
import {CountUpMetric} from './MotionPrimitives';

interface HeroShowcaseProps {
  onNavigate: (page: PageRoute) => void;
  onExploreClick: () => void;
}

const HERO_SLIDES = [
  {
    id: 'grand-hall',
    src: VENUE_IMAGES.heroGrandHall,
    alt: 'Grand Multipurpose Hall prepared for a luxury banquet reception',
    caption: '01 · Grand Multipurpose Hall (Up to 1,000 Banquet / 1,700 Theater)',
  },
  {
    id: 'stage-decor',
    src: VENUE_IMAGES.stageDecor,
    alt: 'Elevated wedding and ceremony stage with ivory drapery and floral runner',
    caption: '02 · Elevated Stage & Custom Ceremony Lighting',
  },
  {
    id: 'secondary-hall',
    src: VENUE_IMAGES.secondaryHall,
    alt: 'Secondary Celebration Hall arranged for a 600-guest gala dinner',
    caption: '03 · Secondary Celebration Hall (Up to 600 Guests)',
  },
  {
    id: 'exterior-facade',
    src: VENUE_IMAGES.exteriorFacade,
    alt: 'Diva Event Centre evening exterior pavilion and secured guest parking',
    caption: '04 · KM 31 Lekki-Epe Expressway Arrival Forecourt & Secured Parking',
  },
  {
    id: 'table-detail',
    src: VENUE_IMAGES.tableDetail,
    alt: 'Luxury champagne and ivory banquet place setting under warm candlelight',
    caption: '05 · Formal Banquet Table Styling & Guest Hospitality',
  },
] as const;

const SLIDE_INTERVAL_MS = 5500;
const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroShowcase({onNavigate, onExploreClick}: HeroShowcaseProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  return (
    <section
      ref={heroRef}
      className="relative bg-[#1B1A18] text-[#FAF8F4] overflow-hidden"
    >
      <div className="relative min-h-[620px] lg:min-h-[720px] flex items-end">
        {/* Auto-Sliding Parallax Background Photography */}
        <motion.div
          style={shouldReduceMotion ? undefined : {y: bgParallaxY}}
          className="absolute inset-0 will-change-transform"
        >
          <AnimatePresence mode="sync">
            <motion.div
              key={HERO_SLIDES[activeSlide].id}
              initial={{opacity: 0, scale: shouldReduceMotion ? 1 : 1.06}}
              animate={{opacity: 1, scale: 1}}
              exit={{opacity: 0}}
              transition={{
                opacity: {duration: 1.0, ease: 'easeOut'},
                scale: {duration: 6.2, ease: 'easeOut'},
              }}
              className="absolute inset-0"
            >
              <img
                src={HERO_SLIDES[activeSlide].src}
                alt={HERO_SLIDES[activeSlide].alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Measured contrast scrim >= 4.5:1 across all slides */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1B1A18] via-[#1B1A18]/65 to-[#1B1A18]/35 pointer-events-none"
            aria-hidden="true"
          />
        </motion.div>

        {/* Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-28 pb-12 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-6">
              <motion.p
                initial={shouldReduceMotion ? false : {opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.55, ease: LUXURY_EASE}}
                className="text-xs sm:text-sm tracking-widest uppercase text-[#C6A873]"
              >
                {VENUE_INFO.shortAddress}
              </motion.p>

              <motion.h1
                initial={shouldReduceMotion ? false : {opacity: 0, y: 18}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.7, delay: 0.08, ease: LUXURY_EASE}}
                className="font-serif font-normal text-[#FAF8F4] leading-[1.05] tracking-tight"
                style={{fontSize: 'clamp(2.5rem, 5vw, 4.4rem)'}}
              >
                Where Unforgettable Moments Come to Life.
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? false : {opacity: 0, y: 16}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.7, delay: 0.16, ease: LUXURY_EASE}}
                className="text-base sm:text-lg text-[#E5DFD3] leading-relaxed max-w-2xl"
              >
                Diva Event Centre offers refined, versatile halls along the
                Lekki-Epe Expressway in Ajah, Lagos—purpose-built for grand
                weddings, corporate summits, private celebrations, and milestone
                galas up to 1,700 guests.
              </motion.p>

              <motion.div
                initial={shouldReduceMotion ? false : {opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.65, delay: 0.24, ease: LUXURY_EASE}}
                className="flex flex-wrap items-center gap-5 pt-2"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('book-tour')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-semibold tracking-widest uppercase bg-[#C6A873] text-[#1B1A18] hover:bg-[#D7BA89] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-4 h-4" />
                  Book a Tour
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('spaces')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#FAF8F4] hover:text-[#C6A873] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Explore Event Spaces
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

            {/* Minimal Slide Dots & Scroll Cue */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end space-y-5">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Hero slide selector"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isCurrent = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={slide.alt}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-1.5 transition-all duration-300 cursor-pointer ${
                        isCurrent
                          ? 'w-7 bg-[#C6A873]'
                          : 'w-2.5 bg-white/35 hover:bg-white/60'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onExploreClick}
                className="hidden lg:inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D5CFC4] hover:text-[#C6A873] transition-colors cursor-pointer"
              >
                <span>Scroll to Explore</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Counting Numbers Strip (Full-Width Row Below Hero Split) */}
      <div className="relative z-10 border-t border-white/12 bg-[#161513]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/12">
          <div className="py-6 pr-6">
            <p className="font-serif text-3xl sm:text-4xl text-[#FAF8F4]">
              <CountUpMetric target={1000} durationMs={1600} />
            </p>
            <p className="text-xs text-[#C6A873] mt-1 tracking-wide">
              Banquet Seating · Grand Hall
            </p>
          </div>
          <div className="py-6 px-0 sm:px-6 lg:px-8">
            <p className="font-serif text-3xl sm:text-4xl text-[#FAF8F4]">
              <CountUpMetric target={1700} durationMs={1750} />
            </p>
            <p className="text-xs text-[#C6A873] mt-1 tracking-wide">
              Theater Capacity · Grand Hall
            </p>
          </div>
          <div className="py-6 pr-6 lg:px-8">
            <p className="font-serif text-3xl sm:text-4xl text-[#FAF8F4]">
              <CountUpMetric target={600} durationMs={1450} />
            </p>
            <p className="text-xs text-[#C6A873] mt-1 tracking-wide">
              Guests · Secondary Celebration Hall
            </p>
          </div>
          <div className="py-6 px-0 sm:px-6 lg:pl-8">
            <p className="font-serif text-3xl sm:text-4xl text-[#FAF8F4] tabular-nums">
              <CountUpMetric target={4.3} decimals={1} durationMs={1400} /> / 5.0
            </p>
            <p className="text-xs text-[#C6A873] mt-1 tracking-wide">
              Public Directory Rating · Lagos
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
