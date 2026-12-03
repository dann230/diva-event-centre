import {ArrowRight, Check} from 'lucide-react';
import {VenueImage} from '../components/VenueImage';
import {EVENT_SPACES} from '../data/venueData';
import type {PageRoute} from '../types/venue';

interface SpacesPageProps {
  onNavigate: (page: PageRoute, preselectedSpace?: string) => void;
}

export function SpacesPage({onNavigate}: SpacesPageProps) {
  return (
    <div className="bg-[#FAF8F4]">
      {/* Header */}
      <section className="py-16 md:py-24 bg-[#1B1A18] text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium uppercase tracking-widest text-[#C6A873]">
            Our Event Spaces
          </p>
          <h1
            className="font-serif font-normal text-[#FAF8F4] max-w-3xl leading-[1.08]"
            style={{fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)'}}
          >
            Purpose-Built Halls for Intimate Seminars & 1,700-Guest Galas
          </h1>
          <p className="text-base sm:text-lg text-[#D5CFC4] max-w-2xl leading-relaxed">
            Compare verified seating capacities and floor configurations across
            our indoor halls and open-air zone to select the ideal footprint for
            your occasion.
          </p>
        </div>
      </section>

      {/* Capacity Comparison Table */}
      <section className="py-14 bg-[#F3ECE1] border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#1B1A18]">
            Verified Space Capacity Matrix
          </h2>

          <div className="overflow-x-auto bg-[#FAF8F4] border border-[#E5DFD3]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E5DFD3] bg-[#FAF8F4] text-xs uppercase tracking-wider text-[#68635B]">
                  <th className="py-4 px-5 font-semibold">Space Name</th>
                  <th className="py-4 px-5 font-semibold">Banquet Seating</th>
                  <th className="py-4 px-5 font-semibold">Theater Seating</th>
                  <th className="py-4 px-5 font-semibold">Primary Applications</th>
                  <th className="py-4 px-5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DFD3]">
                {EVENT_SPACES.map((space) => (
                  <tr key={space.id} className="hover:bg-[#F3ECE1]/45 transition-colors">
                    <td className="py-4 px-5 font-medium text-[#1B1A18]">
                      {space.name}
                    </td>
                    <td className="py-4 px-5 text-[#2E2C28] tabular-nums">
                      {space.banquetCapacity}
                    </td>
                    <td className="py-4 px-5 text-[#2E2C28] tabular-nums">
                      {space.theaterCapacity}
                    </td>
                    <td className="py-4 px-5 text-[#68635B]">
                      {space.idealFor.slice(0, 2).join(', ')}
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => onNavigate('book-tour', space.name)}
                        className="text-xs font-semibold uppercase tracking-wider text-[#7A5E31] hover:text-[#1B1A18] cursor-pointer whitespace-nowrap"
                      >
                        Enquire →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#68635B]">
            Pricing and custom package quotes are tailored to event date,
            duration, and hall selection—request a personalized quote during your
            enquiry or venue tour.
          </p>
        </div>
      </section>

      {/* Detailed Space Dossiers */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          {EVENT_SPACES.map((space, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={space.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-16 border-b border-[#E5DFD3] last:border-b-0 last:pb-0"
              >
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <VenueImage
                    src={space.imageUrl}
                    alt={`${space.name} architectural layout`}
                    title={space.name}
                    captionNote={space.imageNote}
                    aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                    className="border border-[#E5DFD3]"
                  />
                </div>

                <div
                  className={`lg:col-span-6 flex flex-col justify-between space-y-6 ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#7A5E31] font-medium tabular-nums">
                      <span>Space {String(index + 1).padStart(2, '0')}</span>
                      <span aria-hidden="true">·</span>
                      <span>{space.banquetCapacity}</span>
                      <span aria-hidden="true">·</span>
                      <span>{space.theaterCapacity}</span>
                    </div>

                    <div>
                      <h2 className="font-serif text-3xl sm:text-4xl text-[#1B1A18]">
                        {space.name}
                      </h2>
                      <p className="text-xs uppercase tracking-widest text-[#68635B] mt-1">
                        {space.subtitle}
                      </p>
                    </div>

                    <p className="text-base text-[#2E2C28] leading-relaxed">
                      {space.description}
                    </p>

                    <div className="pt-2 space-y-2.5">
                      <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#68635B]">
                        Verified Highlights
                      </h3>
                      <ul className="space-y-2">
                        {space.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-sm text-[#2E2C28]"
                          >
                            <Check className="w-4 h-4 text-[#7A5E31] shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <p className="text-xs text-[#68635B]">
                        <span className="font-semibold text-[#1B1A18]">
                          Suited for:{' '}
                        </span>
                        {space.idealFor.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('book-tour', space.name)}
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium tracking-wider uppercase bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Check Availability for {space.name}
                      <ArrowRight className="w-4 h-4 text-[#C6A873]" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
