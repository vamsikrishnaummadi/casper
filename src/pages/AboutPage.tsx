import { MapPin, Phone } from 'lucide-react';
import { SITE } from '../content/site';
import { getShelterOpenStatus } from '../utils/hours';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta({
    title: 'About — Casper Humane Society (Concept)',
    description:
      'History timeline from 1956, funding facts, memberships, contact details, and labelled placeholders for staff and board.',
  });

  const status = getShelterOpenStatus();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-3">
          <h1 className="font-display text-4xl sm:text-5xl text-[#14231B]">
            About Casper Humane Society
          </h1>
          <p className="text-[#3B4C43]">{SITE.statusSummary}</p>
          <p className="text-[#3B4C43]">
            The shelter is home to more than 100 animals on any given day and finds homes for over
            600 animals a year on average.
          </p>
        </div>
        <div className="lg:col-span-5">
          <img
            src={SITE.aboutImage}
            alt={SITE.aboutImageAlt}
            width={640}
            height={360}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-auto aspect-[16/10] rounded-3xl object-cover object-[22%_center] border border-[#D4DFD8]"
          />
        </div>
      </header>

      {/* History Timeline */}
      <section aria-labelledby="history-heading">
        <h2 id="history-heading" className="font-display text-3xl text-[#14231B]">
          Our history
        </h2>
        <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SITE.historyTimeline.map((entry) => (
            <li
              key={entry.year}
              className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8]"
            >
              <p className="font-display text-3xl font-bold text-[#0B6B3A] tabular-nums">
                {entry.year}
              </p>
              <p className="mt-2 text-sm text-[#3B4C43]">{entry.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Funding & Recognition (plain text only) */}
      <section
        aria-labelledby="funding-heading"
        className="p-6 sm:p-8 rounded-3xl bg-[#DDF7E5] border border-[#B8DEC4] grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        <div>
          <h2 id="funding-heading" className="font-display text-2xl sm:text-3xl text-[#14231B]">
            How the shelter is funded
          </h2>
          <p className="mt-2 text-[#14231B]">
            Casper Humane Society is a 501(c)(3) non-profit, no-kill shelter with no government
            funding. Operations rely on donors, community support, and adoption fees.
          </p>
        </div>
        <div>
          <h3 className="font-display text-2xl text-[#14231B]">
            Memberships and transparency
          </h3>
          <ul className="mt-2 space-y-1.5 text-sm font-semibold text-[#14231B] list-disc pl-5">
            {SITE.memberships.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Staff and Board placeholders */}
      <section aria-labelledby="people-heading" className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-dashed border-[#B8C7BD]">
          <h2 id="people-heading" className="font-display text-2xl text-[#14231B]">
            Staff
          </h2>
          <p className="mt-2 text-sm text-[#3B4C43]">{SITE.staffPlaceholder}</p>
        </div>
        <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-dashed border-[#B8C7BD]">
          <h2 className="font-display text-2xl text-[#14231B]">Board</h2>
          <p className="mt-2 text-sm text-[#3B4C43]">{SITE.boardPlaceholder}</p>
        </div>
      </section>

      {/* Contact & hours */}
      <section
        aria-labelledby="contact-heading"
        className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8] grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="space-y-2">
          <h2 id="contact-heading" className="font-display text-2xl text-[#14231B]">
            Visit and contact
          </h2>
          <p className="font-bold text-[#14231B]">{SITE.address}</p>
          <p className="text-sm text-[#3B4C43]">
            {status.label} · {SITE.hoursShort}
          </p>
          <p className="text-sm text-[#3B4C43]">
            {SITE.hoursClosed}. {SITE.holidayNote}.
          </p>
          <p>
            <a href={SITE.emailHref} className="font-bold text-[#0B6B3A] underline">
              {SITE.email}
            </a>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 md:justify-end">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{SITE.phoneDisplay}</span>
          </a>
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border-2 border-[#0B6B3A] text-[#0B6B3A] font-bold hover:bg-[#DDF7E5]"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Map link</span>
          </a>
        </div>
      </section>
    </div>
  );
}
