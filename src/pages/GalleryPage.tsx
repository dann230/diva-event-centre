import {GalleryGrid} from '../components/GalleryGrid';
import type {PageRoute} from '../types/venue';

interface GalleryPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function GalleryPage({onNavigate}: GalleryPageProps) {
  return (
    <div className="bg-[#FAF8F4]">
      <section className="py-16 md:py-24 bg-[#1B1A18] text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium uppercase tracking-widest text-[#C6A873]">
            Venue Gallery
          </p>
          <h1
            className="font-serif font-normal text-[#FAF8F4] max-w-3xl leading-[1.08]"
            style={{fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)'}}
          >
            Explore Hall Proportions, Staging & Arrival Grounds
          </h1>
          <p className="text-base sm:text-lg text-[#D5CFC4] max-w-2xl leading-relaxed">
            Filter by venue area below or select any image to inspect full
            architectural details in the lightbox viewer.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="p-5 bg-[#F3ECE1] border border-[#E5DFD3] text-sm text-[#2E2C28] leading-relaxed">
            <strong className="font-semibold text-[#1B1A18]">
              Photography Transparency Note:
            </strong>{' '}
            Architectural renders below illustrate hall staging, banquet
            seating, and exterior layout possibilities without passing off
            unrelated stock photography as Diva Event Centre. Dedicated
            placeholder cards mark locations awaiting official photography
            uploads by venue management.
          </div>

          <GalleryGrid onBookTour={() => onNavigate('book-tour')} />
        </div>
      </section>
    </div>
  );
}
