// Site-wide details. Change an email address or phone number here and it updates everywhere.
export const site = {
  name: 'Aximiz Marketing',
  legalName: 'Aximiz Marketing Ltd',
  tagline: 'REACH - ENGAGE - GROW',
  taglineLong: 'REACH US - ENGAGE YOUR MARKET - GROW YOUR BUSINESS',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://marketing.aximiz.co.uk',
  phone: '+44 1384 438989',
  phoneHref: 'tel:+441384438989',
  // These addresses work once marketing.aximiz.co.uk email is set up in Zoho (after the DNS moves to Cloudflare).
  emails: {
    hello: 'hello@marketing.aximiz.co.uk',
    legal: 'legal@marketing.aximiz.co.uk',
    careers: 'careers@marketing.aximiz.co.uk',
  },
  address: ['6 Darwin House, Second Avenue', 'Pensnett Trading Estate, Kingswinford, England, DY6 7YB.'],
  hours: ['Monday–Friday: 10:00–17:00', 'Saturday–Sunday: Closed'],
  printSite: 'https://printing.aximiz.co.uk',
};

export const mainNav = [
  { label: 'Services', href: '/collections' },
  { label: 'About us', href: '/pages/about-us' },
  { label: 'Blog', href: '/blogs/marketing' },
  { label: 'FAQ', href: '/pages/faq' },
  { label: 'Contact us', href: '/pages/contact' },
];

export const footerServices = [
  { label: 'Brand Consulting', href: '/pages/brand-consulting' },
  { label: 'Marketing Consulting', href: '/pages/marketing-consulting' },
  { label: 'Google Business Profile', href: '/pages/google-business-profile' },
  { label: 'Website development', href: '/pages/website-development' },
  { label: 'Social Media Management', href: '/pages/social-media-management' },
];

export const footerCompany = [
  { label: 'About us', href: '/pages/about-us' },
  { label: 'Careers', href: '/pages/careers' },
  { label: 'FAQ', href: '/pages/faq' },
  { label: 'Privacy policy', href: '/pages/privacy-policy' },
  { label: 'Terms of service', href: '/pages/terms-of-service' },
  { label: 'Contact us', href: '/pages/contact' },
];

// Social profiles (from the old Shopify theme). Remove a line to hide that icon.
export const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/aximizmarketing' },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61594191432246' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/aximiz-marketing-204010438' },
  { name: 'X', href: 'https://x.com/aximizmarketing' },
];
