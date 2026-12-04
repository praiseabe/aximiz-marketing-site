import Link from 'next/link';
export default function CtaBand({ title = 'Not sure which fits?', text = "Unsure what you need? No worries! We're here to guide you to the perfect service.", label = 'Contact us' }: { title?: string; text?: string; label?: string }) {
  return (
    <section className="bg-ink text-paper">
      <div className="wrap flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
        <div>
          <h2 className="h-display text-4xl sm:text-5xl">{title}</h2>
          <p className="mt-3 max-w-xl text-white/70">{text}</p>
        </div>
        <Link href="/pages/contact" className="btn-invert shrink-0">{label}</Link>
      </div>
    </section>
  );
}
