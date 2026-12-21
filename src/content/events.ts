export interface ShelterEvent {
  id: string;
  title: string;
  dateDisplay: string;
  timeDisplay: string;
  startIso: string;
  endIso: string;
  locationName: string;
  locationAddress: string;
  mapsUrl: string;
  description: string;
}

export const EVENTS: ShelterEvent[] = [
  {
    id: 'yappy-hour-2027',
    title: '5th Annual Yappy Hour',
    dateDisplay: 'February 7, 2027',
    timeDisplay: '1:00 pm to 5:00 pm',
    startIso: '2027-02-07T13:00:00-07:00',
    endIso: '2027-02-07T17:00:00-07:00',
    locationName: 'Backwards Distilling Company',
    locationAddress: '214 S Wolcott, Casper, WY',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=214+S+Wolcott,+Casper,+WY',
    description:
      'Community gathering in support of Casper Humane Society. [Additional event details supplied by the shelter.]',
  },
];

export function buildEventIcs(event: ShelterEvent): string {
  const formatUtc = (iso: string) => {
    const d = new Date(iso);
    return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  };

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Casper Humane Society Redesign Concept//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}@casper-humane-society-concept`,
    `DTSTAMP:${formatUtc(new Date().toISOString())}`,
    `DTSTART:${formatUtc(event.startIso)}`,
    `DTEND:${formatUtc(event.endIso)}`,
    `SUMMARY:${event.title}`,
    `LOCATION:${event.locationName}, ${event.locationAddress}`,
    `DESCRIPTION:${event.description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.join('\r\n');
}
