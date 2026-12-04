import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getService, services } from '@/lib/services';
import { getPackage, packages } from '@/lib/packages';
import ServicePage from '@/components/ServicePage';
import PackageEnquiry from '@/components/PackageEnquiry';
import About from '@/components/pages/About';
import Careers from '@/components/pages/Careers';
import Contact from '@/components/pages/Contact';
import FaqPage from '@/components/pages/FaqPage';
import Legal, { privacy, terms } from '@/components/pages/Legal';

const staticPages: Record<string, { title: string; description: string; render: () => React.ReactNode }> = {
  'about-us': { title: 'About Us', description: 'We are the marketing department you do not have to hire. One accountable team for social, local search, brand, print and websites.', render: () => <About /> },
  careers: { title: 'Careers', description: 'Five people, no billable-hours target, and a cap on how many accounts any one person carries.', render: () => <Careers /> },
  contact: { title: 'Contact', description: "Ready to maximise your success? Let's schedule a time to talk.", render: () => <Contact /> },
  faq: { title: 'FAQ', description: 'Pricing, getting started, social media, Google Business Profile, print, websites and contracts — answered.', render: () => <FaqPage /> },
  'privacy-policy': { title: 'Privacy Policy', description: 'What personal data we collect through this website and how we handle it.', render: () => <Legal doc={privacy} /> },
  'terms-of-service': { title: 'Terms of Service', description: 'The terms that govern use of this website.', render: () => <Legal doc={terms} /> },
};

type Params = { params: Promise<{ handle: string }> };

export function generateStaticParams() {
  return [...Object.keys(staticPages), ...services.map((s) => s.handle), ...packages.map((p) => p.handle)].map((handle) => ({ handle }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { handle } = await params;
  const s = getService(handle);
  if (s) return { title: s.title, description: s.short };
  const p = getPackage(handle);
  if (p) return { title: `${p.name} package enquiry`, description: p.description };
  const sp = staticPages[handle];
  return sp ? { title: sp.title, description: sp.description } : {};
}

export default async function Page({ params }: Params) {
  const { handle } = await params;
  const s = getService(handle);
  if (s) return <ServicePage service={s} />;
  const p = getPackage(handle);
  if (p) return <PackageEnquiry pkg={p} />;
  const sp = staticPages[handle];
  if (sp) return <>{sp.render()}</>;
  notFound();
}
