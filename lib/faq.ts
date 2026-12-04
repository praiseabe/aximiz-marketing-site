export type FaqGroup = { title: string; items: { q: string; a: string }[] };

export const faqIntro =
  'Everything we get asked on a first call, answered here so you do not have to ask it. If yours is not covered, email us — we reply faster than most people expect.';

export const faq: FaqGroup[] = [
  {
    title: 'Packages and pricing',
    items: [
      { q: 'How much does it cost?', a: '<p>Monthly packages run from £179 a month, depending on how much you need run for you. Project work, a Shopify build, a brand identity, a strategy engagement is priced per project from £499. The <a href="/collections">packages page</a> has the full breakdown.</p>' },
      { q: 'Is ad spend included in the fee?', a: '<p>No. Ad spend goes directly to the platform and is billed at cost, with the invoice attached. We do not take a percentage of your ad budget, because that gives an agency a reason to recommend spending more than you need.</p>' },
      { q: 'Is print production included?', a: '<p>The design is. The printing is billed at cost with the supplier quote attached for your approval before anything goes to press.</p>' },
      { q: 'Is VAT included in the prices shown?', a: '<p>We are not currently VAT registered, so no VAT is added to our fees. The price you see is the price you pay.</p>' },
      { q: 'Can I change package mid-way?', a: '<p>Yes, up or down, with thirty days\' notice. Most clients start on Reach and move to Grow once they can see what the content is producing.</p>' },
      { q: 'Are you VAT registered?', a: '<p>Not at the moment. If we register in future, we will tell existing clients in writing before any VAT is added. Ad spend and print production passed through at cost keep the supplier’s own VAT treatment.</p>' },
      { q: 'What are your payment terms?', a: '<p>Package fees are invoiced monthly in advance on 14-day terms, usually by standing order or direct debit. Project work is split across deposit and completion stages set out in the proposal.</p>' },
      { q: 'Do you offer discounts for annual payment?', a: '<p>Yes, one month free if you pay twelve months up front. We do not push it, month-to-month keeps us accountable, and that is usually better for you early on.</p>' },
      { q: 'Why is your Reach package more expensive than a freelancer?', a: '<p>It usually is, and if all you need is eight posts a month a good freelancer may be the right answer. What you are buying from us is coverage, someone answers your DMs when your usual person is ill, and someone else can pick up your account without a handover. Whether that is worth the difference depends on how much your marketing stopping would cost you.</p>' },
    ],
  },
  {
    title: 'Getting started',
    items: [
      { q: 'How do we begin?', a: '<p>A thirty-minute call, then a written audit and proposal within a week. If you go ahead, the first month is setup, accounts, brand assets, content calendar and approvals and content starts going out from month two.</p>' },
      { q: 'Do you charge for the audit?', a: '<p>No. Send us your Instagram handle and Google listing and we will tell you what we would change, whether or not you hire us.</p>' },
      { q: 'How long until we see results?', a: '<p>Google Business Profile changes usually show inside four to six weeks. Social media takes longer — expect around three months before the numbers mean anything. Anyone promising faster on organic social is selling you something.</p>' },
      { q: 'What do you need from us?', a: '<p>About two hours in the first month for the discovery session and brand handover, then roughly thirty minutes a month to approve content in one batch. Beyond that, access to your products, premises or people when we need photography.</p>' },
      { q: 'We already have a marketing person. Is that a problem?', a: '<p>No, it usually makes things faster. In that case marketing consulting may suit you better than a full package — we set the strategy and measurement, your person executes.</p>' },
    ],
  },
  {
    title: 'Social media',
    items: [
      { q: 'Which platforms do you handle?', a: '<p>Instagram, Facebook and LinkedIn as standard. We can add YouTube or Pinterest where they genuinely suit the business, but we will tell you if we think a platform is not worth your time.</p>' },
      { q: 'Do you reply to comments and messages?', a: '<p>Yes, within one working day. Anything that needs your input — a pricing question, a complaint, a booking — gets passed to you with a suggested reply.</p>' },
      { q: 'Do you write the content or do we?', a: '<p>We do. You approve it. If you want to write some of it yourself we will build that into the calendar, but the default is that it comes off your desk entirely.</p>' },
      { q: 'Do you handle photography and video?', a: '<p>Yes. Grow includes short-form video. Larger productions are quoted separately.</p>' },
      { q: 'Will you post every day?', a: '<p>Only if it is right for your business, which it often is not. We have cut clients from thirty posts a month to twelve and watched their enquiries go up. Volume is not the goal.</p>' },
      { q: 'What if we do not like a post?', a: '<p>You see everything before it goes out. Revisions are included — there is no cap and no charge for them.</p>' },
    ],
  },
  {
    title: 'Google Business Profile and local search',
    items: [
      { q: 'Why does the Google listing matter so much?', a: '<p>For most local businesses it gets more views than the website does. It is where people find your hours, your phone number, your photos and your reviews, and it is usually the last thing anyone updates.</p>' },
      { q: 'Can you fix a listing that is wrong or suspended?', a: '<p>Usually. Wrong information, duplicate listings and unverified profiles are routine. Suspensions depend on why Google suspended it — we will tell you honestly whether we think it is recoverable.</p>' },
      { q: 'Do the UK advertising rules affect what we can post?', a: '<p>Yes. Paid partnerships, gifted products and any post with a commercial relationship behind it have to be clearly labelled under the CAP Code, and claims about your product have to be substantiated. We build that into the content rather than leaving you to spot it.</p>' },
      { q: 'Do you handle reviews?', a: '<p>We respond to all of them within forty-eight hours, using a policy we agree with you first. We do not write fake reviews or buy them, and we will not work with anyone who wants us to.</p>' },
      { q: 'What about multiple locations?', a: '<p>Covered in the Full service package. Each location gets its own profile with its own hours, photos and posts, managed centrally so they stay consistent.</p>' },
    ],
  },
  {
    title: 'Printed materials',
    items: [
      { q: 'What can you produce?', a: '<p>Brochures, catalogues, menus, business cards, signage, packaging, exhibition panels and vehicle graphics. Design through to delivered stock.</p>' },
      { q: 'Do you arrange the printing or just the design?', a: '<p>Both, unless you have a printer you already use, in that case we supply print-ready artwork to their specification and deal with them directly on your behalf.</p>' },
      { q: 'How do you decide quantities?', a: '<p>Together, and usually lower than people expect. Over-ordering to hit a per-unit price is how businesses end up with four thousand outdated brochures in a storeroom.</p>' },
    ],
  },
  {
    title: 'Website development',
    items: [
      { q: 'What does a Shopify build include?', a: '<p>Theme build and customisation, product and collection setup, payments and shipping configuration, speed and mobile optimisation, and a training session so your team can run it. From £699.</p>' },
      { q: 'How long does a store take?', a: '<p>Four to six weeks for a straightforward catalogue. Larger catalogues or custom functionality take longer, and we will give you a date in the proposal rather than after we start.</p>' },
      { q: 'Can you work on our existing store?', a: '<p>Yes. Sometimes a rebuild is not needed and the problem is speed, structure or checkout, all of which are cheaper to fix than to replace.</p>' },
      { q: 'Will the store handle UK VAT and shipping correctly?', a: '<p>Yes. We configure VAT rates, VAT-inclusive pricing display, UK and international shipping zones, and the returns and cancellation information UK consumer law requires you to show.</p>' },
      { q: 'Who pays for the Shopify subscription and apps?', a: '<p>You do, on your own account. We will recommend the minimum set of apps that does the job, because app subscriptions quietly become one of the larger running costs of a store.</p>' },
      { q: 'What happens after the build?', a: '<p>You get admin access, documentation and training. You can run it yourself, or add ongoing maintenance through the Full service package.</p>' },
    ],
  },
  {
    title: 'Contracts, ownership and leaving',
    items: [
      { q: 'Am I locked into a contract?', a: '<p>Three months to begin with, because nothing meaningful shows up in less time. After that it is month to month with thirty days\' notice.</p>' },
      { q: 'Who owns the accounts and the artwork?', a: '<p>You do, from day one. Social accounts, Google profile, domain and Shopify admin are registered in your name and we are added as users. Design files are handed over in editable formats.</p>' },
      { q: 'What happens if we leave?', a: '<p>We remove our access, hand over a folder containing every source file, login list and document, and run a handover call with whoever is picking it up. Nothing is held back as leverage.</p>' },
      { q: 'Do you work with our competitors?', a: '<p>Not within the same category and the same city. If you are a restaurant in one area, we will not take another restaurant in that area. We will tell you before signing if there is a conflict.</p>' },
      { q: 'Do you work with businesses across the UK?', a: '<p>Yes. Everything except the on-site shoots in the Full service package is handled remotely, and around a third of our clients we have never met in person.</p>' },
      { q: 'Will you work alongside our existing designer or agency?', a: '<p>Often, yes — as long as it is clear who is accountable for what. We would rather take one part and do it properly than take everything and stretch.</p>' },
    ],
  },
];
