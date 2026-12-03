import {ExternalLink, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {EnquiryForm} from '../components/EnquiryForm';
import {VENUE_INFO} from '../data/venueData';

interface BookTourPageProps {
  preselectedSpace?: string;
}

const INSPECTION_STEPS = [
  {
    step: '01',
    title: 'Submit Preferred Date & Guest Count',
    detail:
      'Complete the tour request form with your target event date, occasion type, and estimated attendance.',
  },
  {
    step: '02',
    title: 'Walk the Halls & Facilities in Ajah',
    detail:
      'Inspect the Grand Multipurpose Hall, Secondary Celebration Hall, Conference Suite, changing rooms, and secured parking in person.',
  },
  {
    step: '03',
    title: 'Confirm Layout & Booking Terms',
    detail:
      'Review seating arrangements, staging logistics, and availability directly with venue management to lock in your date.',
  },
];

export function BookTourPage({preselectedSpace = ''}: BookTourPageProps) {
  const whatsappUrl = `https://wa.me/${VENUE_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Diva Event Centre, I would like to book a private venue inspection in Ajah.'
  )}`;

  return (
    <div className="bg-[#FAF8F4]">
      <section className="py-16 md:py-24 bg-[#1B1A18] text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium uppercase tracking-widest text-[#C6A873]">
            Book a Tour & Make an Enquiry
          </p>
          <h1
            className="font-serif font-normal text-[#FAF8F4] max-w-3xl leading-[1.08]"
            style={{fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)'}}
          >
            Schedule a Private Walkthrough or Reserve Your Date
          </h1>
          <p className="text-base sm:text-lg text-[#D5CFC4] max-w-2xl leading-relaxed">
            Whether planning a 1,000-guest wedding banquet or a 50-person
            executive seminar, our team welcomes you for an on-site tour at KM
            31, Lekki-Epe Expressway, Ajah.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Guidance Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
                How Booking Works
              </p>
              <div className="space-y-6 divide-y divide-[#E5DFD3]">
                {INSPECTION_STEPS.map((item) => (
                  <div key={item.step} className="pt-5 first:pt-0 space-y-1.5">
                    <p className="text-xs font-medium text-[#7A5E31] tabular-nums">
                      {item.step}
                    </p>
                    <h2 className="font-serif text-2xl text-[#1B1A18]">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#68635B] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-[#F3ECE1] border border-[#E5DFD3] space-y-4 text-sm">
              <p className="font-serif text-xl text-[#1B1A18]">
                Prefer to Speak Directly?
              </p>
              <div className="space-y-2.5 text-[#2E2C28]">
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 text-[#7A5E31] shrink-0" />
                  <a
                    href={`tel:${VENUE_INFO.primaryPhone.replace(/\s+/g, '')}`}
                    className="hover:underline"
                  >
                    {VENUE_INFO.primaryPhone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#7A5E31] shrink-0" />
                  <a
                    href={`mailto:${VENUE_INFO.email}`}
                    className="hover:underline break-all"
                  >
                    {VENUE_INFO.email}
                  </a>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#7A5E31] shrink-0 mt-0.5" />
                  <span>{VENUE_INFO.shortAddress}</span>
                </p>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium uppercase tracking-wider bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#C6A873]" />
                  WhatsApp Now
                </a>
                <a
                  href={VENUE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium uppercase tracking-wider border border-[#1B1A18] text-[#1B1A18] hover:bg-[#FAF8F4] transition-colors whitespace-nowrap shrink-0"
                >
                  Google Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <EnquiryForm
              key={preselectedSpace || 'default'}
              defaultSpace={preselectedSpace}
              defaultMode="tour"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
