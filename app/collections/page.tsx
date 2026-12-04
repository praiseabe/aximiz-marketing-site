import Link from 'next/link';
import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import PackageCards from '@/components/PackageCards';
import CtaBand from '@/components/CtaBand';
import { packagesFootnote } from '@/lib/packages';
import { serviceCatalogue } from '@/lib/services';

export const metadata: Metadata = {
  title: 'Services and Packages',
  description: 'Six services and three monthly packages: social media, Google Business Profile, print, brand, marketing consulting and Shopify websites.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="REACH - ENGAGE - GROW"
        title="Services and Packages"
        intro="Six services and three packages. Most businesses take the package that bundles them, because the work overlaps — the photography that feeds your social posts is the same photography your Google listing needs."
      />
      <section className="wrap py-20">
        <div className="mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <h2 className="h-display text-4xl sm:text-5xl">Monthly packages</h2>
          <p className="text-muted">Fixed fee, three months to start, then month to month.</p>
        </div>
        <PackageCards />
        <p className="mt-6 max-w-3xl text-sm text-muted">{packagesFootnote}</p>
      </section>
      <section className="border-t border-line bg-mist">
        <div className="wrap py-20">
          <div className="mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <h2 className="h-display text-4xl sm:text-5xl">Services</h2>
            <p className="text-muted">One-off engagements or monthly packages, priced per project.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceCatalogue.map((s) => {
              const inner = (
                <>
                  <div className="aspect-[4/3] overflow-hidden bg-line">
                    <img src={s.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-bold">{s.title}{s.external && <span aria-hidden> ↗</span>}</h3>
                    <p className="mt-3 text-muted">{s.text}</p>
                  </div>
                </>
              );
              return s.external ? (
                <a key={s.title} href={s.href} className="group block border border-line bg-paper hover:border-ink">{inner}</a>
              ) : (
                <Link key={s.title} href={s.href} className="group block border border-line bg-paper hover:border-ink">{inner}</Link>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
