import Link from 'next/link';

const facts = [
  { label: 'Team', value: '5 people — strategy, design, content, development, sales' },
  { label: 'Based in', value: 'Dudley, England, UK' },
  { label: 'Sectors', value: 'Retail, hospitality, healthcare, manufacturing, professional services' },
  { label: 'Typical client', value: '5–150 employees, one to six UK locations' },
];

const commitments = [
  { title: 'You own everything', text: 'Accounts, artwork, source files, domains and store admin are registered in your name from day one. We are users on your accounts, never the owner.' },
  { title: 'Fixed fee, itemised', text: 'The monthly fee does not move. Print production and ad spend are passed through at cost with the supplier quote attached.' },
  { title: 'Leave when you want', text: "Three months to start, then month to month. Thirty days' notice and we hand over a folder with everything in it." },
];

const team = [
  { name: 'Praise Abraham', role: 'Head of digital. Builds and maintains the Shopify stores, and handles anything involving analytics, listings or local search.' },
  { name: 'Ajee Varughese', role: 'Founder. Twenty four years in printing, brand and marketing strategy, previously running a printing company and advertising company.' },
  { name: 'Aaron John', role: 'Creative director. Runs design across social, print and identity, and does the press checks so your brochures come back right.' },
];

export default function About() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-16 sm:py-24">
          <p className="eyebrow">Our Story</p>
          <h1 className="h-display mt-4 max-w-5xl text-5xl sm:text-7xl">We are the marketing department you do not have to hire.</h1>
        </div>
        <div className="wrap pb-16">
          <img src="/images/about-team-at-work.jpg" alt="Aximiz Marketing team at work" className="aspect-[2/1] w-full object-cover" />
        </div>
      </section>

      <section className="wrap grid gap-12 py-20 lg:grid-cols-12">
        <div className="space-y-5 text-lg leading-relaxed lg:col-span-7">
          <p>Aximiz Marketing was launched in 2026, building on the experience of Aximiz Printing, established in 2024. Our mission is to give small and medium-sized businesses one reliable team for their marketing needs, bringing digital marketing, branding, websites and professional printing together under one roof.</p>
          <p className="text-muted">Most businesses we meet are not short of effort. The owner posts when they remember, someone's nephew designed the logo, a freelancer built a website two years ago that nobody can log into, and the Google listing still shows the old phone number. None of it is wrong exactly. It is just uncoordinated, and uncoordinated marketing costs more than it returns.</p>
          <p className="text-muted">We started Aximiz to be the single accountable team. One monthly fee, one person you call, one report at month end that tells you what worked. If a channel is not earning its place, we say so and stop doing it rather than quietly billing for it.</p>
        </div>
        <dl className="border-t border-ink lg:col-span-4 lg:col-start-9">
          {facts.map((f) => (
            <div key={f.label} className="border-b border-line py-5">
              <dt className="eyebrow">{f.label}</dt>
              <dd className="mt-2 font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-ink text-paper">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12">
          <h2 className="h-display text-4xl sm:text-5xl lg:col-span-4">What we believe</h2>
          <div className="space-y-5 text-lg leading-relaxed text-white/80 lg:col-span-7 lg:col-start-6">
            <p>Marketing should be legible to the person paying for it. If you cannot explain to your accountant what you bought this month, your agency has failed you. Our reports are written in plain language and our invoices itemise what was actually produced.</p>
            <p>We also believe in handing things over. Every account we create is in your name, every file we design is given to you in an editable format, and every Shopify store we build comes with training. If you leave us, you leave with everything.</p>
          </div>
        </div>
      </section>

      <section className="wrap py-20">
        <h2 className="h-display text-4xl sm:text-5xl">How we work with you</h2>
        <p className="mt-3 text-muted">Three commitments that appear in every agreement we sign.</p>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {commitments.map((c) => (
            <div key={c.title} className="border-t-2 border-ink pt-6">
              <h3 className="font-display text-2xl font-bold">{c.title}</h3>
              <p className="mt-3 text-muted">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-mist">
        <div className="wrap py-20">
          <h2 className="h-display text-4xl sm:text-5xl">Who you will work with</h2>
          <img src="/images/about-team.jpg" alt="The Aximiz Marketing team" className="mt-10 w-full" />
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {team.map((t) => (
              <div key={t.name}>
                <h3 className="font-display text-2xl font-bold">{t.name}</h3>
                <p className="mt-2 text-muted">{t.role}</p>
              </div>
            ))}
          </div>
          <Link href="/pages/careers" className="btn-light mt-12">Work with us</Link>
        </div>
      </section>
    </>
  );
}
