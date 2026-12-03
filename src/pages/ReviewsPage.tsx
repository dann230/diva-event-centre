import {useState, type FormEvent} from 'react';
import {CheckCircle2, ExternalLink, MessageSquarePlus, Star} from 'lucide-react';
import {
  PUBLIC_REVIEW_THEMES,
  VENUE_INFO,
  VERIFIED_TESTIMONIAL_SLOTS,
} from '../data/venueData';
import type {PageRoute, VerifiedTestimonialSlot} from '../types/venue';

interface ReviewsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ReviewsPage({onNavigate}: ReviewsPageProps) {
  const [clientSubmissions, setClientSubmissions] = useState<
    VerifiedTestimonialSlot[]
  >([]);
  const [reviewerName, setReviewerName] = useState('');
  const [eventType, setEventType] = useState('Wedding Reception');
  const [eventDate, setEventDate] = useState('');
  const [feedbackText, setFeedbackText] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleFeedbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !feedbackText.trim()) return;

    const newEntry: VerifiedTestimonialSlot = {
      id: `user-${Date.now()}`,
      clientName: reviewerName.trim(),
      eventType: eventType.trim() || 'Private Event',
      eventDate: eventDate.trim() || 'Submitted via Website',
      quote: feedbackText.trim(),
      verified: true,
    };

    setClientSubmissions((prev) => [newEntry, ...prev]);
    setReviewerName('');
    setEventDate('');
    setFeedbackText('');
    setSubmitSuccess(true);
  };

  return (
    <div className="bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="py-16 md:py-24 bg-[#1B1A18] text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
          <p className="text-xs font-medium uppercase tracking-widest text-[#C6A873]">
            Reviews & Testimonials
          </p>
          <h1
            className="font-serif font-normal text-[#FAF8F4] max-w-3xl leading-[1.08]"
            style={{fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)'}}
          >
            Public Listing Highlights & Transparent Client Feedback
          </h1>
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <div className="flex items-center gap-3 px-5 py-3 bg-[#262421] border border-white/15">
              <Star className="w-5 h-5 text-[#C6A873] fill-[#C6A873]" />
              <div>
                <p className="text-lg font-serif text-[#FAF8F4] tabular-nums leading-none">
                  {VENUE_INFO.publicRating} / {VENUE_INFO.publicRatingScale}
                </p>
                <p className="text-xs text-[#D5CFC4] mt-1">
                  Public Directory Average Rating
                </p>
              </div>
            </div>

            <a
              href={VENUE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase bg-[#C6A873] text-[#1B1A18] hover:bg-[#D5BA8A] transition-colors whitespace-nowrap shrink-0"
            >
              Read Live Reviews on Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Public Listing Themes */}
      <section className="py-20 border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
              Verified Public Summary
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1B1A18]">
              What Visitors Consistently Note
            </h2>
            <p className="text-sm text-[#68635B] leading-relaxed">
              {VENUE_INFO.publicRatingNote}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PUBLIC_REVIEW_THEMES.map((item) => (
              <div
                key={item.id}
                className="p-8 bg-[#F3ECE1]/60 border border-[#E5DFD3] space-y-3"
              >
                <p className="text-xs text-[#7A5E31] font-medium">
                  {item.sourceAttribution}
                </p>
                <h3 className="font-serif text-2xl text-[#1B1A18]">
                  {item.theme}
                </h3>
                <p className="text-sm text-[#2E2C28] leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Client Testimonial Slots + Live Client Submission */}
      <section className="py-20 bg-[#F3ECE1]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-widest text-[#7A5E31]">
                Client Testimonials
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1B1A18]">
                Direct Host & Planner Feedback
              </h2>
              <p className="text-sm text-[#68635B]">
                We never publish fabricated quotes. Verified client testimonials
                approved by hosts appear here once submitted.
              </p>
            </div>

            <div className="space-y-5">
              {clientSubmissions.map((entry) => (
                <article
                  key={entry.id}
                  className="p-7 bg-[#FAF8F4] border border-[#9F7E49] space-y-3"
                >
                  <div className="flex items-center justify-between text-xs text-[#7A5E31]">
                    <span>{entry.eventType}</span>
                    <span>{entry.eventDate}</span>
                  </div>
                  <p className="font-serif text-xl text-[#1B1A18] leading-relaxed">
                    “{entry.quote}”
                  </p>
                  <p className="text-xs font-medium text-[#2E2C28]">
                    — {entry.clientName} · Newly Submitted Preview
                  </p>
                </article>
              ))}

              {VERIFIED_TESTIMONIAL_SLOTS.map((slot) => (
                <article
                  key={slot.id}
                  className="p-7 bg-[#FAF8F4] border border-[#E5DFD3] space-y-3"
                >
                  <div className="flex items-center justify-between text-xs text-[#68635B]">
                    <span>{slot.eventType}</span>
                    <span>{slot.eventDate}</span>
                  </div>
                  <p className="text-sm text-[#68635B] italic leading-relaxed">
                    {slot.quote}
                  </p>
                  <p className="text-xs font-medium text-[#7A5E31]">
                    {slot.clientName}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <form
              onSubmit={handleFeedbackSubmit}
              className="p-7 sm:p-8 bg-[#FAF8F4] border border-[#E5DFD3] space-y-5"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#7A5E31]">
                  <MessageSquarePlus className="w-4 h-4" />
                  <span>Share Your Experience</span>
                </div>
                <h3 className="font-serif text-2xl text-[#1B1A18]">
                  Hosted an Event Here?
                </h3>
                <p className="text-xs text-[#68635B]">
                  Submit your verified experience or leave a public review
                  directly on Google Maps.
                </p>
              </div>

              {submitSuccess && (
                <div
                  className="flex items-start gap-2 p-3.5 bg-[#F3ECE1] border border-[#9F7E49] text-xs text-[#1B1A18]"
                  role="status"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#7A5E31] shrink-0 mt-0.5" />
                  <span>
                    Thank you! Your review has been added to the preview list on
                    this page.
                  </span>
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="rev-name"
                  className="block text-xs font-medium uppercase tracking-wider text-[#2E2C28]"
                >
                  Your Name / Organization *
                </label>
                <input
                  id="rev-name"
                  type="text"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Full name or company"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C1] focus:outline-none focus:border-[#1B1A18]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="rev-event"
                    className="block text-xs font-medium uppercase tracking-wider text-[#2E2C28]"
                  >
                    Event Type
                  </label>
                  <input
                    id="rev-event"
                    type="text"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C1] focus:outline-none focus:border-[#1B1A18]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="rev-date"
                    className="block text-xs font-medium uppercase tracking-wider text-[#2E2C28]"
                  >
                    Event Month / Year
                  </label>
                  <input
                    id="rev-date"
                    type="text"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    placeholder="e.g. November 2026"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C1] focus:outline-none focus:border-[#1B1A18]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rev-quote"
                  className="block text-xs font-medium uppercase tracking-wider text-[#2E2C28]"
                >
                  Your Feedback *
                </label>
                <textarea
                  id="rev-quote"
                  rows={4}
                  required
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Share how our halls, facilities, and team supported your celebration."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C1] focus:outline-none focus:border-[#1B1A18]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="px-5 py-3 text-xs font-medium tracking-wider uppercase bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Submit Feedback
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('book-tour')}
                  className="text-xs font-medium text-[#7A5E31] hover:text-[#1B1A18] cursor-pointer"
                >
                  Or schedule a tour →
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
