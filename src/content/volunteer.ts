export type VolunteerCategory = 'all' | 'dogs' | 'cats' | 'groups' | 'events';

export interface VolunteerRole {
  id: string;
  title: string;
  categories: Exclude<VolunteerCategory, 'all'>[];
  summary: string;
}

export const VOLUNTEER_ROLES: VolunteerRole[] = [
  {
    id: 'small-dog-socializer',
    title: 'Small Dog Socializer/Walker',
    categories: ['dogs'],
    summary: 'Spend calm time walking and socializing smaller dogs in shelter care.',
  },
  {
    id: 'large-dog-socializer',
    title: 'Large Dog Socializer/Walker',
    categories: ['dogs'],
    summary: 'Help larger dogs get daily exercise, attention, and leash time.',
  },
  {
    id: 'dog-special-needs',
    title: 'Dog Special Needs',
    categories: ['dogs'],
    summary: 'Extra patience and gentle companionship for dogs needing added support.',
  },
  {
    id: 'dog-field-trips',
    title: 'Field Trips for Dogs',
    categories: ['dogs'],
    summary: 'Take a shelter dog out for a break from the kennel. [Eligibility details supplied by the shelter]',
  },
  {
    id: 'cat-socializer',
    title: 'Cat Socializer',
    categories: ['cats'],
    summary: 'Visit, play, and help cats feel comfortable meeting visitors.',
  },
  {
    id: 'cat-special-needs',
    title: 'Cat Special Needs',
    categories: ['cats'],
    summary: 'Quiet care and steady comfort for cats requiring special attention.',
  },
  {
    id: 'kitten-care',
    title: 'Kitten Care',
    categories: ['cats'],
    summary: 'Assist with safe handling and socialization for young kittens.',
  },
  {
    id: 'foster-special-needs',
    title: 'Foster (special-needs cases only)',
    categories: ['dogs', 'cats'],
    summary: 'Temporary home care reserved for special-needs cases.',
  },
  {
    id: 'group-volunteering',
    title: 'Group volunteering',
    categories: ['groups'],
    summary: 'Coordinate a volunteer visit with a local group or team.',
  },
  {
    id: 'fundraising-events',
    title: 'Fundraising and events',
    categories: ['events', 'groups'],
    summary: 'Help at community fundraisers and shelter outreach events.',
  },
];
