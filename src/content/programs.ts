export interface ShelterProgram {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export const PROGRAMS: ShelterProgram[] = [
  {
    id: 'tales-with-tails',
    title: 'Tales with Tails',
    summary: 'Reading to animals, with Casper College.',
    detail: '[Program schedule and sign-up details, supplied by the shelter]',
  },
  {
    id: 'summer-youth',
    title: 'Summer Youth Program',
    summary: 'Youth humane education program offered in the summer.',
    detail: '[Dates and age range, supplied by the shelter]',
  },
  {
    id: 'vaccination-clinics',
    title: 'Vaccination clinics',
    summary: 'Low-cost clinics held 3 to 4 times a year with a brief wellness exam.',
    detail: 'Vaccines listed: Rabies, Canine DHPP, Canine Bordetella, Feline FVRCP. Call 307-265-5439 for dates.',
  },
  {
    id: 'pet-pantry',
    title: 'Pet Pantry',
    summary: 'Community pet food assistance through the shelter.',
    detail: 'Call the shelter at 307-265-5439 for current availability.',
  },
  {
    id: 'community-service',
    title: 'Community service partnership',
    summary: 'Local partnership supporting community service hours at the shelter.',
    detail: '[Eligibility and contact instructions, supplied by the shelter]',
  },
];
