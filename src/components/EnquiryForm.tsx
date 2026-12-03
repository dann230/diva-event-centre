import {useMemo, useState, type FormEvent} from 'react';
import {AlertCircle, Calendar, CheckCircle2, Mail, MessageCircle, Phone} from 'lucide-react';
import {EVENT_SPACES, EVENT_TYPE_OPTIONS, VENUE_INFO} from '../data/venueData';
import type {EnquiryRecord} from '../types/venue';

interface EnquiryFormProps {
  defaultSpace?: string;
  defaultMode?: 'tour' | 'booking';
  compact?: boolean;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  eventType?: string;
  preferredDate?: string;
  guestCount?: string;
}

const STORAGE_KEY = 'diva_event_centre_enquiries_v1';

export function EnquiryForm({
  defaultSpace = '',
  defaultMode = 'tour',
  compact = false,
}: EnquiryFormProps) {
  const [enquiryMode, setEnquiryMode] = useState<'tour' | 'booking'>(defaultMode);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventType, setEventType] = useState<string>(EVENT_TYPE_OPTIONS[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [preferredSpace, setPreferredSpace] = useState(defaultSpace);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<EnquiryRecord | null>(null);

  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);

  const guestRecommendation = useMemo(() => {
    const parsed = Number(guestCount);
    if (!guestCount || Number.isNaN(parsed) || parsed <= 0) return null;
    if (parsed <= 50) {
      return 'Recommended match: Executive Conference Suite (approx. 50 guests theater-style).';
    }
    if (parsed <= 600) {
      return 'Recommended match: Secondary Celebration Hall (up to 600 guests).';
    }
    if (parsed <= 1700) {
      return 'Recommended match: Grand Multipurpose Hall (up to 1,000 banquet / 1,700 theater).';
    }
    return 'Guest count exceeds indoor single-hall seating (1,700 max). Please contact concierge to discuss combined indoor/outdoor layout.';
  }, [guestCount]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/[^\d+]/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid phone number (e.g. +234 909 999 8602).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!eventType) {
      nextErrors.eventType = 'Please select an event type.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select your preferred date.';
    } else if (preferredDate < todayIso) {
      nextErrors.preferredDate = 'Preferred date cannot be in the past.';
    }
    const guestsNum = Number(guestCount);
    if (!guestCount.trim() || Number.isNaN(guestsNum) || guestsNum < 1) {
      nextErrors.guestCount = 'Please enter expected number of guests.';
    }
    return nextErrors;
  };

  const buildWhatsAppLink = (record: EnquiryRecord) => {
    const modeLabel =
      record.enquiryMode === 'tour'
        ? 'Private Venue Tour Request'
        : 'Event Date Availability Enquiry';

    const lines = [
      `Hello Diva Event Centre (${record.id}),`,
      `Request Type: ${modeLabel}`,
      `Name: ${record.name}`,
      `Phone: ${record.phone}`,
      `Email: ${record.email}`,
      `Event Type: ${record.eventType}`,
      `Preferred Date: ${record.preferredDate}`,
      `Expected Guests: ${record.guestCount}`,
      record.preferredSpace ? `Preferred Space: ${record.preferredSpace}` : '',
      record.message ? `Notes: ${record.message}` : '',
    ].filter(Boolean);

    return `https://wa.me/${VENUE_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const buildMailtoLink = (record: EnquiryRecord) => {
    const subject = `${
      record.enquiryMode === 'tour' ? 'Venue Tour Request' : 'Event Booking Enquiry'
    } — ${record.eventType} (${record.preferredDate})`;
    const body = [
      `Reference: ${record.id}`,
      `Name: ${record.name}`,
      `Phone: ${record.phone}`,
      `Email: ${record.email}`,
      `Event Type: ${record.eventType}`,
      `Preferred Date: ${record.preferredDate}`,
      `Expected Guests: ${record.guestCount}`,
      `Preferred Space: ${record.preferredSpace || 'Flexible / Open to advice'}`,
      `Message: ${record.message || 'N/A'}`,
    ].join('\n');

    return `mailto:${VENUE_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const record: EnquiryRecord = {
      id: `DIVA-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAt: new Date().toISOString(),
      enquiryMode,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      eventType,
      preferredDate,
      guestCount: guestCount.trim(),
      preferredSpace: preferredSpace || 'To be recommended during consultation',
      message: message.trim(),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: EnquiryRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }

    setSubmittedRecord(record);
  };

  const resetForm = () => {
    setSubmittedRecord(null);
    setName('');
    setPhone('');
    setEmail('');
    setPreferredDate('');
    setGuestCount('');
    setMessage('');
    setErrors({});
  };

  if (submittedRecord) {
    return (
      <div
        className="bg-[#FAF8F4] border border-[#E5DFD3] p-6 sm:p-10 space-y-6"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#7A5E31] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs uppercase tracking-widest text-[#7A5E31] font-medium">
              Enquiry Prepared · Reference{' '}
              <span className="tabular-nums">{submittedRecord.id}</span>
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1B1A18] mt-1">
              Thank you, {submittedRecord.name}.
            </h3>
            <p className="text-sm text-[#68635B] mt-2 leading-relaxed">
              Your{' '}
              {submittedRecord.enquiryMode === 'tour'
                ? 'private tour request'
                : 'availability enquiry'}{' '}
              for <strong>{submittedRecord.eventType}</strong> on{' '}
              <strong className="tabular-nums">{submittedRecord.preferredDate}</strong>{' '}
              ({submittedRecord.guestCount} guests) has been recorded locally. Complete
              submission directly with our concierge via WhatsApp or Email below for
              immediate response.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#E5DFD3] text-sm">
          <div>
            <dt className="text-xs text-[#68635B]">Preferred Space</dt>
            <dd className="font-medium text-[#1B1A18] mt-0.5">
              {submittedRecord.preferredSpace}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#68635B]">Contact Details</dt>
            <dd className="font-medium text-[#1B1A18] mt-0.5 tabular-nums">
              {submittedRecord.phone} · {submittedRecord.email}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={buildWhatsAppLink(submittedRecord)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium tracking-wider uppercase bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#C6A873]" />
            Send Enquiry via WhatsApp
          </a>

          <a
            href={buildMailtoLink(submittedRecord)}
            className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium tracking-wider uppercase border border-[#1B1A18] text-[#1B1A18] hover:bg-[#F3ECE1] transition-colors whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4" />
            Send via Email App
          </a>

          <a
            href={`tel:${VENUE_INFO.primaryPhone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-2 px-4 py-3 text-xs font-medium text-[#7A5E31] hover:text-[#1B1A18] transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4" />
            Call {VENUE_INFO.primaryPhone}
          </a>
        </div>

        <div>
          <button
            type="button"
            onClick={resetForm}
            className="text-xs underline underline-offset-4 text-[#68635B] hover:text-[#1B1A18] cursor-pointer"
          >
            Submit another tour or booking enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-[#FAF8F4] border border-[#E5DFD3] ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'
      } space-y-6`}
    >
      {/* Mode Switcher */}
      <div className="space-y-2">
        <span className="block text-xs font-medium uppercase tracking-widest text-[#68635B]">
          Enquiry Purpose
        </span>
        <div
          className="inline-flex p-1 bg-[#F3ECE1] border border-[#E5DFD3]"
          role="group"
          aria-label="Enquiry Purpose"
        >
          <button
            type="button"
            onClick={() => setEnquiryMode('tour')}
            className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              enquiryMode === 'tour'
                ? 'bg-[#1B1A18] text-[#FAF8F4]'
                : 'text-[#68635B] hover:text-[#1B1A18]'
            }`}
          >
            Book a Private Tour
          </button>
          <button
            type="button"
            onClick={() => setEnquiryMode('booking')}
            className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              enquiryMode === 'booking'
                ? 'bg-[#1B1A18] text-[#FAF8F4]'
                : 'text-[#68635B] hover:text-[#1B1A18]'
            }`}
          >
            Check Date Availability
          </button>
        </div>
      </div>

      {Object.keys(errors).length > 0 && (
        <div
          className="flex items-start gap-2.5 p-4 bg-[#F3ECE1] border border-[#9F7E49] text-sm text-[#1B1A18]"
          role="alert"
        >
          <AlertCircle className="w-4 h-4 text-[#7A5E31] shrink-0 mt-0.5" />
          <span>Please review the highlighted fields below before submitting.</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Customer Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-medium uppercase tracking-wider text-[#2E2C28]"
          >
            Customer Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Chinedu & Amaka Okafor"
            aria-invalid={Boolean(errors.name)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C1] text-[#1B1A18] placeholder:text-[#9A9388] focus:outline-none focus:border-[#1B1A18]"
          />
          {errors.name && (
            <p className="text-xs text-[#8C3B2B] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.name}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-medium uppercase tracking-wider text-[#2E2C28]"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+234 800 000 0000"
            aria-invalid={Boolean(errors.phone)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C1] text-[#1B1A18] placeholder:text-[#9A9388] focus:outline-none focus:border-[#1B1A18] tabular-nums"
          />
          {errors.phone && (
            <p className="text-xs text-[#8C3B2B] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.phone}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-medium uppercase tracking-wider text-[#2E2C28]"
          >
            Email Address *
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C1] text-[#1B1A18] placeholder:text-[#9A9388] focus:outline-none focus:border-[#1B1A18]"
          />
          {errors.email && (
            <p className="text-xs text-[#8C3B2B] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Type of Event */}
        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-event-type"
            className="block text-xs font-medium uppercase tracking-wider text-[#2E2C28]"
          >
            Type of Event *
          </label>
          <select
            id="enquiry-event-type"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            aria-invalid={Boolean(errors.eventType)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C1] text-[#1B1A18] focus:outline-none focus:border-[#1B1A18]"
          >
            {EVENT_TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.eventType && (
            <p className="text-xs text-[#8C3B2B] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.eventType}
            </p>
          )}
        </div>

        {/* Preferred Date */}
        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-date"
            className="block text-xs font-medium uppercase tracking-wider text-[#2E2C28]"
          >
            Preferred Event Date *
          </label>
          <div className="relative">
            <input
              id="enquiry-date"
              type="date"
              min={todayIso}
              required
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              aria-invalid={Boolean(errors.preferredDate)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C1] text-[#1B1A18] focus:outline-none focus:border-[#1B1A18] tabular-nums"
            />
          </div>
          {errors.preferredDate && (
            <p className="text-xs text-[#8C3B2B] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.preferredDate}
            </p>
          )}
        </div>

        {/* Number of Expected Guests */}
        <div className="space-y-1.5">
          <label
            htmlFor="enquiry-guests"
            className="block text-xs font-medium uppercase tracking-wider text-[#2E2C28]"
          >
            Expected Guests *
          </label>
          <input
            id="enquiry-guests"
            type="number"
            min={1}
            max={3000}
            required
            value={guestCount}
            onChange={(e) => setGuestCount(e.target.value)}
            placeholder="e.g. 450"
            aria-invalid={Boolean(errors.guestCount)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C1] text-[#1B1A18] placeholder:text-[#9A9388] focus:outline-none focus:border-[#1B1A18] tabular-nums"
          />
          {errors.guestCount && (
            <p className="text-xs text-[#8C3B2B] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.guestCount}
            </p>
          )}
        </div>
      </div>

      {guestRecommendation && (
        <p className="text-xs text-[#7A5E31] bg-[#F3ECE1] px-3.5 py-2.5 border border-[#E2D8C7]">
          {guestRecommendation}
        </p>
      )}

      {/* Preferred Space */}
      <div className="space-y-1.5">
        <label
          htmlFor="enquiry-space"
          className="block text-xs font-medium uppercase tracking-wider text-[#2E2C28]"
        >
          Preferred Event Space (Optional)
        </label>
        <select
          id="enquiry-space"
          value={preferredSpace}
          onChange={(e) => setPreferredSpace(e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C1] text-[#1B1A18] focus:outline-none focus:border-[#1B1A18]"
        >
          <option value="">Recommend the best hall for my guest count</option>
          {EVENT_SPACES.map((space) => (
            <option key={space.id} value={space.name}>
              {space.name} ({space.banquetCapacity})
            </option>
          ))}
        </select>
      </div>

      {/* Additional Message */}
      <div className="space-y-1.5">
        <label
          htmlFor="enquiry-message"
          className="block text-xs font-medium uppercase tracking-wider text-[#2E2C28]"
        >
          Additional Message & Requirements
        </label>
        <textarea
          id="enquiry-message"
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share preferred seating layout (banquet/theater), preferred inspection day, or production requirements."
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D0C1] text-[#1B1A18] placeholder:text-[#9A9388] focus:outline-none focus:border-[#1B1A18]"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-medium tracking-wider uppercase bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Calendar className="w-4 h-4 text-[#C6A873]" />
          {enquiryMode === 'tour' ? 'Confirm Tour Request' : 'Submit Availability Enquiry'}
        </button>

        <a
          href={`https://wa.me/${VENUE_INFO.whatsappNumber}?text=${encodeURIComponent(
            'Hello Diva Event Centre, I would like to enquire about availability and tour scheduling.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#7A5E31] hover:text-[#1B1A18] transition-colors whitespace-nowrap shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          Prefer instant chat? Message on WhatsApp
        </a>
      </div>
    </form>
  );
}
