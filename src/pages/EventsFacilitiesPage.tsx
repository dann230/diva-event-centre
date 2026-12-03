import {useState} from 'react';
import {ArrowRight, ChevronDown} from 'lucide-react';
import {EVENT_CATEGORIES, VERIFIED_FACILITIES} from '../data/venueData';
import type {PageRoute} from '../types/venue';

interface EventsFacilitiesPageProps {
  onNavigate: (page: PageRoute) => void;
}

const PLANNING_FAQS = [
  {
    q: 'Are banquet tables and chairs included in hall reservations?',
    a: 'Yes. Well-maintained padded banquet chairs and tables are available at Diva Event Centre for both banquet and theater seating layouts. Custom Chiavari chairs or themed linen upgrades can be brought in by your decorator.',
  },
  {
    q: 'How is electricity and air conditioning managed during events?',
    a: 'Our halls are fitted with heavy-duty air conditioning supported by standby power generators to maintain uninterrupted power throughout your event.',
  },
  {
    q: 'Is there dedicated parking and wheelchair accessibility on-site?',
    a: 'Yes. Diva Event Centre provides expansive secured parking inside and outside the compound, along with wheelchair-accessible parking spots and entry access into the halls.',
  },
  {
    q: 'Can we book a private site inspection before confirming our date?',
    a: 'Yes. Prospective clients and event planners are encouraged to schedule a walkthrough appointment so you can inspect the halls, stage area, restrooms, changing suites, and parking firsthand.',
  },
];

export function EventsFacilitiesPage({onNavigate}: EventsFacilitiesPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#FAF8F4]">
      <section className="py-16 md:py-24 bg-[#1B1A18] text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium uppercase tracking-widest text-[#C6A873]">
            Events & Facilities
          </p>
          <h1
            className="font-serif font-normal text-[#FAF8F4] max-w-3xl leading-[1.08]"
            style={{fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)'}}
          >
            Built for Seamless Celebrations & Executive Gatherings
          </h1>
          <p className="text-base sm:text-lg text-[#D5CFC4] max-w-2xl leading-relaxed">
            Explore the occasions we host along with our complete checklist of
            verified on-site infrastructure and guest amenities.
          </p>
        </div>
      </section>

      {/* Occasions We Host */}
      <section className="py-20 md:py-24 border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
                Occasions Hosted
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1B1A18]">
                Adaptable Spaces for Every Milestone
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('book-tour')}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium tracking-wider uppercase bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap shrink-0"
            >
              Enquire About Your Event
              <ArrowRight className="w-4 h-4 text-[#C6A873]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EVENT_CATEGORIES.map((category, idx) => (
              <article
                key={category.id}
                className="p-7 bg-[#F3ECE1]/60 border border-[#E5DFD3] flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2.5">
                  <p className="text-xs text-[#7A5E31] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-serif text-2xl text-[#1B1A18]">
                    {category.title}
                  </h3>
                  <p className="text-sm text-[#2E2C28] leading-relaxed">
                    {category.description}
                  </p>
                </div>
                <p className="pt-3 border-t border-[#E5DFD3] text-xs text-[#68635B]">
                  {category.recommendedSpace}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Facilities Index */}
      <section className="py-20 md:py-24 bg-[#F3ECE1] border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
              Verified Infrastructure
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1B1A18]">
              On-Site Facilities & Guest Amenities
            </h2>
            <p className="text-sm text-[#68635B]">
              Every facility listed below reflects verified venue amenities
              installed at Diva Event Centre, Ajah.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VERIFIED_FACILITIES.map((facility, idx) => (
              <div
                key={facility.id}
                className="p-7 bg-[#FAF8F4] border border-[#E5DFD3] space-y-2.5"
              >
                <div className="flex items-center gap-2 text-xs text-[#7A5E31]">
                  <span className="tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{facility.category}</span>
                </div>
                <h3 className="font-serif text-2xl text-[#1B1A18]">
                  {facility.title}
                </h3>
                <p className="text-sm text-[#68635B] leading-relaxed">
                  {facility.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Planning FAQs */}
      <section className="py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
              Planner Notes
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1B1A18]">
              Common Planning Questions
            </h2>
          </div>

          <div className="divide-y divide-[#E5DFD3] border-y border-[#E5DFD3]">
            {PLANNING_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-serif text-xl sm:text-2xl text-[#1B1A18]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#7A5E31] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm sm:text-base text-[#2E2C28] leading-relaxed pr-8">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
