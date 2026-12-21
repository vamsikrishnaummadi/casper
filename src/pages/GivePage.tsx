import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import {
  DONATION_PURPOSES,
  OTHER_WAYS_TO_GIVE,
  type DonationFrequency,
} from '../content/donations';
import { SITE } from '../content/site';
import { usePageMeta } from '../hooks/usePageMeta';

export function GivePage() {
  usePageMeta({
    title: 'Give — Casper Humane Society (Concept)',
    description:
      'Choose a one-time or monthly gift purpose and open the official Casper Humane Society donation page. Also explore wish lists, Kuranda beds, can recycling, and legacy gifts.',
  });

  const [searchParams] = useSearchParams();
  const initialFreq: DonationFrequency =
    searchParams.get('frequency') === 'monthly' ? 'monthly' : 'once';
  const initialPurposeParam = searchParams.get('purpose') ?? '';
  const matchedPurpose = DONATION_PURPOSES.find((p) => p.id === initialPurposeParam);

  const [frequency, setFrequency] = useState<DonationFrequency>(initialFreq);
  const [purposeId, setPurposeId] = useState<string>(matchedPurpose?.id ?? DONATION_PURPOSES[0].id);

  const activePurpose =
    DONATION_PURPOSES.find((p) => p.id === purposeId) ?? DONATION_PURPOSES[0];

  const buttonLabel =
    frequency === 'monthly'
      ? `Give monthly for ${activePurpose.shortButtonLabel}`
      : `Give once for ${activePurpose.shortButtonLabel}`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl sm:text-5xl text-[#14231B]">
          Give to Casper&apos;s animals
        </h1>
        <p className="mt-3 text-[#3B4C43]">
          Casper Humane Society is a 501(c)(3) non-profit receiving no government funding. Donations
          are tax deductible.
        </p>
        <p className="mt-2 text-sm font-semibold text-[#0B6B3A]">
          This concept collects no money. Clicking donate opens the official shelter donation page in
          a new tab.
        </p>
      </header>

      {/* Guided choice */}
      <section
        aria-labelledby="give-picker-heading"
        className="p-6 sm:p-8 rounded-3xl bg-[#DDF7E5] border border-[#B8DEC4] space-y-8"
      >
        <div>
          <h2 id="give-picker-heading" className="font-display text-2xl sm:text-3xl text-[#14231B]">
            1. Choose how often you would like to give
          </h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3" role="group" aria-label="Donation frequency">
            {[
              { id: 'once' as const, label: 'Give once', copy: 'A single gift today' },
              { id: 'monthly' as const, label: 'Give monthly', copy: 'Steady support every month' },
            ].map((option) => {
              const selected = frequency === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFrequency(option.id)}
                  className={`min-h-[72px] p-5 rounded-2xl border-2 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#0B6B3A] text-[#FFFFFF] border-[#0B6B3A]'
                      : 'bg-[#FFFFFF] text-[#14231B] border-[#B8DEC4] hover:border-[#0B6B3A]'
                  }`}
                >
                  <span className="block font-display text-xl font-bold">{option.label}</span>
                  <span
                    className={`block text-sm mt-0.5 ${
                      selected ? 'text-[#DDF7E5]' : 'text-[#3B4C43]'
                    }`}
                  >
                    {option.copy}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-[#14231B]">
            2. Choose a purpose
          </h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" role="group" aria-label="Donation purpose">
            {DONATION_PURPOSES.map((purpose) => {
              const selected = purposeId === purpose.id;
              return (
                <button
                  key={purpose.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setPurposeId(purpose.id)}
                  className={`min-h-[84px] p-4 rounded-2xl border-2 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#FFFFFF] border-[#0B6B3A] text-[#14231B]'
                      : 'bg-[#FFFFFF]/80 border-[#B8DEC4] text-[#14231B] hover:border-[#0B6B3A]'
                  }`}
                >
                  <span className="block font-bold text-[#0B6B3A]">{purpose.label}</span>
                  <span className="block text-sm text-[#3B4C43] mt-1">{purpose.description}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-[#B8DEC4] flex flex-col sm:flex-row sm:items-center gap-4">
          <a
            href={SITE.officialDonateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold text-base transition-colors"
          >
            <span>{buttonLabel}</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
          <span className="text-sm text-[#14231B]">
            Opens casper-humane-society.org/donation-options in a new tab.
          </span>
        </div>
      </section>

      {/* Other ways to give */}
      <section id="other-ways" aria-labelledby="other-ways-heading">
        <h2 id="other-ways-heading" className="font-display text-3xl text-[#14231B]">
          Other ways to help
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {OTHER_WAYS_TO_GIVE.map((item) => (
            <article
              key={item.title}
              className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8]"
            >
              <h3 className="font-display text-2xl text-[#0B6B3A]">{item.title}</h3>
              <p className="mt-2 text-[#3B4C43]">{item.description}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-[#3B4C43]">
          Donations are tax deductible. Questions about gifts or drop-offs? Call{' '}
          <a href={SITE.phoneHref} className="font-bold text-[#0B6B3A] underline tabular-nums">
            {SITE.phoneDisplay}
          </a>{' '}
          or email{' '}
          <a href={SITE.emailHref} className="font-bold text-[#0B6B3A] underline">
            {SITE.email}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
