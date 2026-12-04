import Link from 'next/link';
import EnquiryForm from '@/components/EnquiryForm';
import { Package, packagesFootnote } from '@/lib/packages';

export default function PackageEnquiry({ pkg }: { pkg: Package }) {
  return (
    <section className="wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-12">
      <div className="bg-ink p-8 text-paper sm:p-12 lg:col-span-5">
        <p className="eyebrow !text-white/50"><Link href="/collections" className="hover:underline">Service package</Link></p>
        <h1 className="h-display mt-4 text-6xl sm:text-7xl">{pkg.name}</h1>
        <p className="mt-6"><span className="h-display text-5xl">{pkg.price}</span> <span className="text-white/60">{pkg.suffix}</span></p>
        <p className="mt-4 text-white/75">{pkg.description}</p>
        <ul className="mt-8 space-y-3 border-t border-white/20 pt-6 text-sm">
          {pkg.features.map((f) => (<li key={f} className="flex gap-3"><span aria-hidden className="mt-[0.55em] h-[2px] w-3 shrink-0 bg-current" />{f}</li>))}
        </ul>
        <p className="mt-8 text-xs leading-relaxed text-white/50">{packagesFootnote}</p>
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <h2 className="h-display text-4xl sm:text-5xl">Enquire about {pkg.name}</h2>
        <div className="mt-8">
          <EnquiryForm subject={`${pkg.name} package`} successMessage="Thanks for your enquiry. We will be in touch soon." />
        </div>
      </div>
    </section>
  );
}
