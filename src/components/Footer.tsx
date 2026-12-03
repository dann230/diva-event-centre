import {ExternalLink, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {VENUE_INFO} from '../data/venueData';
import type {PageRoute} from '../types/venue';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

const EXPLORE_LINKS: {route: PageRoute; label: string}[] = [
  {route: 'home', label: 'Home'},
  {route: 'about', label: 'About Us'},
  {route: 'spaces', label: 'Our Event Spaces'},
  {route: 'gallery', label: 'Photo Gallery'},
];

const PLAN_LINKS: {route: PageRoute; label: string}[] = [
  {route: 'events-facilities', label: 'Events & Facilities'},
  {route: 'reviews', label: 'Reviews & Testimonials'},
  {route: 'contact', label: 'Contact Us'},
  {route: 'book-tour', label: 'Book a Tour'},
];

export function Footer({onNavigate}: FooterProps) {
  const whatsappHref = `https://wa.me/${VENUE_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Diva Event Centre, I would like to make an enquiry about hosting an event / booking a tour.'
  )}`;

  return (
    <footer className="bg-[#1B1A18] text-[#FAF8F4] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/12">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-5">
            <div>
              <p className="font-serif text-3xl font-medium tracking-tight text-[#FAF8F4]">
                {VENUE_INFO.name}
              </p>
              <p className="mt-2 text-sm text-[#C6A873] tracking-wide">
                Ajah, Lagos · Nigeria
              </p>
            </div>
            <p className="text-sm text-[#D5CFC4] leading-relaxed max-w-md">
              A versatile luxury event destination along the Lekki-Epe Expressway
              corridor—designed for weddings, corporate conferences, milestone
              celebrations, and landmark gatherings up to 1,700 guests.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('book-tour')}
                className="px-5 py-2.5 text-xs font-medium tracking-wider uppercase bg-[#C6A873] text-[#1B1A18] hover:bg-[#D5BA8A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Book a Private Tour
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium tracking-wider uppercase border border-white/25 text-[#FAF8F4] hover:border-[#C6A873] hover:text-[#C6A873] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          {/* Navigation Column 1 */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#C6A873]">
              The Venue
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D5CFC4]">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={`#/${link.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route);
                    }}
                    className="hover:text-[#FAF8F4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column 2 */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#C6A873]">
              Plan & Visit
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D5CFC4]">
              {PLAN_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={`#/${link.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route);
                    }}
                    className="hover:text-[#FAF8F4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#C6A873]">
              Address & Concierge
            </h3>
            <div className="space-y-3 text-sm text-[#D5CFC4]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A873] shrink-0 mt-0.5" />
                <span>{VENUE_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A873] shrink-0" />
                <a
                  href={`tel:${VENUE_INFO.primaryPhone.replace(/\s+/g, '')}`}
                  className="hover:text-[#FAF8F4] tabular-nums transition-colors"
                >
                  {VENUE_INFO.primaryPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A873] shrink-0" />
                <a
                  href={`tel:${VENUE_INFO.secondaryPhone.replace(/\s+/g, '')}`}
                  className="hover:text-[#FAF8F4] tabular-nums transition-colors"
                >
                  {VENUE_INFO.secondaryPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C6A873] shrink-0" />
                <a
                  href={`mailto:${VENUE_INFO.email}`}
                  className="hover:text-[#FAF8F4] break-all transition-colors"
                >
                  {VENUE_INFO.email}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={VENUE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C6A873] hover:text-[#FAF8F4] transition-colors"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A59E92]">
          <p>
            © {new Date().getFullYear()} {VENUE_INFO.name}, Ajah, Lagos. All rights reserved.
          </p>
          <p>{VENUE_INFO.inspectionHours}</p>
        </div>
      </div>
    </footer>
  );
}
