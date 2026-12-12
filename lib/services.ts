export type Service = {
  handle: string;
  title: string;
  price: string;
  image: string;
  imageAlt: string;
  bodyHtml: string;
  short: string; // used in "Other services" cards
  engagementTypes: string[];
  durations: string[];
  focusAreas: string[];
  others: string[]; // handles shown under "Other Services"
};

const durations = ['3 months', '6 months', '12 months', 'Custom'];

export const services: Service[] = [
  {
    handle: 'social-media-management',
    title: 'Social Media Management',
    price: 'Starts from £149',
    image: '/images/social-media.jpg',
    imageAlt: 'Social media content planned and scheduled for a small business',
    bodyHtml:
      "<p>We run the account end to end. Each month starts with a content plan built around what you are actually trying to sell that month — a promotion, a new product, a quiet period that needs filling. We write the copy, design or shoot the assets, schedule everything, and handle the comments and messages that come back.</p><h3>What's included</h3><ul><li>Monthly content calendar agreed with you in one approval batch</li><li>Copywriting, design, photography and short-form video</li><li>Instagram, Facebook and LinkedIn as standard</li><li>Comments and direct messages answered within one working day</li><li>Anything needing your input passed to you with a suggested reply</li><li>Monthly report in plain language, not a platform screenshot</li></ul><p><strong>Who it's for:</strong> Businesses with no one internally who owns social, or an owner doing it at 11pm.</p>",
    short: 'A service for businesses with no one internally who owns social, or an owner doing it at 11pm',
    engagementTypes: ['Managed', 'Content Only', 'Custom'],
    durations,
    focusAreas: ['Content Production', 'Community Management', 'Paid media', 'Full service', 'Custom'],
    others: ['google-business-profile', 'marketing-consulting', 'website-development'],
  },
  {
    handle: 'google-business-profile',
    title: 'Google Business Profile',
    price: 'Starts from £199',
    image: '/images/google-business-profile.jpg',
    imageAlt: 'Google Business Profile listing with reviews and photos',
    bodyHtml:
      "<p>For most local businesses the Google listing gets more views than the website. It is also the thing nobody updates. We claim it, correct it, and then keep it alive with weekly posts, current photography and a response to every review.</p><h3>What's included</h3><ul><li>Profile claim, verification and correction of wrong information</li><li>Duplicate and unverified listing cleanup</li><li>Weekly posts and fresh photography</li><li>Every review answered within 48 hours, to a policy agreed with you</li><li>Products, services and attributes kept current</li><li>Local search reporting — views, searches, calls, direction requests</li></ul><p><strong>Who it's for:</strong> Any business customers find locally: retail, hospitality, clinics, trades, professional services.</p>",
    short: 'Any business customers find locally: retail, hospitality, clinics, trades, professional services.',
    engagementTypes: ['Setup and Rescue', 'Managed Listing', 'Custom'],
    durations,
    focusAreas: ['Listing accuracy and Health', 'Local Visibility', 'Paid Advertisement', 'Full service', 'Custom'],
    others: ['social-media-management', 'marketing-consulting', 'website-development'],
  },
  {
    handle: 'brand-consulting',
    title: 'Brand Consulting',
    price: 'Starts from £499',
    image: '/images/brand-consulting.jpg',
    imageAlt: 'Brand identity design: logo, colours and typography',
    bodyHtml:
      "<p>Positioning, identity and the rules that keep everything looking like one company. This is the work that makes every other channel cheaper, because nobody is redesigning from scratch each time.</p><h3>What's included</h3><ul><li>Positioning and messaging — what you sell and who to</li><li>Naming, where relevant</li><li>Logo, colour, typography and photography direction</li><li>A written brand guidelines document your suppliers can work from</li><li>Rollout across social, print, signage and web</li><li>Templates your team can use without a designer</li></ul><p><strong>Who it's for:</strong> Firms that have outgrown a logo made a decade ago, or merged and now have three of them.</p>",
    short: 'Firms that have outgrown a logo made a decade ago, or merged and now have three of them.',
    engagementTypes: ['Brand Audit', 'Identity Build', 'Custom'],
    durations,
    focusAreas: ['Positioning', 'Visual Identity', 'Rollout and Governance', 'Full service', 'Custom'],
    others: ['social-media-management', 'marketing-consulting', 'website-development'],
  },
  {
    handle: 'marketing-consulting',
    title: 'Marketing Consulting',
    price: 'Starts from £299',
    image: '/images/marketing-consulting.jpg',
    imageAlt: 'Marketing strategy and budget planning session',
    bodyHtml:
      "<p>For businesses that already have people. We set the strategy, the budget and the measurement, and your team executes it. Where you have no one yet, we can help you hire and then hand over.</p><h3>What's included</h3><ul><li>Market, customer and competitor review</li><li>Channel and budget plan costed over 12 months</li><li>Campaign measurement and reporting setup</li><li>Monthly or quarterly advisory sessions</li><li>Support hiring and onboarding a marketing person</li><li>A written plan you keep, whether or not you continue with us</li></ul><p><strong>Who it's for:</strong> Businesses with an internal marketer who needs direction rather than replacing.</p>",
    short:
      'Businesses with an internal marketer who need direction rather than replacing or you have no one yet, we can help you hire and then hand over',
    engagementTypes: ['Advisory', 'Strategy Sprint', 'Custom'],
    durations,
    focusAreas: ['Market Insight', 'Budget Planning', 'Measurement and Reporting', 'Full service', 'Custom'],
    others: ['social-media-management', 'brand-consulting', 'website-development'],
  },
  {
    handle: 'website-development',
    title: 'Website Development',
    price: 'Starts from £699',
    image: '/images/website-development.jpg',
    imageAlt: 'Shopify store design on desktop and mobile',
    bodyHtml:
      "<p>A store built to sell and handed over with training. We build on a light theme, structure the catalogue so customers can actually find things, and configure the VAT, shipping and consumer-law requirements that UK stores need.</p><h3>What's included</h3><ul><li>Theme build and customisation to your brand</li><li>Product, collection and catalogue structure</li><li>Payments, UK VAT and shipping zones configured</li><li>Returns and cancellation information required by UK consumer law</li><li>Speed and mobile optimisation</li><li>Admin training and written documentation at handover</li></ul><p><strong>Who it's for:</strong> Retailers going direct, and anyone whose current store is slow, dated or unmanageable.</p>",
    short: 'Retailers going direct, and anyone whose current store is slow, dated or unmanageable',
    engagementTypes: ['Build', 'Care Plan', 'Custom'],
    durations,
    focusAreas: ['Catalogue Structure', 'Conversion and Speed', 'Compliance and Operations', 'Full service', 'Custom'],
    others: ['social-media-management', 'marketing-consulting', 'brand-consulting'],
  },
];

export const getService = (handle: string) => services.find((s) => s.handle === handle);

export const serviceHighlights = ['Clear strategic direction', 'Senior expert support', 'Practical measurable outcomes'];

export const serviceSteps = [
  { title: 'Tell us about your goals', text: 'Share your priorities and current challenges.' },
  { title: 'Discuss the right approach', text: 'We shape a clear scope around your needs.' },
  { title: 'Start with a focused plan', text: 'Agree deliverables, timing and next steps.' },
];

export const enquiryReassurance = [
  'Your enquiry goes directly to our team.',
  'We’ll respond with clear next steps.',
  'No obligation to proceed.',
];

// Services list on /collections (the old Shopify "Services" page)
export const serviceCatalogue = [
  { title: 'Social media management', text: 'From £149. Planned, produced, posted and replied to, so your channels stay active without you doing it at 11pm.', href: '/pages/social-media-management', image: '/images/social-media.jpg' },
  { title: 'Google Business Profile', text: 'From £199. The listing local customers see first, kept accurate, updated weekly and with every review answered.', href: '/pages/google-business-profile', image: '/images/google-business-profile.jpg' },
  { title: 'Printed materials', text: 'From £19. Brochures, menus, signage and packaging, from print-ready artwork to boxes delivered at your door.', href: 'https://printing.aximiz.co.uk', image: '/images/print.jpg', external: true },
  { title: 'Brand consulting', text: 'From £499. Positioning, identity and guidelines that make everything you put out look like one company.', href: '/pages/brand-consulting', image: '/images/brand-consulting.jpg' },
  { title: 'Marketing consulting', text: 'From £299. A costed strategy and measurement plan for your team to run, with us advising along the way.', href: '/pages/marketing-consulting', image: '/images/marketing-consulting.jpg' },
  { title: 'Website development', text: 'From £699. A Shopify store built to sell, set up for UK VAT and shipping, and handed over with training.', href: '/pages/website-development', image: '/images/website-development.jpg' },
];
