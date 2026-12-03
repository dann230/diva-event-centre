import {ArrowRight, ExternalLink, MapPin} from 'lucide-react';
import {VenueImage} from '../components/VenueImage';
import {VENUE_IMAGES, VENUE_INFO} from '../data/venueData';
import type {PageRoute} from '../types/venue';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const PILLARS = [
  {
    number: '01',
    title: 'Multi-Hall Versatility Under One Roof',
    description:
      'From intimate 50-guest corporate seminars to 600-guest milestone receptions and 1,700-guest theater assemblies, our spaces adapt seamlessly without compromising comfort.',
  },
  {
    number: '02',
    title: 'Dependable Lagos Event Infrastructure',
    description:
      'Events in Lagos demand resilient logistics. Our heavy-duty air conditioning, standby power generators, and dedicated changing rooms keep schedules uninterrupted.',
  },
  {
    number: '03',
    title: 'Secured Grounds & Generous Parking',
    description:
      'Both internal and external parking zones are overseen by on-site security personnel so guests arrive calmly off the Lekki-Epe Expressway.',
  },
  {
    number: '04',
    title: 'Inclusive & Wheelchair-Accessible Design',
    description:
      'Accessible parking bays and step-friendly entry points into our halls ensure elders, dignitaries, and guests of all mobility needs feel welcomed.',
  },
];

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div className="bg-[#FAF8F4]">
      {/* Page Hero Header */}
      <section className="py-16 md:py-24 bg-[#1B1A18] text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium uppercase tracking-widest text-[#C6A873]">
            About Diva Event Centre
          </p>
          <h1
            className="font-serif font-normal text-[#FAF8F4] max-w-3xl leading-[1.08]"
            style={{fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)'}}
          >
            A Calm, Well-Appointed Setting for Celebrations in Ajah, Lagos
          </h1>
          <p className="text-base sm:text-lg text-[#D5CFC4] max-w-2xl leading-relaxed">
            Located at {VENUE_INFO.fullAddress}, Diva Event Centre serves
            families, corporate institutions, and event planners seeking scale,
            accessibility, and dependable hospitality.
          </p>
        </div>
      </section>

      {/* Editorial Narrative Split */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6">
            <VenueImage
              src={VENUE_IMAGES.secondaryHall}
              alt="Diva Event Centre celebration ballroom interior preview"
              title="Refined Celebration Interiors"
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]"
              className="border border-[#E5DFD3]"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
              Our Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1B1A18] leading-tight">
              Spacious Proportions, Thoughtful Logistics, Honest Value
            </h2>
            <p className="text-base text-[#2E2C28] leading-relaxed">
              Great celebrations are defined as much by how guests feel upon
              arrival as by the décor inside the hall. Along the bustling
              Lekki-Epe corridor, Diva Event Centre provides an orderly, serene
              compound where parking, security, climate control, and staging
              work quietly behind the scenes.
            </p>
            <p className="text-base text-[#68635B] leading-relaxed">
              Our management team collaborates openly with external event
              planners, caterers, and decorators—offering flexible hall
              configurations and clear walkthrough appointments prior to your
              event date.
            </p>

            <div className="pt-4 border-t border-[#E5DFD3] flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('book-tour')}
                className="px-6 py-3 text-xs font-medium tracking-wider uppercase bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Schedule a Site Inspection
              </button>
              <a
                href={VENUE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#7A5E31] hover:text-[#1B1A18] transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4" />
                View KM 31 Location
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="py-20 bg-[#F3ECE1] border-y border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
              What Sets the Venue Apart
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1B1A18]">
              Four Commitments to Every Host
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="p-8 bg-[#FAF8F4] border border-[#E5DFD3] space-y-3"
              >
                <p className="text-xs font-medium text-[#7A5E31] tabular-nums">
                  {pillar.number}
                </p>
                <h3 className="font-serif text-2xl text-[#1B1A18]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#2E2C28] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#68635B]">{VENUE_INFO.corridorNote}</p>
            <button
              type="button"
              onClick={() => onNavigate('spaces')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1B1A18] hover:text-[#7A5E31] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Explore Our Event Spaces
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
