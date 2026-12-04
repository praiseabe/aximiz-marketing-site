import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Aximiz Marketing — Your Business. Our Marketing. Real Growth.', template: '%s — Aximiz Marketing' },
  description:
    'Social media, local SEO, branding, websites and printed marketing — managed by one dedicated team to help your business attract more customers.',
  openGraph: { siteName: 'Aximiz Marketing', type: 'website', locale: 'en_GB' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
