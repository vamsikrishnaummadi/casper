export const SITE = {
  name: 'Casper Humane Society',
  shortName: 'CHS',
  unofficialBarText:
    'Unofficial redesign concept. Not affiliated with Casper Humane Society.',
  unofficialBarLinkLabel: 'Visit the official site',
  officialUrl: 'https://www.casper-humane-society.org/',
  officialDonateUrl: 'https://www.casper-humane-society.org/donation-options',
  officialVolunteerUrl: 'https://www.casper-humane-society.org/volunteer',
  officialResourcesUrl: 'https://www.casper-humane-society.org/resources',
  address: '849 East E Street, Casper, WY 82601',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=849+East+E+Street,+Casper,+WY+82601',
  phoneDisplay: '307-265-5439',
  phoneHref: 'tel:+13072655439',
  email: 'info.chswyo@gmail.com',
  emailHref: 'mailto:info.chswyo@gmail.com',
  timezone: 'America/Denver',
  hoursShort: 'Tuesday–Saturday, 12:00 pm – 5:00 pm',
  hoursClosed: 'Closed Sunday and Monday',
  holidayNote: 'Holiday hours may differ, please call',
  statusSummary:
    '501(c)(3) non-profit, no-kill shelter. No government funding; relies on donors.',
  heroImage: '/src/assets/images/hero_shelter_bond_1797876250428.jpg',
  heroImageAlt:
    'Placeholder photo showing a smiling person beside a friendly mixed-breed dog outdoors in Wyoming sunlight.',
  aboutImage: '/src/assets/images/program_pet_care_1797876252669.jpg',
  aboutImageAlt:
    'Placeholder photo showing a person walking a rescue dog along a sunny pine-lined trail.',
  social: [
    {
      label: 'Facebook',
      handle: 'facebook.com/CasperHumaneSociety',
      url: 'https://www.facebook.com/CasperHumaneSociety',
    },
    {
      label: 'Instagram',
      handle: 'instagram.com/casper.humane.society',
      url: 'https://www.instagram.com/casper.humane.society',
    },
  ],
  impactStats: [
    { value: '1956', label: 'Serving Casper since' },
    { value: '100+', label: 'Animals in care daily' },
    { value: '600+', label: 'Homes found a year' },
    { value: 'No-kill', label: '501(c)(3) non-profit' },
  ],
  memberships: [
    'Member of the Wyoming Nonprofit Network',
    'Member of the Casper Area Chamber of Commerce',
    'Supported by the Wyoming Community Foundation',
    'Candid Platinum Transparency 2026',
  ],
  historyTimeline: [
    {
      year: '1956',
      description: 'Started when Velma Funda set up a network of foster homes.',
    },
    {
      year: '1969',
      description: 'The shelter site was purchased.',
    },
    {
      year: '1978',
      description: 'A shelter structure was built on the site.',
    },
    {
      year: '2003',
      description: 'The present shelter opened at 849 East E Street.',
    },
  ],
  staffPlaceholder: '[Shelter staff directory and photos, supplied by the shelter]',
  boardPlaceholder: '[Board of Directors names and roles, supplied by the shelter]',
  adopterStoryPlaceholder: '[Adopter story, supplied by the shelter]',
};

export const HOME_HELP_TILES = [
  {
    title: 'Lost pet',
    description: 'Local shelter and animal control phone numbers.',
    href: '/help#lost-pet',
  },
  {
    title: 'Rehoming',
    description: 'Direct rehoming tools when you cannot keep a pet.',
    href: '/help#rehoming',
  },
  {
    title: 'Pet food',
    description: 'Pet Pantry support through the shelter.',
    href: '/help#pet-food',
  },
  {
    title: 'Vaccines',
    description: 'Low-cost clinics held 3 to 4 times a year.',
    href: '/help#vaccines',
  },
  {
    title: 'Spay/neuter',
    description: 'Voucher help from an unaffiliated local foundation.',
    href: '/help#spay-neuter',
  },
  {
    title: 'End-of-life care',
    description: '[Local end-of-life care details, supplied by the shelter]',
    href: '/help#end-of-life',
  },
];
