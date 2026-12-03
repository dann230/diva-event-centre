import {useRef} from 'react';
import {
  ArrowRight,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import {EnquiryForm} from '../components/EnquiryForm';
import {GalleryGrid} from '../components/GalleryGrid';
import {HeroShowcase} from '../components/HeroShowcase';
import {RevealBlock} from '../components/MotionPrimitives';
import {VenueImage} from '../components/VenueImage';
import {VenueLocationMap} from '../components/VenueLocationMap';
import {
  EVENT_CATEGORIES,
  EVENT_SPACES,
  PUBLIC_REVIEW_THEMES,
  VENUE_IMAGES,
  VENUE_INFO,
  VERIFIED_FACILITIES,
} from '../data/venueData';
import type {PageRoute} from '../types/venue';

interface HomePageProps {
  onNavigate: (page: PageRoute, preselectedSpace?: string) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  const discoverRef = useRef<HTMLElement | null>(null);

  const whatsappUrl = `https://wa.me/${VENUE_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Diva Event Centre, I would like to book a venue tour / enquire about an upcoming event.'
  )}`;

  const scrollToDiscover = () => {
    discoverRef.current?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <div>
      {/* 1. AUTO-SLIDING HERO SHOWCASE & COUNTING METRICS */}
      <HeroShowcase onNavigate={onNavigate} onExploreClick={scrollToDiscover} />

      {/* 2. DISCOVER OUR VENUE */}
      <section ref={discoverRef} className="py-20 md:py-28 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <RevealBlock className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
                  Discover Our Venue
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#1B1A18] leading-[1.12]">
                  Serene Architectural Grounds Built for Landmark Gatherings
                </h2>
                <p className="text-base text-[#2E2C28] leading-relaxed">
                  Positioned directly along KM 31, Lekki-Epe Expressway in Ajah,
                  Diva Event Centre combines spacious multi-hall architecture with
                  the dependable infrastructure Lagos hosts rely on—heavy-duty
                  air conditioning, uninterrupted standby power, expansive secured
                  parking, and private celebrant changing suites.
                </p>
                <p className="text-base text-[#68635B] leading-relaxed">
                  Whether welcoming 50 executives for a focused board seminar or
                  1,000+ wedding guests for an evening banquet, every square metre
                  is maintained for calm arrival, effortless flow, and timeless
                  presentation.
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5DFD3] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#68635B]">
                    Venue Location
                  </p>
                  <p className="text-sm font-medium text-[#1B1A18] mt-0.5">
                    {VENUE_INFO.shortAddress}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1B1A18] border-b border-[#9F7E49] pb-1 hover:text-[#7A5E31] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Read About Diva Event Centre
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.12} className="lg:col-span-6">
              <div className="h-full flex flex-col">
                <VenueImage
                  src={VENUE_IMAGES.exteriorFacade}
                  alt="Diva Event Centre evening exterior and paved parking forecourt concept"
                  title="Exterior Pavilion & Forecourt"
                  aspectClass="aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[420px]"
                  className="border border-[#E5DFD3]"
                />
                <p className="mt-2.5 text-xs text-[#68635B]">
                  Architectural concept preview of exterior grounds · Official daytime
                  venue photography can be updated in venue configuration.
                </p>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 3. FEATURED EVENT SPACES */}
      <section className="py-20 md:py-28 bg-[#F3ECE1] border-y border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
                Our Event Spaces
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#1B1A18] leading-tight">
                Four Distinct Settings Scaled to Your Guest List
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('spaces')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-wider uppercase border border-[#1B1A18] text-[#1B1A18] hover:bg-[#1B1A18] hover:text-[#FAF8F4] transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap shrink-0"
            >
              Compare All Spaces
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EVENT_SPACES.map((space, idx) => (
              <RevealBlock key={space.id} delay={idx * 0.08}>
                <article className="h-full bg-[#FAF8F4] border border-[#E5DFD3] hover:border-[#9F7E49] transition-colors flex flex-col justify-between group">
                  <div>
                    <VenueImage
                      src={space.imageUrl}
                      alt={`${space.name} — ${space.subtitle}`}
                      title={space.name}
                      captionNote={space.imageNote}
                      aspectClass="aspect-[16/10]"
                    />

                    <div className="p-6 sm:p-8 space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#68635B] tabular-nums">
                        <span className="text-[#7A5E31] font-medium">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{space.banquetCapacity}</span>
                        <span aria-hidden="true">·</span>
                        <span>{space.theaterCapacity}</span>
                      </div>

                      <div>
                        <h3 className="font-serif text-2xl sm:text-3xl text-[#1B1A18]">
                          {space.name}
                        </h3>
                        <p className="text-xs tracking-wide uppercase text-[#68635B] mt-1">
                          {space.subtitle}
                        </p>
                      </div>

                      <p className="text-sm text-[#2E2C28] leading-relaxed">
                        {space.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-[#E5DFD3] flex items-center justify-between gap-4">
                    <span className="text-xs text-[#68635B] truncate">
                      Ideal for {space.idealFor[0]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('book-tour', space.name)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B1A18] hover:text-[#7A5E31] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Enquire
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VERIFIED FACILITIES & OCCASIONS */}
      <section className="py-20 md:py-28 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <RevealBlock className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
                Events & Facilities
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#1B1A18] leading-tight">
                Essential Infrastructure Included for Smooth Execution
              </h2>
              <p className="text-base text-[#68635B] leading-relaxed">
                Every verified amenity is maintained to protect guest comfort
                and technical reliability from arrival to final departure.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('events-facilities')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1B1A18] border-b border-[#9F7E49] pb-1 hover:text-[#7A5E31] transition-colors cursor-pointer"
                >
                  View All Facilities & Occasions
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </RevealBlock>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {VERIFIED_FACILITIES.slice(0, 6).map((item, i) => (
                <RevealBlock
                  key={item.id}
                  delay={i * 0.05}
                  className="pb-5 border-b border-[#E5DFD3] space-y-1.5"
                >
                  <p className="text-xs text-[#7A5E31] tabular-nums">
                    {String(i + 1).padStart(2, '0')} · {item.category}
                  </p>
                  <h3 className="font-serif text-xl text-[#1B1A18]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#68635B] leading-relaxed">
                    {item.detail}
                  </p>
                </RevealBlock>
              ))}
            </div>
          </div>

          {/* Occasion Strip */}
          <RevealBlock className="bg-[#1B1A18] text-[#FAF8F4] p-8 sm:p-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/12">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#C6A873]">
                  Celebrations & Gatherings
                </p>
                <h3 className="font-serif text-2xl sm:text-4xl text-[#FAF8F4] mt-1">
                  Tailored for Every Milestone Occasion
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('events-facilities')}
                className="text-xs uppercase tracking-wider text-[#C6A873] hover:text-[#FAF8F4] transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap shrink-0"
              >
                Explore Event Types →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
              {EVENT_CATEGORIES.slice(0, 4).map((cat) => (
                <div key={cat.id} className="space-y-2">
                  <h4 className="font-serif text-xl text-[#FAF8F4]">
                    {cat.title}
                  </h4>
                  <p className="text-xs text-[#C6A873]">{cat.recommendedSpace}</p>
                  <p className="text-sm text-[#D5CFC4] leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 5. PHOTO GALLERY PREVIEW */}
      <section className="py-20 md:py-28 bg-[#F3ECE1] border-y border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
                Visual Showcase
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#1B1A18] leading-tight">
                Halls, Stagecraft & Banquet Architecture
              </h2>
              <p className="text-sm text-[#68635B]">
                Select any category to filter or click any frame to inspect in
                fullscreen lightbox view. Concept previews are clearly marked
                pending official venue photography upload.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-wider uppercase border border-[#1B1A18] text-[#1B1A18] hover:bg-[#1B1A18] hover:text-[#FAF8F4] transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap shrink-0"
            >
              Open Full Gallery
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </RevealBlock>

          <RevealBlock delay={0.08}>
            <GalleryGrid limit={5} onBookTour={() => onNavigate('book-tour')} />
          </RevealBlock>
        </div>
      </section>

      {/* 6. TRUST, GOOGLE REVIEWS & VERIFIED FEEDBACK HIGHLIGHTS */}
      <section className="py-20 md:py-28 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
                Public Reputation & Feedback
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#1B1A18] leading-tight">
                Verified Guest Highlights & Google Maps Listing
              </h2>
              <p className="text-base text-[#68635B] leading-relaxed">
                We uphold complete transparency—presenting only verified
                public listing ratings and recurring guest themes rather than
                invented testimonials.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-[#F3ECE1] border border-[#E5DFD3]">
                <Star className="w-4 h-4 text-[#9F7E49] fill-[#9F7E49]" />
                <span className="text-sm font-semibold text-[#1B1A18] tabular-nums">
                  {VENUE_INFO.publicRating} / {VENUE_INFO.publicRatingScale}
                </span>
                <span className="text-xs text-[#68635B]">
                  Public Directory Rating
                </span>
              </div>

              <a
                href={VENUE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-wider uppercase bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] transition-colors whitespace-nowrap shrink-0"
              >
                View Live Google Reviews
                <ExternalLink className="w-3.5 h-3.5 text-[#C6A873]" />
              </a>
            </div>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PUBLIC_REVIEW_THEMES.map((item, idx) => (
              <RevealBlock key={item.id} delay={idx * 0.06}>
                <div className="h-full p-6 bg-[#F3ECE1]/60 border border-[#E5DFD3] flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <h3 className="font-serif text-xl text-[#1B1A18]">
                      {item.theme}
                    </h3>
                    <p className="text-sm text-[#2E2C28] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <p className="text-xs text-[#68635B] pt-3 border-t border-[#E5DFD3]">
                    {item.sourceAttribution}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-[#68635B]">
              {VENUE_INFO.publicRatingNote}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('reviews')}
              className="text-xs font-semibold uppercase tracking-wider text-[#7A5E31] hover:text-[#1B1A18] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Read Reviews & Submit Feedback →
            </button>
          </div>
        </div>
      </section>

      {/* 7. CONTACT, INTERACTIVE GOOGLE MAP & BOOKING SECTION */}
      <section className="py-20 md:py-28 bg-[#F3ECE1] border-t border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <RevealBlock className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
                  Reservations & Inspections
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#1B1A18] leading-tight">
                  Reserve Your Event Date or Private Venue Tour
                </h2>
                <p className="text-base text-[#2E2C28] leading-relaxed">
                  Share your event date, expected guest count, and preferred
                  hall. Our venue team will confirm date availability and
                  coordinate a guided inspection at KM 31, Lekki-Epe Expressway.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#D9D0C1] text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#7A5E31] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#1B1A18]">Address</p>
                    <p className="text-[#68635B]">{VENUE_INFO.fullAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#7A5E31] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#1B1A18]">Telephone</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[#68635B] tabular-nums">
                      <a
                        href={`tel:${VENUE_INFO.primaryPhone.replace(/\s+/g, '')}`}
                        className="hover:text-[#1B1A18] underline underline-offset-4"
                      >
                        {VENUE_INFO.primaryPhone}
                      </a>
                      <a
                        href={`tel:${VENUE_INFO.secondaryPhone.replace(/\s+/g, '')}`}
                        className="hover:text-[#1B1A18] underline underline-offset-4"
                      >
                        {VENUE_INFO.secondaryPhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#7A5E31] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#1B1A18]">Email</p>
                    <a
                      href={`mailto:${VENUE_INFO.email}`}
                      className="text-[#68635B] hover:text-[#1B1A18] underline underline-offset-4"
                    >
                      {VENUE_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium tracking-wider uppercase bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A873]" />
                  WhatsApp Concierge
                </a>
                <a
                  href={VENUE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium tracking-wider uppercase border border-[#1B1A18] text-[#1B1A18] hover:bg-[#FAF8F4] transition-colors whitespace-nowrap shrink-0"
                >
                  Directions on Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-7">
              <EnquiryForm compact />
            </RevealBlock>
          </div>

          {/* Embedded Google Map */}
          <RevealBlock className="space-y-4 pt-6 border-t border-[#D9D0C1]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
                  Interactive Location Map
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1B1A18]">
                  Find Diva Event Centre on the Lekki-Epe Expressway
                </h3>
              </div>
              <p className="text-xs text-[#68635B]">{VENUE_INFO.shortAddress}</p>
            </div>

            <VenueLocationMap />
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
