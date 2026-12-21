import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { HOME_HELP_TILES, SITE } from '../content/site';
import { ADOPTION_STEPS } from '../content/fees';
import { EVENTS } from '../content/events';
import type { PetRecord } from '../content/pets';
import { getPets } from '../services/pets';
import { getShelterOpenStatus } from '../utils/hours';
import { usePageMeta } from '../hooks/usePageMeta';
import { useFavorites } from '../hooks/useFavorites';
import { PetCard } from '../components/PetCard';
import { WaveDivider } from '../components/WaveDivider';

export function HomePage() {
  usePageMeta({
    title: 'Casper Humane Society — Unofficial Redesign Concept',
    description:
      'Find your new best friend in Casper, Wyoming. Browse sample adoptable pets, adoption steps, giving options, volunteer roles, and help resources.',
  });

  const [pets, setPets] = useState<PetRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();
  const status = getShelterOpenStatus();

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);
    getPets()
      .then((data) => {
        if (!active) return;
        setPets(data.filter((p) => p.featured).slice(0, 6));
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError(true);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const nextEvent = EVENTS.find((ev) => new Date(ev.endIso).getTime() >= Date.now()) ?? null;

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    setNewsletterDone(true);
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* 1. Signature Organic Wave Hero */}
      <section className="relative bg-[#DDF7E5] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5 relative z-10 animate-fade-up">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-[#14231B]">
                Find your new best friend in Casper
              </h1>
              <p className="text-lg text-[#14231B]/90 max-w-xl leading-relaxed">
                Casper&apos;s no-kill 501(c)(3) shelter has cared for homeless animals since 1956,
                supported by neighbours and donors across Natrona County.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/adopt"
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold transition-colors"
                >
                  <span>Meet the animals</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={SITE.officialDonateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-full bg-[#FFFFFF] hover:bg-[#F3FAF5] text-[#0B6B3A] border-2 border-[#0B6B3A] font-bold transition-colors"
                >
                  <span>Donate</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              {/* Hours, open/closed label & address visible above the fold on desktop */}
              <div className="pt-4 mt-4 border-t border-[#B8DEC4] grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#14231B]">
                <div className="flex items-start gap-2">
                  <Clock className="w-5 h-5 text-[#0B6B3A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold">
                      {status.label} · {SITE.hoursShort}
                    </p>
                    <p className="text-[#3B4C43]">{SITE.holidayNote}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-[#0B6B3A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold">{SITE.address}</p>
                    <a
                      href={SITE.phoneHref}
                      className="text-[#0B6B3A] font-bold underline underline-offset-4 tabular-nums"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero photo overlapping the organic wave */}
            <div className="lg:col-span-6 relative z-10 lg:-mb-20">
              <div className="relative rounded-3xl overflow-hidden border-4 border-[#FFFFFF] bg-[#FFFFFF] shadow-sm">
                <img
                  src={SITE.heroImage}
                  alt={SITE.heroImageAlt}
                  width={800}
                  height={600}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto aspect-[4/3] object-cover object-center"
                />
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -z-10 -bottom-4 -left-4 w-28 h-28 rounded-full bg-[#0DC062]"
              />
            </div>
          </div>
        </div>

        {/* Large organic wave edge */}
        <div aria-hidden="true" className="w-full overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="block w-full h-14 sm:h-24"
          >
            <path
              d="M0,64 C280,128 560,0 880,68 C1140,122 1320,38 1440,56 L1440,120 L0,120 Z"
              fill="#FBFAF6"
            />
          </svg>
        </div>
      </section>

      {/* 2. Quick finder: Dogs, Cats, Small animals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 lg:pt-20 pb-12">
        <h2 className="font-display text-2xl sm:text-3xl text-[#14231B]">
          Browse by animal
        </h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Dogs', to: '/adopt?species=dog', copy: 'Adult dogs and puppies' },
            { label: 'Cats', to: '/adopt?species=cat', copy: 'Adult cats and kittens' },
            {
              label: 'Small animals',
              to: '/adopt?species=small',
              copy: 'Rabbits, guinea pigs, birds, and more',
            },
          ].map((tile) => (
            <Link
              key={tile.label}
              to={tile.to}
              className="group p-6 rounded-2xl bg-[#FFFFFF] border-2 border-[#D4DFD8] hover:border-[#0B6B3A] transition-colors flex items-center justify-between gap-4 min-h-[88px]"
            >
              <div>
                <span className="block font-display text-2xl text-[#14231B] group-hover:text-[#0B6B3A]">
                  {tile.label}
                </span>
                <span className="block text-sm text-[#3B4C43] mt-0.5">{tile.copy}</span>
              </div>
              <ArrowRight
                className="w-6 h-6 text-[#0B6B3A] shrink-0 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Row of 6 sample adoptable pets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-3xl text-[#14231B]">
              Sample pets looking for homes
            </h2>
            <p className="text-[#3B4C43] mt-1">
              Placeholder listings for this concept. Call{' '}
              <a href={SITE.phoneHref} className="font-bold text-[#0B6B3A] underline tabular-nums">
                {SITE.phoneDisplay}
              </a>{' '}
              for today&apos;s real animals.
            </p>
          </div>
          <Link
            to="/adopt"
            className="inline-flex items-center gap-1.5 min-h-[44px] font-bold text-[#0B6B3A] hover:underline underline-offset-4"
          >
            <span>See all</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {loading && (
          <div role="status" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[360px] rounded-2xl bg-[#EEF4F0] border border-[#D4DFD8]"
              />
            ))}
          </div>
        )}

        {error && (
          <div role="alert" className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8]">
            <p className="font-bold text-[#14231B]">Could not load sample pets right now.</p>
            <p className="text-sm text-[#3B4C43] mt-1">
              Please call the shelter at {SITE.phoneDisplay} or refresh the page.
            </p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pets.map((pet) => (
              <PetCard
                key={pet.id}
                pet={pet}
                isFavorite={isFavorite(pet.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </section>

      <WaveDivider bottomColor="#DDF7E5" />

      {/* 4. "I need help with..." tiles */}
      <section className="bg-[#DDF7E5] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-3xl text-[#14231B]">I need help with...</h2>
          <p className="mt-2 text-[#14231B]/90 max-w-2xl">
            Quick local numbers and resources if you have lost a pet, need food help, or are looking
            for low-cost care.
          </p>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HOME_HELP_TILES.map((tile) => (
              <Link
                key={tile.title}
                to={tile.href}
                className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#B8DEC4] hover:border-[#0B6B3A] transition-colors flex flex-col justify-between min-h-[128px]"
              >
                <div>
                  <h3 className="font-display text-xl text-[#0B6B3A]">{tile.title}</h3>
                  <p className="mt-1.5 text-sm text-[#3B4C43]">{tile.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider topColor="#DDF7E5" bottomColor="#FBFAF6" flip />

      {/* 5. Adoption in 5 steps (short version) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl text-[#14231B]">Adoption in 5 steps</h2>
            <p className="mt-1 text-[#3B4C43]">
              Meet your pet first. Applications are completed on paper at the shelter.
            </p>
          </div>
          <Link
            to="/adoption-process"
            className="inline-flex items-center gap-1.5 min-h-[44px] font-bold text-[#0B6B3A] hover:underline underline-offset-4"
          >
            <span>See checklist and fees</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ADOPTION_STEPS.map((item) => (
            <li
              key={item.step}
              className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8] flex flex-col"
            >
              <span className="w-9 h-9 rounded-full bg-[#0DC062] text-[#14231B] font-display font-bold flex items-center justify-center tabular-nums">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-xl text-[#14231B]">{item.title}</h3>
              <p className="mt-1.5 text-sm text-[#3B4C43]">{item.short}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 6. Impact strip (only facts from prompt) */}
      <section className="bg-[#0B6B3A] text-[#FFFFFF] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {SITE.impactStats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl sm:text-4xl font-bold text-[#DDF7E5] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-sm sm:text-base text-[#FFFFFF]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Ways to give */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-3xl text-[#14231B]">Ways to give</h2>
            <p className="mt-1 text-[#3B4C43]">
              No government funding — the shelter relies on donors.
            </p>
          </div>
          <Link
            to="/give"
            className="inline-flex items-center gap-1.5 min-h-[44px] font-bold text-[#0B6B3A] hover:underline underline-offset-4"
          >
            <span>Explore giving options</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: 'Monthly',
              copy: 'Provide steady support for daily care all year long.',
              to: '/give?frequency=monthly',
            },
            {
              title: 'Medical fund',
              copy: 'Help support medical care, vaccines, and spay/neuter services.',
              to: '/give?purpose=medical',
            },
            {
              title: 'Wish list',
              copy: 'Drop off food, supplies, or learn about Kuranda shelter beds.',
              to: '/give#other-ways',
            },
          ].map((way) => (
            <Link
              key={way.title}
              to={way.to}
              className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8] hover:border-[#0B6B3A] transition-colors flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-2xl text-[#14231B]">{way.title}</h3>
                <p className="mt-2 text-sm text-[#3B4C43]">{way.copy}</p>
              </div>
              <span className="mt-5 font-bold text-[#0B6B3A] inline-flex items-center gap-1">
                <span>Learn more</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Next event + Newsletter sign-up demo */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-7 rounded-2xl bg-[#DDF7E5] border border-[#B8DEC4] flex flex-col justify-between">
          <div>
            <p className="text-sm font-bold text-[#0B6B3A]">Next event</p>
            {nextEvent ? (
              <>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl text-[#14231B]">
                  {nextEvent.title}
                </h2>
                <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#14231B] tabular-nums">
                  <Calendar className="w-4 h-4 text-[#0B6B3A]" aria-hidden="true" />
                  <span>
                    {nextEvent.dateDisplay} · {nextEvent.timeDisplay}
                  </span>
                </p>
                <p className="mt-1 text-sm text-[#14231B]/90">
                  {nextEvent.locationName}, {nextEvent.locationAddress}
                </p>
              </>
            ) : (
              <p className="mt-2 text-[#14231B]">
                No upcoming events posted yet. Check back soon or call{' '}
                <a href={SITE.phoneHref} className="font-bold underline tabular-nums">
                  {SITE.phoneDisplay}
                </a>
                .
              </p>
            )}
          </div>
          <div className="mt-6">
            <Link
              to="/events"
              className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold"
            >
              View events and programs
            </Link>
          </div>
        </div>

        <div className="p-7 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8]">
          <h2 className="font-display text-2xl sm:text-3xl text-[#14231B]">
            Newsletter updates
          </h2>
          <p className="mt-2 text-sm text-[#3B4C43]">
            Visual demo only. No email addresses are saved or sent.
          </p>

          {newsletterDone ? (
            <p
              role="status"
              className="mt-5 p-4 rounded-xl bg-[#DDF7E5] text-[#14231B] font-bold text-sm"
            >
              Demo only, nothing was sent
            </p>
          ) : (
            <form onSubmit={handleNewsletter} className="mt-5 flex flex-col sm:flex-row gap-3">
              <label htmlFor="home-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="home-newsletter-email"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 min-h-[48px] px-4 rounded-xl border border-[#B8C7BD] bg-[#FBFAF6] text-[#14231B]"
              />
              <button
                type="submit"
                className="min-h-[48px] px-6 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold whitespace-nowrap cursor-pointer"
              >
                Sign up
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Honest placeholder slot for future adopter story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="p-6 rounded-2xl border border-dashed border-[#B8C7BD] bg-[#FFFFFF] text-center">
          <p className="text-sm font-semibold text-[#3B4C43]">{SITE.adopterStoryPlaceholder}</p>
        </div>
      </section>
    </div>
  );
}
