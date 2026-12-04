export type Package = {
  name: string;
  handle: string; // enquiry page handle
  price: string;
  suffix: string;
  description: string;
  features: string[];
  button: string;
};

export const packages: Package[] = [
  {
    name: 'REACH',
    handle: 'reach-package-enquiry',
    price: '£179',
    suffix: '/month',
    description: 'A focused foundation for a clear, credible digital presence.',
    features: [
      '8 Social Media Posts',
      'Design, scheduling and posting',
      'Comments and message replies',
      '50 business cards a month',
      'New card design every quarter',
      '5% off all add-on services',
    ],
    button: 'Choose reach',
  },
  {
    name: 'ENGAGE',
    handle: 'engage-package-enquiry',
    price: '£329',
    suffix: '/month',
    description: 'An ongoing partner for ambitious brands ready to grow with confidence.',
    features: [
      '12 Social Media Posts',
      'Google Business Profile management',
      'Marketing Consulting',
      'Design, scheduling and posting',
      'Comments and message replies',
      '50 business cards and 200 A5 Flyers a month',
      'New print design every 2 months',
      '7.5% off all add-on services',
    ],
    button: 'Choose engage',
  },
  {
    name: 'GROW',
    handle: 'grow-package-enquiry',
    price: '£499',
    suffix: '/month',
    description: 'A complete creative and digital team for your next stage of growth.',
    features: [
      '18 Social Media Posts',
      'Google Business Profile management',
      'Marketing Consulting',
      'Brand Consulting',
      'Design, scheduling and posting',
      'Comments and message replies',
      '£80 of print items a month',
      'Free design for print items',
      '10% off all add-on services',
    ],
    button: 'Choose grow',
  },
];

export const getPackage = (handle: string) => packages.find((p) => p.handle === handle);

export const packagesFootnote =
  'All packages are tailored to your business needs. Scope, timelines and payment terms are confirmed before work begins. Ad spend and print production beyond your package allowance are billed at cost, with supplier quotes approved by you first. We do not take a margin on either.';
