import { site } from '@/lib/site';

const benefits = [
  ['Working pattern', 'Flexible hours and a hybrid way of working'],
  ['Eligibility', 'Open to people from every background. You must have the right to work in the UK'],
  ['Holiday', '25 days, plus public holidays'],
  ['Learning budget', 'An annual budget for your development'],
  ['Pension', 'Employer contribution to your workplace pension'],
  ['Reviews', 'Regular conversations about your goals and growth'],
  ['Team time', 'Shared lunches, events, and time together'],
  ['Wellbeing', 'Support to help you stay well at work'],
];

const jobs = [
  { title: 'Marketing manager', type: 'Full-time', location: 'London, UK', text: 'Help us grow and build meaningful customer experiences.' },
  { title: 'Designer', type: 'Full-time', location: 'Remote', text: 'Shape thoughtful, polished digital experiences for our clients.' },
  { title: 'Developer', type: 'Contract', location: 'Remote', text: 'Build accessible, high-performing Shopify storefronts.' },
  { title: 'Content strategist', type: 'Part-time', location: 'Hybrid', text: 'Develop clear, engaging content for ambitious ecommerce brands.' },
  { title: 'Account manager', type: 'Full-time', location: 'London, UK', text: 'Partner with clients to deliver excellent ongoing growth support.' },
];

const steps = [
  ['Application', 'CV, portfolio if the role needs one, and a short note on a piece of marketing you admire and why.'],
  ['Introductory call', 'A relaxed conversation to get to know each other and answer your questions.'],
  ['Working session', 'Meet the team and work through a practical exercise related to the role.'],
  ['Offer', 'We will talk through the details, agree on a start date, and welcome you aboard.'],
];

export default function Careers() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-16 sm:py-24">
          <h1 className="h-display text-6xl sm:text-8xl">Careers</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">Five people, no billable-hours target, and a cap on how many accounts any one person carries. We hire people who want to do the work properly rather than quickly.</p>
        </div>
      </section>
      <section className="wrap grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="h-display text-4xl sm:text-5xl">What it is like here</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            <p>You will hold four or five accounts, not fifteen. You will meet the client, understand their business, and still be the person they call a year later. Nobody here writes a strategy that someone else presents.</p>
            <p>We are small enough that scope is negotiable. If you want to move from content into strategy, or from design into brand work, say so and we will build the path.</p>
          </div>
        </div>
        <dl className="grid gap-px self-start border border-line bg-line sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          {benefits.map(([k, v]) => (
            <div key={k} className="bg-paper p-6">
              <dt className="font-display text-lg font-bold">{k}</dt>
              <dd className="mt-1 text-sm text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="border-t border-line bg-mist">
        <div className="wrap py-20">
          <h2 className="h-display text-4xl sm:text-5xl">Open roles</h2>
          <p className="mt-3 text-muted">No open roles right now. Send a speculative CV to <a className="text-ink underline" href={`mailto:${site.emails.careers}`}>{site.emails.careers}</a></p>
          <ul className="mt-10 border-t border-ink">
            {jobs.map((j) => (
              <li key={j.title} className="grid gap-3 border-b border-line py-6 md:grid-cols-12 md:items-center">
                <h3 className="font-display text-2xl font-bold md:col-span-4">{j.title}</h3>
                <p className="text-sm text-muted md:col-span-3">{j.type} · {j.location}</p>
                <p className="text-muted md:col-span-3">{j.text}</p>
                <a href={`mailto:${site.emails.careers}?subject=${encodeURIComponent('Application: ' + j.title)}`} className="text-sm font-semibold underline underline-offset-4 md:col-span-2 md:text-right">Apply now</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-ink text-paper">
        <div className="wrap py-20">
          <h2 className="h-display text-4xl sm:text-5xl">How hiring works</h2>
          <p className="mt-3 text-white/70">Four stages, roughly three weeks start to finish.</p>
          <ol className="mt-12 grid gap-10 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-t border-white/25 pt-6">
                <span className="font-display text-sm font-bold text-white/50">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-bold">{t}</h3>
                <p className="mt-2 text-sm text-white/70">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
