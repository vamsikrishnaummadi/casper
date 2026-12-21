export type DonationFrequency = 'once' | 'monthly';

export interface DonationPurpose {
  id: string;
  label: string;
  shortButtonLabel: string;
  description: string;
}

export const DONATION_PURPOSES: DonationPurpose[] = [
  {
    id: 'needed-most',
    label: 'Where needed most',
    shortButtonLabel: 'where needed most',
    description: 'Direct support for shelter operations and daily care.',
  },
  {
    id: 'medical',
    label: 'Medical and spay/neuter',
    shortButtonLabel: 'medical and spay/neuter',
    description: 'Helps support veterinary care, vaccines, and altering.',
  },
  {
    id: 'food-care',
    label: 'Food and daily care',
    shortButtonLabel: 'food and daily care',
    description: 'Helps cover meals, bedding, and everyday comfort for animals in care.',
  },
  {
    id: 'in-memory',
    label: 'In memory of',
    shortButtonLabel: 'in memory of a loved one',
    description: 'Make a tribute gift on the official donation page.',
  },
  {
    id: 'in-honour',
    label: 'In honour of',
    shortButtonLabel: 'in honour of someone special',
    description: 'Celebrate a person or pet with a gift to the shelter.',
  },
];

export const OTHER_WAYS_TO_GIVE = [
  {
    title: 'Wish list',
    description:
      'Supplies such as food, litter, towels, and cleaning items help keep daily care running smoothly. [Current wish list link, supplied by the shelter]',
  },
  {
    title: 'Kuranda shelter beds',
    description:
      'Donate raised, washable beds designed for shelter kennels. [Direct Kuranda link, supplied by the shelter]',
  },
  {
    title: 'Can recycling',
    description:
      'Recycle aluminium cans through the shelter’s account at Wyoming Steel and Recycling Inc.',
  },
  {
    title: 'Legacy gifts and Endowment Fund',
    description:
      'Support long-term care for Casper animals through planned giving and the Endowment Fund. [Details supplied by the shelter]',
  },
];
