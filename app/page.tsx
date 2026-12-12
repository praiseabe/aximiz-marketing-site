import Link from 'next/link';
import EnquiryForm from '@/components/EnquiryForm';
import PackageCards from '@/components/PackageCards';
import { articles, formatDate } from '@/lib/articles';

const engagement = [
  { name: 'Social Media', text: 'Planned, Shot, Scheduled, Replied to', when: 'Replies daily' },
  { name: 'Google Business Profile', text: 'Posts, Photos, Reviews, Q&A', when: 'Weekly' },
  { name: 'Print & Collateral', text: 'Design to Delivered Stock', when: 'Monthly' },
  { name: 'Consulting', text: 'Focused support when you need it', when: 'On request' },
];

const sectors = ['Retail', 'Restaurants & cafés', 'Clinics', 'Real estate', 'Manufacturing', 'Professional services'];

const whatWeDo = [
  { name: 'Social media management', text: 'We plan the month, produce the posts, publish them, and answer the comments and DMs that come back.', features: ['Content calendar and copy', 'Design, photo and short video', 'Instagram, Facebook, LinkedIn', 'Community replies within a day'], href: '/pages/social-media-management' },
  { name: 'Google Business Profile', text: 'The listing most local customers see before your website, kept current, complete and responded to.', features: ['Profile setup and verification', 'Weekly posts and fresh photos', 'Review responses', 'Local search reporting'], href: '/pages/google-business-profile' },
  { name: 'Printed marketing materials', text: 'Design through to delivered stock. Brochures, menus, signage, packaging, exhibition panels.', features: ['Print-ready artwork', 'Vendor sourcing and quotes', 'Proofing and press checks', 'Delivery to your address'], href: 'https://printing.aximiz.co.uk', external: true },
  { name: 'Brand consulting', text: 'Positioning, name, identity and the rules that keep everything looking like the same company.', features: ['Positioning and messaging', 'Logo and visual identity', 'Brand guidelines document', 'Content production'], href: '/pages/brand-consulting' },
  { name: 'Marketing consulting', text: 'For businesses with a team already. We set the strategy, budget and measurement, and your people execute it.', features: ['Market and competitor review', 'Channel and budget plan', 'Campaign measurement setup', 'Monthly advisory sessions'], href: '/pages/marketing-consulting' },
  { name: 'Website development', text: 'A store built to sell, handed over with training so your team can run it without calling us.', features: ['Theme build and customisation', 'Product and payment setup', 'Speed and mobile optimisation', 'Admin training and handover'], href: '/pages/website-development' },
];

const steps = [
  { name: 'Discovery call', text: 'Thirty minutes on what you sell, who buys it, and what you have tried already. No deck, no pitch.' },
  { name: 'Audit and proposal', text: 'We review your current profiles, listings and materials, then send a written plan with a fixed monthly fee against it.' },
  { name: 'Setup month', text: 'Accounts, brand assets, content calendar and approvals process — built once so the following months run smoothly.' },
  { name: 'Monthly rhythm', text: 'Content goes out on schedule, you approve in one batch, and we review the numbers with you at month end.' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink text-paper">
        <div className="wrap grid gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-20">
          <div className="lg:col-span-7">
            <p className="font-display text-sm font-bold tracking-[0.3em] text-white/60">REACH — ENGAGE — GROW</p>
            <h1 className="h-display mt-5 text-[2.5rem] sm:text-[3.6rem] lg:text-[3.8rem] xl:text-[4.2rem]">
              Your Business.<br />Our Marketing.<br /><span className="text-white/45">Real Growth.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Social media, local SEO, branding, websites and printed marketing — managed by one dedicated team to help your business attract more customers.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/pages/contact" className="btn-invert">Book a free consultation</Link>
              <Link href="/collections" className="btn border-white/40 text-paper hover:border-paper">Explore our services</Link>
            </div>
          </div>
          <div className="self-end lg:col-span-5">
            <div className="border border-white/20">
              <div className="flex justify-between border-b border-white/20 px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                <span>What we do</span><span>Engagement</span>
              </div>
              <ul>
                {engagement.map((e) => (
                  <li key={e.name} className="flex items-center justify-between gap-6 border-b border-white/10 px-6 py-5 last:border-0">
                    <div>
                      <p className="font-display text-xl font-bold">{e.name}</p>
                      <p className="mt-1 text-sm text-white/60">{e.text}</p>
                    </div>
                    <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">{e.when}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-3 py-6 text-sm">
            <span className="text-white/50">Working with businesses in</span>
            {sectors.map((s) => (<span key={s} className="font-medium">{s}</span>))}
          </div>
        </div>
      </section>

      {/* Why Aximiz */}
      <section className="wrap grid gap-10 py-24 lg:grid-cols-12">
        <h2 className="h-display text-5xl sm:text-6xl lg:col-span-5">Why Aximiz?</h2>
        <div className="space-y-5 text-lg leading-relaxed lg:col-span-7">
          <p className="font-display text-2xl font-bold">Digital Thinking. Real-World Experience. One Team.</p>
          <p className="text-muted">At Aximiz, we believe great marketing should work together — online and offline.</p>
          <p className="text-muted">Building on the experience of Aximiz Printing, established in 2024, we bring digital marketing, branding, websites and professional printing under one roof.</p>
          <p className="text-muted">No juggling multiple agencies. No disconnected campaigns. Just one dedicated team helping your business reach more customers, build its identity and grow with confidence.</p>
        </div>
      </section>

      {/* What we do */}
      <section className="border-t border-line">
        <div className="wrap py-24">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="h-display text-5xl sm:text-6xl">What we do</h2>
            <p className="max-w-md text-muted">Six services. Take one, or take the package that bundles them.</p>
          </div>
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {whatWeDo.map((s) => {
              const body = (
                <>
                  <h3 className="font-display text-2xl font-bold">{s.name}</h3>
                  <p className="mt-3 text-muted">{s.text}</p>
                  <ul className="mt-6 space-y-2 text-sm">
                    {s.features.map((f) => (<li key={f} className="flex gap-3"><span aria-hidden className="mt-[0.55em] h-[2px] w-3 shrink-0 bg-ink" />{f}</li>))}
                  </ul>
                  <span className="mt-8 inline-block text-sm font-semibold underline underline-offset-4">Learn more{s.external ? ' ↗' : ''}</span>
                </>
              );
              const cls = 'group block bg-paper p-8 transition-colors hover:bg-mist';
              return s.external ? (
                <a key={s.name} href={s.href} className={cls}>{body}</a>
              ) : (
                <Link key={s.name} href={s.href} className={cls}>{body}</Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-mist">
        <div className="wrap py-24">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="h-display text-5xl sm:text-6xl">Monthly packages</h2>
            <p className="max-w-md text-muted">Fixed fee, three months to start, then month to month.</p>
          </div>
          <div className="mt-12"><PackageCards /></div>
        </div>
      </section>

      {/* How we start */}
      <section className="bg-ink text-paper">
        <div className="wrap py-24">
          <h2 className="h-display text-5xl sm:text-6xl">How we start</h2>
          <p className="mt-4 text-white/70">Four steps, about three weeks from first call to first post going live.</p>
          <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.name} className="border-t border-white/25 pt-6">
                <span className="h-display text-5xl text-white/25">{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl font-bold">{s.name}</h3>
                <p className="mt-3 text-white/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Blog */}
      <section className="wrap py-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="h-display text-5xl sm:text-6xl">From the blog</h2>
          <Link href="/blogs/marketing" className="text-sm font-semibold underline underline-offset-4">All articles</Link>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {articles.slice(0, 3).map((a) => (
            <Link key={a.handle} href={`/blogs/marketing/${a.handle}`} className="group block">
              <div className="aspect-[2/1] overflow-hidden bg-mist"><img src={a.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" /></div>
              <p className="eyebrow mt-5"><time dateTime={a.date}>{formatDate(a.date)}</time></p>
              <h3 className="mt-2 font-display text-xl font-bold group-hover:underline underline-offset-4">{a.title}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-line bg-mist">
        <div className="wrap grid gap-12 py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="h-display text-5xl sm:text-6xl">Tell us what you’re trying to sell.</h2>
            <p className="mt-6 text-lg text-muted">Have a question? Send us a message and we'll get back to you soon.</p>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm subject="Homepage" successMessage="Thanks for contacting us. We'll get back to you soon." />
          </div>
        </div>
      </section>
    </>
  );
}
