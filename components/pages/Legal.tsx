import { site } from '@/lib/site';

type Section = { h: string; html: string };

const L = site.emails.legal;
const mail = `<a href="mailto:${L}">${L}</a>`;

export const privacy: { title: string; updated: string; sections: Section[]; closing: string[] } = {
  title: 'Privacy Policy',
  updated: '*Last updated 1 September 2026. This policy explains what personal data we collect through this website and how we handle it.',
  sections: [
    { h: '1. Who controls your data', html: `<p>Aximiz Marketing Ltd is the data controller for personal data collected through this website, for the purposes of the UK GDPR and the Data Protection Act 2018. You can reach our data protection contact at ${mail}.</p>` },
    { h: '2. What we collect', html: '<ol><li><strong>Information you give us.</strong> Your name, email, phone number, business name, and anything you write in the contact form or send us by email or WhatsApp.</li><li><strong>Recruitment information.</strong> If you apply for a role, the CV, portfolio and supporting material you send.</li><li><strong>Technical information.</strong> Anonymised page views and approximate location, collected through analytics that do not set advertising cookies.</li></ol>' },
    { h: '3. Why we use it', html: '<p>We use your information to reply to enquiries, prepare proposals, deliver services you have engaged us for, assess job applications, meet our accounting and legal obligations, and understand which pages of this site are useful. We do not sell personal data.</p>' },
    { h: '4. Client data we handle during engagements', html: '<p>Running marketing on your behalf means we access accounts containing personal data — social media inboxes, review responses, customer enquiries and, for Shopify clients, order and customer records. That data remains yours. We access it only to deliver the agreed services, only through named user accounts under your control, and we do not copy it into our own systems or use it for any other client. Access is removed when the engagement ends.</p>' },
    { h: '5. Legal basis', html: '<p>Under the UK GDPR we rely on legitimate interests to respond to business enquiries and run recruitment, on contract where we are delivering services to you, on consent where you have opted into marketing from us, and on legal obligation where we are required to keep records.</p>' },
    { h: '6. How long we keep it', html: '<p>Enquiries that do not become engagements are deleted after 24 months. Unsuccessful job applications are deleted after 12 months unless you ask us to keep them on file. Client and financial records are retained for six years to meet HMRC and Companies Act requirements.</p>' },
    { h: '7. Who we share data with', html: '<p>We use service providers to run the business, email and file hosting, scheduling and analytics tools, print vendors, payment and payroll providers. Each is bound by an agreement limiting them to processing data on our instructions. Print vendors receive only the artwork and delivery details needed to fulfil an order.</p>' },
    { h: '8. International transfers', html: '<p>Some of the platforms we use store data outside the UK. Where personal data is transferred abroad we rely on UK adequacy regulations or the UK International Data Transfer Addendum to the EU Standard Contractual Clauses, and apply the same security standards regardless of location.</p>' },
    { h: '9. Your rights', html: `<p>You can ask us for a copy of the personal data we hold about you, to correct it, to delete it, to restrict how we use it, or to object to our use of it. Write to ${mail} and we will respond within one month. If you are unhappy with our response you can complain to the Information Commissioner’s Office, the UK data protection regulator, at <a href="https://ico.org.uk">ico.org.uk</a>.</p>` },
  ],
  closing: [
    'This site uses one essential cookie to remember your cookie preference. Analytics are aggregated and do not identify individuals. We do not use tracking or advertising cookies on this site.',
    'If we make a material change to this policy we will update the date at the top and, where the change affects people who have contacted us, tell them directly.',
  ],
};

export const terms: { title: string; updated: string; sections: Section[]; closing: string[] } = {
  title: 'Terms of Use',
  updated: '*Last updated 1 September 2026. These terms govern use of this website. Terms for our services are set out separately in each signed service agreement.',
  sections: [
    { h: '1. Who we are', html: '<p>This website is operated by Aximiz Marketing Ltd, a company registered in England and Wales under company number [00000000], with its registered office at [registered address]. References to "we", "us" and "our" mean that company.</p>' },
    { h: '2. Accepting these terms', html: '<p>By using this website you accept these terms. If you do not accept them, please stop using the site. We may update these terms from time to time; the version published here is the one that applies.</p>' },
    { h: '3. Using the website', html: "<p>You may view, download and print pages from this site for your own business or personal reference. You may not:</p><ol><li>republish material from the site for commercial gain without our written permission;</li><li>copy or adapt the site's code, design or written content;</li><li>attempt to gain unauthorised access to the site or any connected system;</li><li>use the site in a way that damages it or restricts anyone else's use of it.</li></ol>" },
    { h: '4. Information on this site', html: '<p>The content here is provided for general information and does not constitute professional advice. Package prices shown are indicative and exclude ad spend and print production costs. Case study figures describe results achieved for particular clients and are not a prediction of results for your business.</p>' },
    { h: '5. Intellectual property', html: '<p>All content on this site — including text, layout, graphics and the underlying code — is owned by us or licensed to us. Client names, logos and marks shown in case studies remain the property of those clients and appear with their permission.</p>' },
    { h: '6. Ownership of work we produce for clients', html: "<p>Work created for a client under a signed agreement — including artwork, source files, written content and website builds — transfers to that client on payment of the relevant invoice. Accounts we create on a client's behalf are registered in the client's name. Nothing on this website varies the terms of a signed agreement.</p>" },
    { h: '7. Third-party platforms', html: '<p>Our services depend on platforms we do not control, including social networks, Google, payment providers and Shopify. We are not responsible for changes those platforms make to their features, policies, pricing or algorithms, or for any account suspension arising from their decisions.</p>' },
    { h: '8. Links to other sites', html: '<p>Where we link to third-party websites, we do so for convenience only. We do not control those sites and are not responsible for their content, availability or privacy practices.</p>' },
    { h: '9. Our liability', html: '<p>We provide this website on an "as is" basis. To the extent permitted by law, we exclude liability for any loss arising from use of, or inability to use, this site, including loss of profit, business or data. Nothing in these terms limits our liability for death or personal injury caused by negligence, for fraud, or for anything else that cannot lawfully be excluded.</p>' },
    { h: '10. No offer of services', html: '<p>Nothing on this website constitutes an offer to provide services. Any engagement is governed solely by the service agreement signed by both parties.</p>' },
    { h: '11. Governing law', html: '<p>These terms are governed by the law of England and Wales, and the courts of England and Wales have exclusive jurisdiction over any dispute arising from them.</p>' },
  ],
  closing: [`Questions about these terms can be sent to ${L} or to the registered address.`],
};

export default function Legal({ doc }: { doc: typeof privacy }) {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-16 sm:py-20">
          <h1 className="h-display text-5xl sm:text-7xl">{doc.title}</h1>
          <p className="mt-6 max-w-2xl text-muted">{doc.updated}</p>
        </div>
      </section>
      <article className="wrap py-16">
        <div className="max-w-3xl">
          {doc.sections.map((s) => (
            <section key={s.h} className="border-b border-line py-8 first:pt-0">
              <h2 className="font-display text-2xl font-bold">{s.h}</h2>
              <div className="rich mt-4 leading-relaxed text-muted [&_a]:text-ink [&_a]:underline [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5" dangerouslySetInnerHTML={{ __html: s.html }} />
            </section>
          ))}
          <div className="space-y-4 pt-8 text-muted">
            {doc.closing.map((c) => (<p key={c}>{c}</p>))}
          </div>
        </div>
      </article>
    </>
  );
}
