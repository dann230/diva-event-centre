import {Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {EnquiryForm} from '../components/EnquiryForm';
import {RevealBlock} from '../components/MotionPrimitives';
import {VenueLocationMap} from '../components/VenueLocationMap';
import {VENUE_INFO} from '../data/venueData';

export function ContactPage() {
  const whatsappUrl = `https://wa.me/${VENUE_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Diva Event Centre, I have an enquiry regarding your venue in Ajah, Lagos.'
  )}`;

  return (
    <div className="bg-[#FAF8F4]">
      <section className="py-16 md:py-24 bg-[#1B1A18] text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium uppercase tracking-widest text-[#C6A873]">
            Contact Us
          </p>
          <h1
            className="font-serif font-normal text-[#FAF8F4] max-w-3xl leading-[1.08]"
            style={{fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)'}}
          >
            Connect With Diva Event Centre, Ajah
          </h1>
          <p className="text-base sm:text-lg text-[#D5CFC4] max-w-2xl leading-relaxed">
            Reach our management team by phone, WhatsApp, or email—or visit
            KM 31, Lekki-Epe Expressway for a scheduled venue inspection.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Details */}
            <RevealBlock className="lg:col-span-5 space-y-8">
              <div className="p-8 bg-[#F3ECE1] border border-[#E5DFD3] space-y-6">
                <h2 className="font-serif text-3xl text-[#1B1A18]">
                  Direct Concierge Channels
                </h2>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#7A5E31] shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-[#1B1A18]">
                        Venue Address
                      </p>
                      <p className="text-[#2E2C28] mt-0.5">
                        {VENUE_INFO.fullAddress}
                      </p>
                      <p className="text-xs text-[#68635B] mt-1">
                        {VENUE_INFO.corridorNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#7A5E31] shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-[#1B1A18]">
                        Telephone Lines
                      </p>
                      <div className="mt-1 space-y-1 tabular-nums">
                        <p>
                          <a
                            href={`tel:${VENUE_INFO.primaryPhone.replace(/\s+/g, '')}`}
                            className="text-[#1B1A18] hover:text-[#7A5E31] underline underline-offset-4"
                          >
                            {VENUE_INFO.primaryPhone}
                          </a>
                        </p>
                        <p>
                          <a
                            href={`tel:${VENUE_INFO.secondaryPhone.replace(/\s+/g, '')}`}
                            className="text-[#1B1A18] hover:text-[#7A5E31] underline underline-offset-4"
                          >
                            {VENUE_INFO.secondaryPhone}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#7A5E31] shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-[#1B1A18]">
                        Email Address
                      </p>
                      <a
                        href={`mailto:${VENUE_INFO.email}`}
                        className="text-[#1B1A18] hover:text-[#7A5E31] underline underline-offset-4 break-all mt-0.5 inline-block"
                      >
                        {VENUE_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#7A5E31] shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-[#1B1A18]">
                        Inspection Hours
                      </p>
                      <p className="text-[#2E2C28] mt-0.5">
                        {VENUE_INFO.inspectionHours}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#D9D0C1] flex flex-wrap gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium tracking-wider uppercase bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C6A873]" />
                    Message on WhatsApp
                  </a>
                  <a
                    href={VENUE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium tracking-wider uppercase border border-[#1B1A18] text-[#1B1A18] hover:bg-[#FAF8F4] transition-colors whitespace-nowrap shrink-0"
                  >
                    Open Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </RevealBlock>

            {/* Direct Enquiry Form */}
            <RevealBlock delay={0.1} className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
                  Send a Message
                </p>
                <h2 className="font-serif text-3xl text-[#1B1A18]">
                  Direct Venue Enquiry
                </h2>
              </div>
              <EnquiryForm defaultMode="booking" />
            </RevealBlock>
          </div>

          {/* Interactive Google Map */}
          <RevealBlock className="space-y-4 pt-6 border-t border-[#E5DFD3]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
                  Interactive Map
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#1B1A18]">
                  Location & Directions · Ajah, Lagos
                </h2>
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
