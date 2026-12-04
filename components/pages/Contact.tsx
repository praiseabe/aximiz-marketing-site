import EnquiryForm from '@/components/EnquiryForm';
import { site } from '@/lib/site';

export default function Contact() {
  return (
    <section className="wrap grid gap-16 py-16 sm:py-24 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="eyebrow">Contact us</p>
        <h1 className="h-display mt-4 text-5xl sm:text-6xl">Ready to maximise your success? Let's schedule a time to talk.</h1>
        <p className="mt-6 text-lg text-muted">Send us a message and our team will get back to you soon.</p>
        <div className="mt-10">
          <EnquiryForm subject="Contact page" successMessage="Thanks for your enquiry. We'll be in touch soon." />
        </div>
      </div>
      <aside className="self-start bg-ink p-8 text-paper sm:p-10 lg:col-span-4 lg:col-start-9">
        <h2 className="font-display text-3xl font-bold">Visit or contact us</h2>
        <p className="mt-2 text-white/70">We are happy to help with your questions.</p>
        <dl className="mt-8 space-y-6 text-sm">
          <div><dt className="eyebrow !text-white/50">Address</dt><dd className="mt-2 leading-relaxed">{site.address.map((l) => (<span key={l} className="block">{l}</span>))}</dd></div>
          <div><dt className="eyebrow !text-white/50">Opening hours</dt><dd className="mt-2">{site.hours.map((h) => (<span key={h} className="block">{h}</span>))}</dd></div>
          <div><dt className="eyebrow !text-white/50">Phone</dt><dd className="mt-2"><a href={site.phoneHref} className="underline underline-offset-4">{site.phone}</a></dd></div>
          <div><dt className="eyebrow !text-white/50">Email</dt><dd className="mt-2"><a href={`mailto:${site.emails.hello}`} className="underline underline-offset-4">{site.emails.hello}</a></dd></div>
        </dl>
      </aside>
    </section>
  );
}
