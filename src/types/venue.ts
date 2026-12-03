export type PageRoute =
  | 'home'
  | 'about'
  | 'spaces'
  | 'gallery'
  | 'events-facilities'
  | 'reviews'
  | 'contact'
  | 'book-tour';

export interface EventSpace {
  id: string;
  name: string;
  subtitle: string;
  banquetCapacity: string;
  theaterCapacity: string;
  idealFor: string[];
  description: string;
  highlights: string[];
  imageUrl?: string;
  imageNote: string;
  isConceptPreview: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Event Halls'
    | 'Stage & Decor'
    | 'Seating & Tables'
    | 'Corporate & Seminars'
    | 'Exterior & Parking';
  description: string;
  aspect: 'landscape' | 'portrait' | 'square';
  imageUrl?: string;
  isConceptPreview: boolean;
  sourceLabel: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  detail: string;
}

export interface EventCategory {
  id: string;
  title: string;
  recommendedSpace: string;
  description: string;
}

export interface ReviewTheme {
  id: string;
  theme: string;
  summary: string;
  sourceAttribution: string;
}

export interface VerifiedTestimonialSlot {
  id: string;
  clientName: string;
  eventType: string;
  eventDate: string;
  quote: string;
  verified: boolean;
}

export interface EnquiryRecord {
  id: string;
  submittedAt: string;
  enquiryMode: 'tour' | 'booking';
  name: string;
  phone: string;
  email: string;
  eventType: string;
  preferredDate: string;
  guestCount: string;
  preferredSpace: string;
  message: string;
}
