import {useMemo, useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {Maximize2} from 'lucide-react';
import {GALLERY_ITEMS} from '../data/venueData';
import type {GalleryItem} from '../types/venue';
import {LightboxModal} from './LightboxModal';
import {VenueImage} from './VenueImage';

interface GalleryGridProps {
  limit?: number;
  onBookTour: () => void;
}

const CATEGORIES: ('All' | GalleryItem['category'])[] = [
  'All',
  'Event Halls',
  'Stage & Decor',
  'Seating & Tables',
  'Corporate & Seminars',
  'Exterior & Parking',
];

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function GalleryGrid({limit, onBookTour}: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
    return typeof limit === 'number' ? base.slice(0, limit) : base;
  }, [selectedCategory, limit]);

  return (
    <div className="space-y-8">
      {/* Interactive Category Filter Controls */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-[#E5DFD3] pb-5"
        role="tablist"
        aria-label="Gallery category filter"
      >
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-[#1B1A18] text-[#FAF8F4]'
                  : 'bg-[#F3ECE1] text-[#68635B] hover:text-[#1B1A18] hover:bg-[#EAE0D0]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, idx) => {
          const isFeaturedLead = idx === 0 && filteredItems.length >= 4;
          return (
            <motion.button
              key={item.id}
              type="button"
              initial={shouldReduceMotion ? false : {opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.1}}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : Math.min(idx * 0.05, 0.25),
                ease: LUXURY_EASE,
              }}
              onClick={() => setLightboxIndex(idx)}
              className={`group text-left bg-[#FAF8F4] border border-[#E5DFD3] hover:border-[#9F7E49] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F7E49] ${
                isFeaturedLead ? 'md:col-span-2' : ''
              }`}
            >
              <div className="relative overflow-hidden">
                <VenueImage
                  src={item.imageUrl}
                  alt={item.title}
                  title={item.title}
                  captionNote={item.sourceLabel}
                  aspectClass={
                    isFeaturedLead ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }
                />
                <div className="absolute top-3 right-3 w-9 h-9 bg-[#1B1A18]/80 text-[#FAF8F4] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              <div className="p-5 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-[#68635B]">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.sourceLabel}</span>
                </div>
                <h3 className="font-serif text-xl text-[#1B1A18] group-hover:text-[#7A5E31] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#68635B] line-clamp-2">
                  {item.description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <LightboxModal
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(index) => setLightboxIndex(index)}
        onBookTour={onBookTour}
      />
    </div>
  );
}
