import { ExternalLink, Phone } from 'lucide-react';
import { LOST_PET_CONTACTS, REHOMING_LINKS, VACCINE_LIST } from '../content/resources';
import { SITE } from '../content/site';
import { usePageMeta } from '../hooks/usePageMeta';

export function HelpPage() {
  usePageMeta({
    title: 'Get Help — Casper Humane Society (Concept)',
    description:
      'Local help organised by problem: lost pets, rehoming, Pet Pantry food assistance, low-cost vaccines, and spay/neuter vouchers.',
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl sm:text-5xl text-[#14231B]">Get help</h1>
        <p className="mt-3 text-[#3B4C43]">
          Resources organised by what you need right now, with direct tap-to-call phone numbers for
          Casper area services.
        </p>
      </header>

      {/* Lost a pet */}
      <section
        id="lost-pet"
        aria-labelledby="lost-pet-heading"
        className="p-6 sm:p-8 rounded-3xl bg-[#DDF7E5] border border-[#B8DEC4]"
      >
        <h2 id="lost-pet-heading" className="font-display text-3xl text-[#14231B]">
          Lost a pet
        </h2>
        <p className="mt-2 text-[#14231B]">
          Call local shelters and animal control offices right away:
        </p>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {LOST_PET_CONTACTS.map((contact) => (
            <a
              key={contact.phoneDisplay}
              href={contact.phoneHref}
              className="min-h-[72px] p-5 rounded-2xl bg-[#FFFFFF] border-2 border-[#0B6B3A] hover:bg-[#F1FAF4] flex items-center justify-between gap-4 transition-colors"
            >
              <div>
                <span className="block font-bold text-[#14231B]">{contact.name}</span>
                <span className="block text-lg font-display font-bold text-[#0B6B3A] tabular-nums">
                  {contact.phoneDisplay}
                </span>
              </div>
              <Phone className="w-6 h-6 text-[#0B6B3A] shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      {/* Rehoming */}
      <section
        id="rehoming"
        aria-labelledby="rehoming-heading"
        className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8]"
      >
        <h2 id="rehoming-heading" className="font-display text-3xl text-[#14231B]">
          Rehoming a pet
        </h2>
        <p className="mt-2 text-[#3B4C43]">
          These direct rehoming websites help pet owners place animals directly into new homes:
        </p>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {REHOMING_LINKS.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[72px] p-5 rounded-2xl border border-[#B8C7BD] hover:border-[#0B6B3A] flex items-center justify-between gap-3"
            >
              <div>
                <span className="block font-bold text-[#0B6B3A]">{link.label}</span>
                <span className="block text-sm text-[#3B4C43] mt-0.5">{link.description}</span>
              </div>
              <ExternalLink className="w-5 h-5 text-[#0B6B3A] shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      {/* Pet food */}
      <section
        id="pet-food"
        aria-labelledby="pet-food-heading"
        className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8] flex flex-col sm:flex-row sm:items-center justify-between gap-5"
      >
        <div className="max-w-2xl">
          <h2 id="pet-food-heading" className="font-display text-3xl text-[#14231B]">
            Pet food (Pet Pantry)
          </h2>
          <p className="mt-2 text-[#3B4C43]">
            Call the shelter for current Pet Pantry availability during open hours (
            {SITE.hoursShort}).
          </p>
        </div>
        <a
          href={SITE.phoneHref}
          className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold whitespace-nowrap shrink-0 tabular-nums"
        >
          <Phone className="w-5 h-5" aria-hidden="true" />
          <span>Call {SITE.phoneDisplay}</span>
        </a>
      </section>

      {/* Vaccines */}
      <section
        id="vaccines"
        aria-labelledby="vaccines-heading"
        className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8]"
      >
        <h2 id="vaccines-heading" className="font-display text-3xl text-[#14231B]">
          Low-cost vaccine clinics
        </h2>
        <p className="mt-2 text-[#3B4C43]">
          Held 3 to 4 times a year with a brief wellness exam. Call{' '}
          <a href={SITE.phoneHref} className="font-bold text-[#0B6B3A] underline tabular-nums">
            {SITE.phoneDisplay}
          </a>{' '}
          for upcoming dates.
        </p>
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-base text-[#14231B]">
          {VACCINE_LIST.map((vaccine) => (
            <li
              key={vaccine}
              className="px-4 py-3 rounded-xl bg-[#FBFAF6] border border-[#D4DFD8] font-semibold"
            >
              {vaccine}
            </li>
          ))}
        </ul>
      </section>

      {/* Spay/neuter */}
      <section
        id="spay-neuter"
        aria-labelledby="spay-heading"
        className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8]"
      >
        <h2 id="spay-heading" className="font-display text-3xl text-[#14231B]">
          Spay and neuter vouchers
        </h2>
        <p className="mt-2 text-[#3B4C43]">
          Central Wyoming Spay and Neuter Foundation offers voucher assistance. Please note that it
          is a separate, unaffiliated organisation.
        </p>
      </section>

      {/* End-of-life care placeholder */}
      <section
        id="end-of-life"
        aria-labelledby="eol-heading"
        className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-dashed border-[#B8C7BD]"
      >
        <h2 id="eol-heading" className="font-display text-2xl text-[#14231B]">
          End-of-life care
        </h2>
        <p className="mt-2 text-[#3B4C43]">
          [Local end-of-life care resources and phone numbers, supplied by the shelter]
        </p>
      </section>

      {/* Official full resource list */}
      <div className="pt-2">
        <a
          href={SITE.officialResourcesUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold"
        >
          <span>Full resource list</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
