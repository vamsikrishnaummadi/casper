import { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { VOLUNTEER_ROLES, type VolunteerCategory } from '../content/volunteer';
import { SITE } from '../content/site';
import { usePageMeta } from '../hooks/usePageMeta';

const ROLE_FILTERS: { id: VolunteerCategory; label: string }[] = [
  { id: 'all', label: 'All roles' },
  { id: 'dogs', label: 'Dogs' },
  { id: 'cats', label: 'Cats' },
  { id: 'groups', label: 'Groups' },
  { id: 'events', label: 'Events' },
];

export function VolunteerPage() {
  usePageMeta({
    title: 'Volunteer — Casper Humane Society (Concept)',
    description:
      'Volunteer orientation every Sunday and Thursday at 1:00 pm. Browse roles for dogs, cats, groups, and events.',
  });

  const [filter, setFilter] = useState<VolunteerCategory>('all');

  const visibleRoles = useMemo(() => {
    if (filter === 'all') return VOLUNTEER_ROLES;
    return VOLUNTEER_ROLES.filter((role) => role.categories.includes(filter));
  }, [filter]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl sm:text-5xl text-[#14231B]">Volunteer with us</h1>
        <p className="mt-3 text-[#3B4C43]">
          Every role helps animals feel safe, socialized, and ready for a permanent home.
        </p>
      </header>

      {/* Orientation callout */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#DDF7E5] border border-[#B8DEC4] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl text-[#14231B]">
            Orientation and safety training
          </h2>
          <p className="text-[#14231B] font-semibold">
            Every Sunday and Thursday at 1:00 pm at the shelter ({SITE.address}).
          </p>
          <p className="text-sm text-[#14231B]/90">
            Orientation is required for all volunteers. Under 18s must come with a parent or legal
            guardian.
          </p>
        </div>

        <a
          href={SITE.officialVolunteerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold whitespace-nowrap shrink-0"
        >
          <span>Register for orientation</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </section>

      {/* Filterable role cards */}
      <section aria-labelledby="roles-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 id="roles-heading" className="font-display text-3xl text-[#14231B]">
            Volunteer roles
          </h2>

          <div
            role="group"
            aria-label="Filter volunteer roles"
            className="flex flex-wrap items-center gap-2"
          >
            {ROLE_FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.id)}
                  className={`min-h-[44px] px-4 rounded-full text-sm font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B6B3A] text-[#FFFFFF] border-[#0B6B3A]'
                      : 'bg-[#FFFFFF] text-[#14231B] border-[#B8C7BD] hover:border-[#0B6B3A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <p aria-live="polite" className="mt-4 text-sm font-semibold text-[#3B4C43] tabular-nums">
          Showing {visibleRoles.length} {visibleRoles.length === 1 ? 'role' : 'roles'}
        </p>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleRoles.map((role) => (
            <article
              key={role.id}
              className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8] flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-xl text-[#14231B]">{role.title}</h3>
                <p className="mt-2 text-sm text-[#3B4C43]">{role.summary}</p>
              </div>
              <p className="mt-4 pt-3 border-t border-[#E6EFE9] text-xs font-bold text-[#0B6B3A] capitalize">
                {role.categories.join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
