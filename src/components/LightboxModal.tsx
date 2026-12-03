import {useEffect} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import type {GalleryItem} from '../types/venue';
import {VenueImage} from './VenueImage';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  onBookTour: () => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
  onBookTour,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  if (activeIndex === null || !items[activeIndex]) {
    return null;
  }

  const activeItem = items[activeIndex];
  const prevIndex = (activeIndex - 1 + items.length) % items.length;
  const nextIndex = (activeIndex + 1) % items.length;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#141311]/95 flex flex-col justify-between p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 text-[#FAF8F4]">
        <div className="flex items-center gap-3 text-xs tracking-widest uppercase text-[#C6A873]">
          <span className="tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(items.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[#D5CFC4]">{activeItem.category}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex items-center justify-center w-11 h-11 border border-white/20 text-[#FAF8F4] hover:border-[#C6A873] hover:text-[#C6A873] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Media Frame */}
      <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
        <button
          type="button"
          onClick={() => onSelectIndex(prevIndex)}
          aria-label="Previous image"
          className="hidden sm:inline-flex items-center justify-center w-12 h-12 mr-4 border border-white/20 text-[#FAF8F4] hover:border-[#C6A873] hover:text-[#C6A873] transition-colors shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="w-full max-w-4xl max-h-[70vh] flex items-center justify-center">
          <VenueImage
            src={activeItem.imageUrl}
            alt={activeItem.title}
            title={activeItem.title}
            captionNote={activeItem.description}
            aspectClass="w-full max-h-[68vh] aspect-[16/10]"
            className="w-full shadow-2xl border border-white/10"
            priority
          />
        </div>

        <button
          type="button"
          onClick={() => onSelectIndex(nextIndex)}
          aria-label="Next image"
          className="hidden sm:inline-flex items-center justify-center w-12 h-12 ml-4 border border-white/20 text-[#FAF8F4] hover:border-[#C6A873] hover:text-[#C6A873] transition-colors shrink-0 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Caption & Actions */}
      <div className="max-w-4xl mx-auto w-full border-t border-white/15 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-serif text-xl sm:text-2xl text-[#FAF8F4]">
            {activeItem.title}
          </h3>
          <p className="text-sm text-[#D5CFC4]">{activeItem.description}</p>
          <p className="text-xs text-[#C6A873]">{activeItem.sourceLabel}</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="flex sm:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectIndex(prevIndex)}
              aria-label="Previous image"
              className="w-11 h-11 flex items-center justify-center border border-white/20 text-[#FAF8F4]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onSelectIndex(nextIndex)}
              aria-label="Next image"
              className="w-11 h-11 flex items-center justify-center border border-white/20 text-[#FAF8F4]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookTour();
            }}
            className="px-5 py-2.5 text-xs font-medium tracking-wider uppercase bg-[#C6A873] text-[#1B1A18] hover:bg-[#D5BA8A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Book a Tour
          </button>
        </div>
      </div>
    </div>
  );
}
