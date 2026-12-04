import PageHero from '@/components/PageHero';
import FaqItem from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import { faq, faqIntro } from '@/lib/faq';

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" intro={faqIntro} />
      <section className="wrap grid gap-12 py-16 lg:grid-cols-12">
        <nav aria-label="FAQ topics" className="hidden lg:col-span-3 lg:block">
          <ul className="sticky top-32 space-y-3 text-sm">
            {faq.map((g, i) => (<li key={g.title}><a href={`#faq-${i}`} className="text-muted hover:text-ink hover:underline">{g.title}</a></li>))}
          </ul>
        </nav>
        <div className="space-y-16 lg:col-span-8 lg:col-start-5">
          {faq.map((g, i) => (
            <div key={g.title} id={`faq-${i}`} className="scroll-mt-32">
              <h2 className="h-display border-b-2 border-ink pb-4 text-3xl">{g.title}</h2>
              {g.items.map((it) => (<FaqItem key={it.q} q={it.q} a={it.a} />))}
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Email us — we reply faster than most people expect." />
    </>
  );
}
