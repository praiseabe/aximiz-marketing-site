import Link from 'next/link';
import EnquiryForm from '@/components/EnquiryForm';
import { enquiryReassurance, getService, Service, serviceHighlights, serviceSteps } from '@/lib/services';

export default function ServicePage({ service }: { service: Service }) {
  const others = service.others.map(getService).filter(Boolean) as Service[];
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow"><Link href="/collections" className="hover:underline">Services</Link></p>
            <h1 className="h-display mt-4 text-5xl sm:text-7xl">{service.title}</h1>
            <p className="mt-6 font-display text-2xl font-bold">{service.price}</p>
            <p className="mt-2 text-sm text-muted">*Final price depends on scope, confirmed after a discovery call.</p>
            <a href="#enquire" className="btn-dark mt-8">Enquire about this service</a>
          </div>
          <div className="aspect-square overflow-hidden bg-mist">
            <img src={service.image} alt={service.imageAlt} className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="wrap grid gap-12 py-20 lg:grid-cols-12">
        <div className="rich text-lg lg:col-span-7 [&_h3]:!text-2xl" dangerouslySetInnerHTML={{ __html: service.bodyHtml }} />
        <aside className="lg:col-span-4 lg:col-start-9">
          <ul className="border-t border-ink">
            {serviceHighlights.map((h) => (
              <li key={h} className="border-b border-line py-5 font-display text-xl font-bold">{h}</li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="bg-ink text-paper">
        <div className="wrap py-20">
          <h2 className="h-display text-4xl sm:text-5xl">How we get started — 3 simple steps</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {serviceSteps.map((s, i) => (
              <li key={s.title} className="border-t border-white/25 pt-6">
                <span className="font-display text-sm font-bold text-white/50">0{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl font-bold">{s.title}</h3>
                <p className="mt-2 text-white/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-28">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h-display text-4xl sm:text-5xl">Enquire about this service</h2>
            <ul className="mt-8 space-y-3 text-muted">
              {enquiryReassurance.map((r) => (<li key={r} className="flex gap-3"><span aria-hidden className="mt-[0.6em] h-[2px] w-3 shrink-0 bg-ink" />{r}</li>))}
            </ul>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <EnquiryForm
              subject={service.title}
              submitLabel="Enquire about this service"
              successMessage="Thank you. Your enquiry has been sent."
              selects={[
                { name: 'engagement_type', label: 'Engagement type', options: service.engagementTypes },
                { name: 'duration', label: 'Duration', options: service.durations },
                { name: 'focus_area', label: 'Focus area', options: service.focusAreas },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-mist">
        <div className="wrap py-20">
          <h2 className="h-display text-4xl sm:text-5xl">Other Services</h2>
          <p className="mt-3 max-w-2xl text-muted">A considered selection of services to help your business move forward with clarity and confidence.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.handle} href={`/pages/${o.handle}`} className="group block border border-line bg-paper hover:border-ink">
                <div className="aspect-[4/3] overflow-hidden"><img src={o.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" /></div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold">{o.title}</h3>
                  <p className="mt-2 text-muted">{o.short}</p>
                  <span className="mt-4 inline-block text-sm font-semibold underline underline-offset-4">Learn more</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
