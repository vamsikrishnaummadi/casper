import { SITE } from '../content/site';

export interface OpenStatus {
  isOpen: boolean;
  label: 'Open now' | 'Closed';
  detail: string;
}

/**
 * Calculates live Open now / Closed status in America/Denver timezone.
 * Hours: Tuesday to Saturday, 12:00 pm to 5:00 pm. Closed Sunday and Monday.
 */
export function getShelterOpenStatus(now: Date = new Date()): OpenStatus {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: SITE.timezone,
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const hour = hourRaw === 24 ? 0 : hourRaw;

    const openDays = new Set(['Tue', 'Wed', 'Thu', 'Fri', 'Sat']);
    const isOpen = openDays.has(weekday) && hour >= 12 && hour < 17;

    return {
      isOpen,
      label: isOpen ? 'Open now' : 'Closed',
      detail: SITE.hoursShort,
    };
  } catch {
    return {
      isOpen: false,
      label: 'Closed',
      detail: SITE.hoursShort,
    };
  }
}
