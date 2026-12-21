export type PetSpecies = 'dog' | 'cat' | 'small';
export type PetSize = 'small' | 'medium' | 'large';
export type PetAgeGroup = 'young' | 'adult' | 'senior';
export type PetSex = 'female' | 'male' | 'unknown';

export interface PetRecord {
  id: string;
  name: string;
  species: PetSpecies;
  speciesLabel: 'Dog' | 'Cat' | 'Small animal';
  breed: string;
  ageText: string;
  ageGroup: PetAgeGroup;
  sex: PetSex;
  sexLabel: 'Female' | 'Male' | 'Ask staff';
  size: PetSize;
  sizeLabel: 'Small' | 'Medium' | 'Large';
  feeText: string;
  depositNote?: string;
  includes: string[];
  images: string[];
  imageAlt: string;
  illustrationVariant?: 'guinea-pig' | 'parakeet';
  summary: string;
  personality: string;
  homeNeeds: {
    kids: string;
    cats: string;
    dogs: string;
  };
  sampleNotice: string;
  featured: boolean;
}

const STANDARD_INCLUDES = [
  'Spay or neuter',
  'Vaccines',
  'Deworming',
  'Microchip',
];

const SAMPLE_NOTICE =
  'Sample listing for this redesign concept. Visit the shelter or call 307-265-5439 to meet real animals currently available.';

export const SAMPLE_PETS: PetRecord[] = [
  {
    id: 'boulder',
    name: 'Boulder',
    species: 'dog',
    speciesLabel: 'Dog',
    breed: 'Shepherd mix',
    ageText: '3 years',
    ageGroup: 'adult',
    sex: 'male',
    sexLabel: 'Male',
    size: 'large',
    sizeLabel: 'Large',
    feeText: '$200',
    includes: STANDARD_INCLUDES,
    images: ['/src/assets/images/pet_dog_boulder_1797876247772.jpg'],
    imageAlt: 'Placeholder photo of a tan and white shepherd mix dog sitting outdoors.',
    summary: 'Calm sample dog profile representing adult dogs looking for a home.',
    personality:
      '[Real personality description supplied by shelter staff before launch.] This sample card shows where everyday habits, walking manners, and favourite activities would appear.',
    homeNeeds: {
      kids: 'Ask staff',
      cats: 'Ask staff',
      dogs: 'Meet-and-greet required',
    },
    sampleNotice: SAMPLE_NOTICE,
    featured: true,
  },
  {
    id: 'maple',
    name: 'Maple',
    species: 'dog',
    speciesLabel: 'Dog',
    breed: 'Retriever mix',
    ageText: '2 years',
    ageGroup: 'adult',
    sex: 'female',
    sexLabel: 'Female',
    size: 'medium',
    sizeLabel: 'Medium',
    feeText: '$200',
    includes: STANDARD_INCLUDES,
    images: ['/src/assets/images/pet_dog_maple_1797876249737.jpg'],
    imageAlt: 'Placeholder photo of a golden retriever mix dog wearing a green bandana indoors.',
    summary: 'Friendly sample dog profile demonstrating medium adult listings.',
    personality:
      '[Real personality description supplied by shelter staff before launch.] This space helps families picture daily life before coming to meet the animal in person.',
    homeNeeds: {
      kids: 'Ask staff',
      cats: 'Ask staff',
      dogs: 'Meet-and-greet required',
    },
    sampleNotice: SAMPLE_NOTICE,
    featured: true,
  },
  {
    id: 'willow',
    name: 'Willow',
    species: 'cat',
    speciesLabel: 'Cat',
    breed: 'Tortoiseshell shorthair',
    ageText: '2 years',
    ageGroup: 'adult',
    sex: 'female',
    sexLabel: 'Female',
    size: 'small',
    sizeLabel: 'Small',
    feeText: '$100',
    includes: STANDARD_INCLUDES,
    images: ['/src/assets/images/pet_cat_willow_1797876250889.jpg'],
    imageAlt: 'Placeholder photo of a tortoiseshell shorthair cat sitting beside a sunny window.',
    summary: 'Window-loving sample cat profile showing adult cat details.',
    personality:
      '[Real personality description supplied by shelter staff before launch.] This sample card illustrates how indoor habits and comfort preferences are shown.',
    homeNeeds: {
      kids: 'Ask staff',
      cats: 'Ask staff',
      dogs: 'Ask staff',
    },
    sampleNotice: SAMPLE_NOTICE,
    featured: true,
  },
  {
    id: 'clover',
    name: 'Clover',
    species: 'small',
    speciesLabel: 'Small animal',
    breed: 'Lop rabbit',
    ageText: '1 year',
    ageGroup: 'adult',
    sex: 'female',
    sexLabel: 'Female',
    size: 'small',
    sizeLabel: 'Small',
    feeText: '$100',
    includes: ['Health check by shelter staff', 'Care guidance at pick-up'],
    images: ['/src/assets/images/pet_rabbit_dutch_1797877485573.jpg'],
    imageAlt: 'Placeholder photo of a brown and white lop-eared rabbit beside green lettuce.',
    summary: 'Sample rabbit listing showing small-animal fee and enclosure notes.',
    personality:
      '[Real personality description supplied by shelter staff before launch.] Small-animal fees may vary for pairs or included supplies. Enclosures are not guaranteed.',
    homeNeeds: {
      kids: 'Ask staff',
      cats: 'Ask staff',
      dogs: 'Ask staff',
    },
    sampleNotice: SAMPLE_NOTICE,
    featured: true,
  },
  {
    id: 'penny',
    name: 'Penny',
    species: 'dog',
    speciesLabel: 'Dog',
    breed: 'Beagle mix puppy',
    ageText: '4 months',
    ageGroup: 'young',
    sex: 'female',
    sexLabel: 'Female',
    size: 'small',
    sizeLabel: 'Small',
    feeText: '$125 + $100 deposit',
    depositNote:
      'The $100 refundable deposit applies when an animal is too young to be spayed or neutered, and is refunded by mail once proof is provided.',
    includes: ['Vaccines started', 'Deworming', 'Microchip'],
    images: ['/src/assets/images/pet_dog_puppy_beagle_1797877486279.jpg'],
    imageAlt: 'Placeholder photo of a tricolor beagle mix puppy sitting on a light blanket.',
    summary: 'Sample puppy listing showing the refundable spay/neuter deposit rule.',
    personality:
      '[Real personality description supplied by shelter staff before launch.] A history of spaying or neutering your pets is required when applying for young puppies or kittens.',
    homeNeeds: {
      kids: 'Ask staff',
      cats: 'Ask staff',
      dogs: 'Meet-and-greet required',
    },
    sampleNotice: SAMPLE_NOTICE,
    featured: true,
  },
  {
    id: 'peaches',
    name: 'Peaches',
    species: 'cat',
    speciesLabel: 'Cat',
    breed: 'Orange tabby kitten',
    ageText: '3 months',
    ageGroup: 'young',
    sex: 'male',
    sexLabel: 'Male',
    size: 'small',
    sizeLabel: 'Small',
    feeText: '$60 + $100 deposit',
    depositNote:
      'The $100 refundable deposit applies when an animal is too young to be spayed or neutered, and is refunded by mail once proof is provided.',
    includes: ['Vaccines started', 'Deworming', 'Microchip'],
    images: ['/src/assets/images/pet_cat_ginger_kitten_1797877486459.jpg'],
    imageAlt: 'Placeholder photo of a fluffy orange tabby kitten sitting on a cream blanket.',
    summary: 'Sample kitten listing clearly showing the fee and deposit note.',
    personality:
      '[Real personality description supplied by shelter staff before launch.] A history of spaying or neutering your pets is required when applying for young puppies or kittens.',
    homeNeeds: {
      kids: 'Ask staff',
      cats: 'Ask staff',
      dogs: 'Ask staff',
    },
    sampleNotice: SAMPLE_NOTICE,
    featured: true,
  },
  {
    id: 'rusty',
    name: 'Rusty',
    species: 'dog',
    speciesLabel: 'Dog',
    breed: 'Corgi terrier mix',
    ageText: '4 years',
    ageGroup: 'adult',
    sex: 'male',
    sexLabel: 'Male',
    size: 'small',
    sizeLabel: 'Small',
    feeText: '$200',
    includes: STANDARD_INCLUDES,
    images: ['/src/assets/images/pet_dog_corgi_mix_1797877485202.jpg'],
    imageAlt: 'Placeholder photo of a small tricolor corgi terrier mix dog sitting on a light floor.',
    summary: 'Sample small adult dog profile.',
    personality:
      '[Real personality description supplied by shelter staff before launch.]',
    homeNeeds: {
      kids: 'Ask staff',
      cats: 'Ask staff',
      dogs: 'Meet-and-greet required',
    },
    sampleNotice: SAMPLE_NOTICE,
    featured: false,
  },
  {
    id: 'shadow',
    name: 'Shadow',
    species: 'dog',
    speciesLabel: 'Dog',
    breed: 'Labrador mix',
    ageText: '8 years',
    ageGroup: 'senior',
    sex: 'male',
    sexLabel: 'Male',
    size: 'large',
    sizeLabel: 'Large',
    feeText: '$200',
    includes: STANDARD_INCLUDES,
    images: ['/src/assets/images/pet_dog_black_lab_1797877484879.jpg'],
    imageAlt: 'Placeholder photo of a black labrador mix dog sitting on grass beside a stone wall.',
    summary: 'Sample senior dog profile.',
    personality:
      '[Real personality description supplied by shelter staff before launch.]',
    homeNeeds: {
      kids: 'Ask staff',
      cats: 'Ask staff',
      dogs: 'Meet-and-greet required',
    },
    sampleNotice: SAMPLE_NOTICE,
    featured: false,
  },
  {
    id: 'sage',
    name: 'Sage',
    species: 'cat',
    speciesLabel: 'Cat',
    breed: 'Silver tabby',
    ageText: '4 years',
    ageGroup: 'adult',
    sex: 'male',
    sexLabel: 'Male',
    size: 'medium',
    sizeLabel: 'Medium',
    feeText: '$100',
    includes: STANDARD_INCLUDES,
    images: ['/src/assets/images/pet_cat_sage_1797876251471.jpg'],
    imageAlt: 'Placeholder photo of a silver tabby cat resting on a cream folded towel.',
    summary: 'Sample adult cat profile.',
    personality:
      '[Real personality description supplied by shelter staff before launch.]',
    homeNeeds: {
      kids: 'Ask staff',
      cats: 'Ask staff',
      dogs: 'Ask staff',
    },
    sampleNotice: SAMPLE_NOTICE,
    featured: false,
  },
  {
    id: 'oreo',
    name: 'Oreo',
    species: 'cat',
    speciesLabel: 'Cat',
    breed: 'Tuxedo shorthair',
    ageText: '9 years',
    ageGroup: 'senior',
    sex: 'female',
    sexLabel: 'Female',
    size: 'small',
    sizeLabel: 'Small',
    feeText: '$100',
    includes: STANDARD_INCLUDES,
    images: ['/src/assets/images/pet_cat_tuxedo_1797877486388.jpg'],
    imageAlt: 'Placeholder photo of a black and white tuxedo cat sitting on a wooden bench.',
    summary: 'Sample senior cat profile.',
    personality:
      '[Real personality description supplied by shelter staff before launch.]',
    homeNeeds: {
      kids: 'Ask staff',
      cats: 'Ask staff',
      dogs: 'Ask staff',
    },
    sampleNotice: SAMPLE_NOTICE,
    featured: false,
  },
  {
    id: 'biscuit',
    name: 'Biscuit',
    species: 'small',
    speciesLabel: 'Small animal',
    breed: 'Guinea pig',
    ageText: '1 year',
    ageGroup: 'adult',
    sex: 'male',
    sexLabel: 'Male',
    size: 'small',
    sizeLabel: 'Small',
    feeText: '$25',
    includes: ['Health check by shelter staff'],
    images: [],
    illustrationVariant: 'guinea-pig',
    imageAlt: 'Generic illustration placeholder for a guinea pig available in the sample list.',
    summary: 'Sample small-animal listing representing guinea pigs.',
    personality:
      '[Real personality description supplied by shelter staff before launch.] Small-animal fees may vary for pairs or included supplies. Enclosures are not guaranteed.',
    homeNeeds: {
      kids: 'Ask staff',
      cats: 'Ask staff',
      dogs: 'Ask staff',
    },
    sampleNotice: SAMPLE_NOTICE,
    featured: false,
  },
  {
    id: 'sunny',
    name: 'Sunny',
    species: 'small',
    speciesLabel: 'Small animal',
    breed: 'Parakeet',
    ageText: '2 years',
    ageGroup: 'adult',
    sex: 'unknown',
    sexLabel: 'Ask staff',
    size: 'small',
    sizeLabel: 'Small',
    feeText: '$25',
    includes: ['Health check by shelter staff'],
    images: [],
    illustrationVariant: 'parakeet',
    imageAlt: 'Generic illustration placeholder for a parakeet available in the sample list.',
    summary: 'Sample bird listing representing parakeets cared for at the shelter.',
    personality:
      '[Real personality description supplied by shelter staff before launch.] Small-animal fees may vary for pairs or included supplies. Enclosures are not guaranteed.',
    homeNeeds: {
      kids: 'Ask staff',
      cats: 'Ask staff',
      dogs: 'Ask staff',
    },
    sampleNotice: SAMPLE_NOTICE,
    featured: false,
  },
];
