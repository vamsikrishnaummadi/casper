export interface FeeRow {
  category: string;
  animal: string;
  fee: string;
  notes: string;
}

export const ADOPTION_STEPS = [
  {
    step: '1',
    title: 'Visit',
    short: 'Stop by Tuesday to Saturday, 12:00 pm to 5:00 pm.',
    detail: 'Visit 849 East E Street during open hours to meet the animals in person.',
  },
  {
    step: '2',
    title: 'Choose an animal',
    short: 'Spend time with the pet before applying.',
    detail:
      'Choose an animal and spend time with it at the shelter. Meeting first is required before an application is given.',
  },
  {
    step: '3',
    title: 'Paper application',
    short: 'Fill out the application at the shelter.',
    detail:
      'Fill out the paper application at the shelter. There is no online adoption application.',
  },
  {
    step: '4',
    title: 'Processing',
    short: 'Typically 1 to 3 business days.',
    detail:
      'Processing typically takes 1 to 3 business days. The shelter reviews one application at a time per animal.',
  },
  {
    step: '5',
    title: 'Finalise',
    short: 'Pay the adoption fee at pick-up.',
    detail: 'If approved, pay the adoption fee when you pick up your new companion.',
  },
];

export const VISIT_CHECKLIST = [
  {
    id: 'photo-id',
    label: 'Valid ID',
    detail: 'Bring a current photo ID to submit your paper application.',
  },
  {
    id: 'landlord-note',
    label: 'Landlord note if renting',
    detail: 'Required before an application is given if you rent your home.',
  },
  {
    id: 'vet-history',
    label: 'Vet history for current or past pets',
    detail: 'Have your veterinarian clinic name or records ready for staff review.',
  },
  {
    id: 'current-pets-care',
    label: 'Current pets up to date on shots and spayed or neutered',
    detail:
      'A history of spaying or neutering your pets is required when applying for young puppies or kittens.',
  },
  {
    id: 'dogs-extra',
    label: 'For dogs: yard check and dog meet-and-greet',
    detail: 'Expect a yard check and a meet-and-greet with your current dog.',
  },
];

export const TEMPORARY_HOUSING_NOTICE =
  'No adoptions to temporary housing, including hotels, motels, campgrounds, multi-student houses or apartments, dormitories or on-campus homes.';

export const ADOPTION_FEES: FeeRow[] = [
  { category: 'Dogs', animal: 'Adult dogs', fee: '$200', notes: 'Includes standard care' },
  {
    category: 'Dogs',
    animal: 'Puppies',
    fee: '$125 + $100 refundable deposit',
    notes: 'Refunded by mail with proof of spay/neuter',
  },
  { category: 'Cats', animal: 'Adult cats', fee: '$100', notes: 'Includes standard care' },
  {
    category: 'Cats',
    animal: 'Kittens',
    fee: '$60 + $100 refundable deposit',
    notes: 'Refunded by mail with proof of spay/neuter',
  },
  {
    category: 'Small mammals',
    animal: 'Ferret, rabbit, chinchilla',
    fee: '$100 each',
    notes: 'See small-animal note below',
  },
  {
    category: 'Small mammals',
    animal: 'Guinea pig',
    fee: '$25',
    notes: 'See small-animal note below',
  },
  {
    category: 'Small mammals',
    animal: 'Hamster, gerbil, rat',
    fee: '$15 each',
    notes: 'See small-animal note below',
  },
  {
    category: 'Reptiles',
    animal: 'Bearded dragon, snake, tortoise',
    fee: '$100 each',
    notes: 'Enclosures not guaranteed',
  },
  {
    category: 'Reptiles',
    animal: 'Turtle',
    fee: '$50',
    notes: 'Enclosures not guaranteed',
  },
  {
    category: 'Reptiles',
    animal: 'Gecko',
    fee: '$20',
    notes: 'Enclosures not guaranteed',
  },
  {
    category: 'Birds',
    animal: 'Cockatiel',
    fee: '$100',
    notes: 'Enclosures not guaranteed',
  },
  {
    category: 'Birds',
    animal: 'Parakeet',
    fee: '$25',
    notes: 'Enclosures not guaranteed',
  },
  {
    category: 'Birds',
    animal: 'Finch',
    fee: '$15',
    notes: 'Enclosures not guaranteed',
  },
];

export const FEE_NOTES = [
  'The $100 deposit applies when an animal is too young to be spayed or neutered, and is refunded by mail once proof is provided.',
  'Small-animal fees may vary for pairs or included supplies.',
  'Enclosures are not guaranteed.',
];
