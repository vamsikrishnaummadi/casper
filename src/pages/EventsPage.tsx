import { Calendar, Download, MapPin } from 'lucide-react';
import { buildEventIcs, EVENTS, type ShelterEvent } from '../content/events';
import { PROGRAMS } from '../content/programs';
import { usePageMeta } from '../hooks/usePageMeta';

function downloadIcs(event: ShelterEvent) {
  const ics = buildEventIcs(event);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function EventsPage() {
  usePageMeta({
    title: 'Programs and Events — Casper Humane Society (Concept)',
    description:
      'Upcoming events including the 5th Annual Yappy Hour, automatic past-event archive, and community programs.',
  });

  const now = Date.now();
  const upcoming = EVENTS.filter((ev) => new Date(ev.endIso).getTime() >= now);
  const past = EVENTS.filter((ev) => new Date(ev.endIso).getTime() < now);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl sm:text-5xl text-[#14231B]">
          Programs and events
        </h1>
        <p className="mt-3 text-[#3B4C43]">
          Community gatherings, fundraisers, and year-round shelter programs in Casper. Past events
          move to the archive automatically.
        </p>
      </header>

      {/* Upcoming events */}
      <section aria-labelledby="upcoming-heading">
        <h2 id="upcoming-heading" className="font-display text-3xl text-[#14231B]">
          Upcoming events
        </h2>

        {upcoming.length === 0 ? (
          <p className="mt-4 p-6 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8] text-[#3B4C43]">
            No upcoming events are listed right now. Please check back soon.
          </p>
        ) : (
          <div className="mt-6 space-y-5">
            {upcoming.map((event) => (
              <article
                key={event.id}
                className="p-6 sm:p-8 rounded-3xl bg-[#DDF7E5] border border-[#B8DEC4] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-2xl">
                  <p className="inline-flex items-center gap-2 text-sm font-bold text-[#0B6B3A] tabular-nums">
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {event.dateDisplay} · {event.timeDisplay}
                    </span>
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#14231B]">
                    {event.title}
                  </h3>
                  <p className="inline-flex items-center gap-2 text-base font-semibold text-[#14231B]">
                    <MapPin className="w-4 h-4 text-[#0B6B3A] shrink-0" aria-hidden="true" />
                    <span>
                      {event.locationName}, {event.locationAddress}
                    </span>
                  </p>
                  <p className="text-sm text-[#14231B]/90">{event.description}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => downloadIcs(event)}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold text-sm cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Add to calendar</span>
                  </button>
                  <a
                    href={event.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-full bg-[#FFFFFF] border-2 border-[#0B6B3A] text-[#0B6B3A] font-bold text-sm hover:bg-[#F3FAF5]"
                  >
                    Map link
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Programs */}
      <section aria-labelledby="programs-heading">
        <h2 id="programs-heading" className="font-display text-3xl text-[#14231B]">
          Programs
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8] flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-2xl text-[#0B6B3A]">{program.title}</h3>
                <p className="mt-2 text-[#14231B]">{program.summary}</p>
              </div>
              <p className="mt-4 pt-3 border-t border-[#E6EFE9] text-sm text-[#3B4C43]">
                {program.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Archive */}
      <section aria-labelledby="archive-heading" className="pt-8 border-t border-[#D4DFD8]">
        <h2 id="archive-heading" className="font-display text-2xl text-[#14231B]">
          Past events archive
        </h2>
        {past.length === 0 ? (
          <p className="mt-2 text-sm text-[#3B4C43]">
            Events automatically move here after their end date passes.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {past.map((event) => (
              <li
                key={event.id}
                className="p-4 rounded-xl bg-[#FFFFFF] border border-[#D4DFD8] text-sm"
              >
                <span className="font-bold text-[#14231B]">{event.title}</span> —{' '}
                <span className="text-[#3B4C43] tabular-nums">{event.dateDisplay}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
