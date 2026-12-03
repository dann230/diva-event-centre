import heroGrandHallImg from '../assets/images/hero_grand_hall_1796279682855.jpg';
import secondaryHallImg from '../assets/images/space_secondary_hall_1796279684794.jpg';
import conferenceSuiteImg from '../assets/images/space_conference_suite_1796279683990.jpg';
import stageDecorImg from '../assets/images/gallery_stage_decor_1796279683895.jpg';
import tableDetailImg from '../assets/images/gallery_table_detail_1796279684167.jpg';
import exteriorFacadeImg from '../assets/images/exterior_evening_facade_1796279685746.jpg';
import type {
  EventCategory,
  EventSpace,
  FacilityItem,
  GalleryItem,
  PageRoute,
  ReviewTheme,
  VerifiedTestimonialSlot,
} from '../types/venue';

/**
 * VENUE CONFIGURATION & VERIFIED PUBLIC DETAILS
 * ---------------------------------------------------------------------------
 * Update any contact details, official media URLs, or verified testimonials
 * in this central file. Unverified rates, awards, or reviews are intentionally
 * omitted to preserve full factual accuracy.
 */
export const VENUE_INFO = {
  name: 'Diva Event Centre',
  tagline: 'Where Unforgettable Moments Come to Life.',
  shortAddress: 'KM 31, Lekki-Epe Expressway, Ajah, Lagos',
  fullAddress: 'KM 31, Lekki-Epe Expressway, Ajah, Lagos State, Nigeria',
  corridorNote:
    'Positioned along the Lekki-Epe Expressway corridor in Ajah for direct access from Lekki Phase 1, Victoria Island, and Sangotedo.',
  primaryPhone: '+234 909 999 8602',
  secondaryPhone: '+234 706 572 6027',
  whatsappNumber: '2349099998602',
  email: 'divapartyenterprises@gmail.com',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Diva+Event+Centre+KM+31+Lekki-Epe+Expressway+Ajah+Lagos+Nigeria',
  publicRating: '4.3',
  publicRatingScale: '5.0',
  publicRatingNote:
    'Average public listing rating across Nigerian business and venue directories (live reviews available via Google Maps).',
  inspectionHours: 'Monday – Saturday · By Scheduled Appointment (9:00 AM – 6:00 PM)',
} as const;

export const PAGE_METADATA: Record<
  PageRoute,
  { title: string; description: string }
> = {
  home: {
    title: 'Diva Event Centre – Luxury Event Venue in Ajah, Lagos',
    description:
      'Where unforgettable moments come to life. Explore versatile halls up to 1,700 guests at Diva Event Centre, KM 31, Lekki-Epe Expressway, Ajah, Lagos.',
  },
  about: {
    title: 'About Us | Diva Event Centre, Ajah, Lagos',
    description:
      'Learn about Diva Event Centre in Ajah, Lagos—our versatile event spaces, serene grounds, accessibility, and commitment to seamless hospitality.',
  },
  spaces: {
    title: 'Our Event Spaces | Diva Event Centre, Lagos',
    description:
      'Compare our Grand Multipurpose Hall (up to 1,700 guests), Secondary Celebration Hall (up to 600 guests), Executive Conference Suite, and Outdoor Zone.',
  },
  gallery: {
    title: 'Photo Gallery | Diva Event Centre, Lagos',
    description:
      'Browse architectural previews and curated venue gallery spaces for halls, stage lighting, banquet seating, seminars, and exterior grounds.',
  },
  'events-facilities': {
    title: 'Events & Facilities | Diva Event Centre, Lagos',
    description:
      'Discover verified facilities at Diva Event Centre: climate control, standby power, stage, banquet seating, secured parking, and wheelchair access.',
  },
  reviews: {
    title: 'Reviews & Testimonials | Diva Event Centre, Lagos',
    description:
      'Read verified public directory highlights, guest feedback themes, and link directly to live Google Maps reviews for Diva Event Centre, Ajah.',
  },
  contact: {
    title: 'Contact Us | Diva Event Centre, Ajah, Lagos',
    description:
      'Reach Diva Event Centre at KM 31, Lekki-Epe Expressway, Ajah, Lagos by phone, WhatsApp, email, or directions via Google Maps.',
  },
  'book-tour': {
    title: 'Book a Tour & Make an Enquiry | Diva Event Centre, Lagos',
    description:
      'Schedule a private venue inspection or submit a date availability enquiry for your wedding, corporate event, or celebration in Ajah, Lagos.',
  },
};

/**
 * Resolves any asset path placed in `public/` against Vite's configured `BASE_URL`
 * (e.g. `/diva-event-centre/` on GitHub Pages or `/` in local dev).
 */
export function resolvePublicAssetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = relativePath.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

export const VENUE_IMAGES = {
  heroGrandHall: heroGrandHallImg,
  secondaryHall: secondaryHallImg,
  conferenceSuite: conferenceSuiteImg,
  stageDecor: stageDecorImg,
  tableDetail: tableDetailImg,
  exteriorFacade: exteriorFacadeImg,
} as const;

export const EVENT_SPACES: EventSpace[] = [
  {
    id: 'grand-multipurpose-hall',
    name: 'Grand Multipurpose Hall',
    subtitle: 'Flagship Main Marquee & Banquet Hall',
    banquetCapacity: 'Up to 1,000 guests',
    theaterCapacity: 'Up to 1,700 guests',
    idealFor: [
      'Grand Wedding Receptions',
      'Annual General Meetings',
      'Award Ceremonies & Galas',
      'Major Religious Conventions',
    ],
    description:
      'Our largest indoor venue designed for grand celebrations and high-capacity institutional gatherings. Features soaring ceiling clearance for bespoke floral and lighting rigging, a standard elevated stage setup, heavy-duty air conditioning, and clear sightlines across the main floor.',
    highlights: [
      'Up to 1,000 banquet / 1,700 theater seating',
      'Standard stage platform & architectural lighting',
      'Padded banquet chairs and round or rectangular tables available',
      'Direct access to celebrant changing rooms & guest restrooms',
    ],
    imageUrl: VENUE_IMAGES.heroGrandHall,
    imageNote: 'Architectural concept preview — replace with official Grand Hall photograph when uploaded.',
    isConceptPreview: true,
  },
  {
    id: 'secondary-celebration-hall',
    name: 'Secondary Celebration Hall',
    subtitle: 'Mid-Sized Reception & Banquet Room',
    banquetCapacity: 'Up to 600 guests',
    theaterCapacity: 'Flexible layout',
    idealFor: [
      'Intimate Weddings & Engagements',
      'Milestone Birthday Galas',
      'Corporate Dinners & Launches',
      'Thanksgiving Receptions',
    ],
    description:
      'Tailored for mid-sized celebrations that require warmth, presence, and refined flow without feeling oversized. Easily adapts between classic round-table banquets, cocktail receptions, and custom celebration floor plans.',
    highlights: [
      'Up to 600 guests capacity',
      'Dedicated climate control & uninterrupted power backup',
      'Flexible stage and dance-floor positioning',
      'Smooth proximity to indoor & outdoor catering zones',
    ],
    imageUrl: VENUE_IMAGES.secondaryHall,
    imageNote: 'Architectural concept preview — replace with official Secondary Hall photograph when uploaded.',
    isConceptPreview: true,
  },
  {
    id: 'conference-meeting-suite',
    name: 'Executive Conference Suite',
    subtitle: 'Conference Hall 2 & Seminar Room',
    banquetCapacity: 'Custom boardroom / workshop setup',
    theaterCapacity: 'Approx. 50 guests',
    idealFor: [
      'Corporate Seminars & Training',
      'Executive Board Retreats',
      'Workshops & Breakout Sessions',
      'Press Briefings',
    ],
    description:
      'A focused, quiet setting built for productive seminars, training days, and executive meetings along the Lekki-Epe business corridor. Configured cleanly for focused presentations and interactive group discussions.',
    highlights: [
      'Seats approximately 50 guests theater-style',
      'Acoustic privacy away from main celebration traffic',
      'Climate-controlled comfort with uninterrupted power',
      'Reserved on-site parking for delegates',
    ],
    imageUrl: VENUE_IMAGES.conferenceSuite,
    imageNote: 'Architectural concept preview — replace with official Conference Suite photograph when uploaded.',
    isConceptPreview: true,
  },
  {
    id: 'open-air-zone',
    name: 'Open-Air Terrace & Catering Zone',
    subtitle: 'Outdoor Reception & Culinary Support Grounds',
    banquetCapacity: 'Custom outdoor layout',
    theaterCapacity: 'Flexible open-air capacity',
    idealFor: [
      'Outdoor Cocktail Hours',
      'Catering & Grill Setups',
      'Garden-Style Social Gatherings',
      'Overflow Guest Lounging',
    ],
    description:
      'Designated open-air zones within our secured grounds accommodate outdoor catering logistics, pre-event cocktail receptions, and relaxed social evenings under the Lagos sky.',
    highlights: [
      'Dedicated space for live catering & culinary prep',
      'Integrated with internal & external secured parking',
      'Perimeter lighting and on-site security coverage',
      'Seamless link to main hall entrances',
    ],
    imageUrl: VENUE_IMAGES.exteriorFacade,
    imageNote: 'Architectural concept preview — replace with official exterior grounds photograph when uploaded.',
    isConceptPreview: true,
  },
];

export const VERIFIED_FACILITIES: FacilityItem[] = [
  {
    id: 'ac',
    title: 'Heavy-Duty Air Conditioning',
    category: 'Climate Comfort',
    detail:
      'High-capacity industrial cooling units engineered to keep guests comfortable even at full hall occupancy.',
  },
  {
    id: 'power',
    title: 'Uninterrupted Standby Power',
    category: 'Infrastructure',
    detail:
      'Dedicated heavy-duty standby generators ensuring continuous power for acoustics, stage lighting, and climate control.',
  },
  {
    id: 'stage-lighting',
    title: 'Stage Setup & Internal Lighting',
    category: 'Production',
    detail:
      'Standard elevated stage layout and integrated internal architectural lighting ready for custom event styling.',
  },
  {
    id: 'seating',
    title: 'Banquet Tables & Padded Chairs',
    category: 'Furnishings',
    detail:
      'Well-maintained padded banquet chairs and tables available to support both formal dining and theater seating.',
  },
  {
    id: 'parking',
    title: 'Expansive Secured Parking',
    category: 'Arrival & Logistics',
    detail:
      'Generous internal and external parking capacity designed to accommodate high-volume guest arrivals smoothly.',
  },
  {
    id: 'security',
    title: 'Professional On-Site Security',
    category: 'Guest Safety',
    detail:
      'Walled premises supported by trained security personnel overseeing entry gates, parking, and hall perimeter.',
  },
  {
    id: 'dressing-rooms',
    title: 'Changing & Dressing Suites',
    category: 'Hospitality',
    detail:
      'Private changing rooms reserved for brides, grooms, keynote speakers, performers, and VIP celebrants.',
  },
  {
    id: 'accessibility',
    title: 'Wheelchair Accessible Grounds',
    category: 'Accessibility',
    detail:
      'Accessible parking bays and step-friendly hall entryways welcoming guests of all mobility levels.',
  },
  {
    id: 'restrooms',
    title: 'Clean Guest Restrooms',
    category: 'Convenience',
    detail:
      'Well-maintained, attended restroom facilities sized to serve large banquets and corporate conferences comfortably.',
  },
];

export const EVENT_CATEGORIES: EventCategory[] = [
  {
    id: 'weddings',
    title: 'Weddings & Traditional Engagements',
    recommendedSpace: 'Grand Multipurpose Hall or Secondary Hall',
    description:
      'Generous floor spans for grand bridal entrances, live bands, bespoke floral arches, and multi-course banquet service for 300 to 1,000+ guests.',
  },
  {
    id: 'birthdays',
    title: 'Milestone Birthday Celebrations',
    recommendedSpace: 'Secondary Celebration Hall (up to 600 guests)',
    description:
      'Warm, adaptable reception spaces suited for 40th, 50th, 60th, and family milestone dinners with dedicated stage and dance-floor layouts.',
  },
  {
    id: 'corporate',
    title: 'Corporate Events & AGMs',
    recommendedSpace: 'Grand Multipurpose Hall (up to 1,700 theater)',
    description:
      'Dependable power, clear acoustics, and spacious parking for Annual General Meetings, product launches, and end-of-year corporate galas.',
  },
  {
    id: 'conferences',
    title: 'Conferences & Seminars',
    recommendedSpace: 'Executive Conference Suite (~50 guests) or Main Hall',
    description:
      'Quiet seminar suites and full plenary configurations supporting workshops, leadership retreats, and industry summits in the Lekki-Ajah axis.',
  },
  {
    id: 'private',
    title: 'Private Celebrations & Anniversaries',
    recommendedSpace: 'Secondary Hall & Open-Air Zone',
    description:
      'Serene, enclosed grounds offering privacy, secured guest parking, and customizable table setups for family reunions and receptions.',
  },
  {
    id: 'religious',
    title: 'Religious Gatherings & Conventions',
    recommendedSpace: 'Grand Multipurpose Hall (up to 1,700 theater)',
    description:
      'Expansive theater-style seating capacity with clean stage sightlines, full air conditioning, and wheelchair-accessible entries.',
  },
  {
    id: 'awards',
    title: 'Award Ceremonies & Gala Nights',
    recommendedSpace: 'Grand Multipurpose Hall',
    description:
      'Elevated stage foundation, dramatic ceiling height for truss lighting, and polished reception flow for formal red-carpet evenings.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-grand-hall',
    title: 'Grand Multipurpose Hall — Banquet Configuration',
    category: 'Event Halls',
    description:
      'Illustrative concept preview of a full 1,000-guest banquet setup with round tables, chandeliers, and ivory drapery.',
    aspect: 'landscape',
    imageUrl: VENUE_IMAGES.heroGrandHall,
    isConceptPreview: true,
    sourceLabel: 'Concept Preview · Upload official photo to replace',
  },
  {
    id: 'gal-stage-backdrop',
    title: 'Ceremony Stage & Floral Framing',
    category: 'Stage & Decor',
    description:
      'Illustrative concept preview of an elevated wedding and gala stage dressed in pleated ivory drapery and warm champagne uplighting.',
    aspect: 'landscape',
    imageUrl: VENUE_IMAGES.stageDecor,
    isConceptPreview: true,
    sourceLabel: 'Concept Preview · Upload official photo to replace',
  },
  {
    id: 'gal-table-setting',
    title: 'Champagne & Ivory Banquet Place Setting',
    category: 'Seating & Tables',
    description:
      'Illustrative concept preview of formal dining presentation with silk runners, fine glassware, and floral centerpieces.',
    aspect: 'portrait',
    imageUrl: VENUE_IMAGES.tableDetail,
    isConceptPreview: true,
    sourceLabel: 'Concept Preview · Upload official photo to replace',
  },
  {
    id: 'gal-secondary-hall',
    title: 'Secondary Celebration Hall — 600-Guest Layout',
    category: 'Event Halls',
    description:
      'Illustrative concept preview of mid-sized gala seating featuring champagne gold chiavari chairs and warm ambient illumination.',
    aspect: 'landscape',
    imageUrl: VENUE_IMAGES.secondaryHall,
    isConceptPreview: true,
    sourceLabel: 'Concept Preview · Upload official photo to replace',
  },
  {
    id: 'gal-conference',
    title: 'Executive Conference & Seminar Room',
    category: 'Corporate & Seminars',
    description:
      'Illustrative concept preview of theater-style corporate seating for seminars, training workshops, and executive briefings.',
    aspect: 'landscape',
    imageUrl: VENUE_IMAGES.conferenceSuite,
    isConceptPreview: true,
    sourceLabel: 'Concept Preview · Upload official photo to replace',
  },
  {
    id: 'gal-exterior-twilight',
    title: 'Evening Exterior & Secured Guest Parking',
    category: 'Exterior & Parking',
    description:
      'Illustrative concept preview of evening arrival forecourt and paved on-site parking along the Lekki-Epe corridor.',
    aspect: 'landscape',
    imageUrl: VENUE_IMAGES.exteriorFacade,
    isConceptPreview: true,
    sourceLabel: 'Concept Preview · Upload official photo to replace',
  },
  {
    id: 'gal-placeholder-gatehouse',
    title: 'KM 31 Entrance Gatehouse & Signage',
    category: 'Exterior & Parking',
    description:
      'Clearly identified placeholder reserved for verified daytime photography of Diva Event Centre signage and Lekki-Epe Expressway entrance.',
    aspect: 'landscape',
    isConceptPreview: false,
    sourceLabel: 'Official Venue Photo Placeholder · Ready for Upload',
  },
  {
    id: 'gal-placeholder-changing',
    title: 'Celebrant & VIP Changing Suite',
    category: 'Stage & Decor',
    description:
      'Clearly identified placeholder reserved for verified interior photography of the private dressing and preparation suite.',
    aspect: 'landscape',
    isConceptPreview: false,
    sourceLabel: 'Official Venue Photo Placeholder · Ready for Upload',
  },
  {
    id: 'gal-placeholder-catering',
    title: 'Open-Air Catering & Service Courtyard',
    category: 'Seating & Tables',
    description:
      'Clearly identified placeholder reserved for verified photography of the dedicated outdoor catering and cocktail zone.',
    aspect: 'landscape',
    isConceptPreview: false,
    sourceLabel: 'Official Venue Photo Placeholder · Ready for Upload',
  },
];

/**
 * Verified themes aggregated from public venue directories (no fabricated quotes).
 */
export const PUBLIC_REVIEW_THEMES: ReviewTheme[] = [
  {
    id: 'theme-ambiance',
    theme: 'Serene Environment & Spacious Layout',
    summary:
      'Public directory reviews consistently commend the calm, uncluttered compound and generous internal proportions suitable for large guest counts.',
    sourceAttribution: 'Verified Public Directory Summary',
  },
  {
    id: 'theme-security',
    theme: 'Neat Grounds & Reliable Security',
    summary:
      'Guests note clean, well-maintained interiors and restrooms alongside attentive perimeter security and organized internal/external parking.',
    sourceAttribution: 'Verified Public Directory Summary',
  },
  {
    id: 'theme-value',
    theme: 'Accessible Location & Helpful Management',
    summary:
      'Planners highlight responsive management coordination and strong value relative to hall capacity along the Ajah / Lekki-Epe axis.',
    sourceAttribution: 'Verified Public Directory Summary',
  },
  {
    id: 'theme-planning',
    theme: 'Practical Arrival Planning Tip',
    summary:
      'Visitors occasionally note peak-hour traffic along the Lekki-Epe Expressway corridor—arranging early guest arrival windows keeps schedules effortless.',
    sourceAttribution: 'Verified Public Directory Summary',
  },
];

/**
 * Intentionally unpopulated / transparent slots until the venue uploads
 * real verified client testimonials with permission.
 */
export const VERIFIED_TESTIMONIAL_SLOTS: VerifiedTestimonialSlot[] = [
  {
    id: 'slot-wedding',
    clientName: 'Awaiting Verified Client Attribution',
    eventType: 'Wedding Reception · Grand Multipurpose Hall',
    eventDate: 'Slot Ready for Venue Management',
    quote:
      'This editorial space is reserved exclusively for a verified couple or wedding planner testimonial—never populated with fabricated quotes.',
    verified: false,
  },
  {
    id: 'slot-corporate',
    clientName: 'Awaiting Verified Client Attribution',
    eventType: 'Corporate AGM / Seminar · Conference & Main Hall',
    eventDate: 'Slot Ready for Venue Management',
    quote:
      'Replace this slot in src/data/venueData.ts with an approved corporate client quote, organization name, and event date.',
    verified: false,
  },
];

export const EVENT_TYPE_OPTIONS = [
  'Wedding / Traditional Engagement',
  'Birthday Celebration',
  'Corporate Event / AGM',
  'Conference',
  'Seminar / Workshop',
  'Private Celebration / Anniversary',
  'Religious Gathering',
  'Award Ceremony / Gala Night',
  'Other Special Occasion',
] as const;
