import Link from 'next/link';
import { footerCompany, footerServices, site, socials } from '@/lib/site';
import SocialIcon from '@/components/SocialIcon';

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <img src="/images/logo.png" alt="Aximiz Marketing" className="h-16 w-auto" />
          <p className="mt-6 font-display text-lg font-bold tracking-wide">{site.tagline}</p>
          <p className="mt-2 text-sm text-white/60">{site.taglineLong}</p>
          <ul className="mt-8 flex gap-3" aria-label="Aximiz Marketing on social media">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name} (opens in a new tab)`}
                  className="flex h-10 w-10 items-center justify-center border border-white/25 text-paper transition-colors hover:bg-paper hover:text-ink"
                >
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="eyebrow !text-white/50">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {footerServices.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:underline underline-offset-4">{l.label}</Link></li>
            ))}
            <li><a href={site.printSite} className="hover:underline underline-offset-4">Printed materials ↗</a></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="eyebrow !text-white/50">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {footerCompany.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:underline underline-offset-4">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="eyebrow !text-white/50">Find us</h2>
          <address className="mt-4 text-sm not-italic leading-relaxed text-white/80">
            {site.address.map((line) => (<span key={line} className="block">{line}</span>))}
          </address>
          <p className="mt-4 text-sm"><a href={site.phoneHref} className="hover:underline underline-offset-4">{site.phone}</a></p>
          <p className="text-sm"><a href={`mailto:${site.emails.hello}`} className="hover:underline underline-offset-4">{site.emails.hello}</a></p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <p>Registered in England and Wales.</p>
        </div>
      </div>
    </footer>
  );
}
