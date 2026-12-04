export type Article = {
  handle: string;
  title: string;
  date: string; // ISO
  image: string;
  excerpt: string;
  bodyHtml: string;
};

export const blogTitle = 'Marketing';

export const articles: Article[] = [
  {
    handle: 'posting-every-day-is-not-a-strategy',
    title: 'Posting every day is not a strategy',
    date: '2026-09-13T15:47:39Z',
    image: '/images/blog-posting-strategy.jpg',
    excerpt:
      'Almost every business we meet believes they should be posting more. It is the default diagnosis, and it is usually wrong.',
    bodyHtml: `<p>Almost every business we meet believes they should be posting more. It is the default diagnosis, and it is usually wrong. Volume is the easiest thing to measure and the easiest thing to promise, which is why agencies sell it.</p>
<h2>What happened with the client</h2>
<p>A furniture retailer came to us posting daily across three platforms. Thirty pieces a month, mostly product shots with a price and a phone number. Engagement was low, follower growth had flatlined, and enquiries from social were negligible.</p>
<p>We cut them to twelve posts a month. Same budget. The difference was that each of the twelve took the time that had previously been spread across three: properly lit photography in the showroom, a genuine story about the piece or the customer who bought it, and a reason to comment rather than scroll.</p>
<p>Enquiries attributable to social went from a handful to consistent within three months. Follower count grew more slowly than it had in their best months, which is worth saying plainly, because the number that looks like success and the number that produces revenue are not the same one.</p>
<h2>Why more posts often perform worse</h2>
<p>Three things happen when volume is the target.</p>
<p><strong>Quality falls to fill the calendar.</strong> The twenty-eighth post of the month is not your best idea, it is whatever was available on the day.</p>
<p><strong>Weak posts train the algorithm.</strong> Platforms judge you on how the last few pieces performed. A stream of posts nobody engages with suppresses the reach of the good one that follows.</p>
<p><strong>The audience tunes out.</strong> Someone who has scrolled past you eleven times this month is not primed to notice the twelfth. Familiarity without interest is worse than absence.</p>
<h2>What to do instead</h2>
<p>Decide what a post is for before deciding how many to make. For most of our clients there are only three useful jobs: show the product in a way a photograph on a website cannot, prove that other people buy from you, and answer the question a customer always asks before purchasing.</p>
<p>If a planned post does not do one of those, it is filler, and filler has a cost.</p>
<h2>The number that actually matters</h2>
<p>Not reach, not followers, not engagement rate. Enquiries, bookings or sales you can trace back. Those are harder to measure and far less flattering, which is precisely why they are the ones to look at.</p>
<p>We would rather show a client twelve posts and four enquiries than thirty posts and a rising follower count. One of those pays for the retainer.</p>`,
  },
  {
    handle: 'what-a-shopify-store-actually-costs-to-run',
    title: 'What a Shopify store actually costs to run',
    date: '2026-09-13T15:30:29Z',
    image: '/images/blog-shopify-cost.jpg',
    excerpt:
      'Clients ask what a Shopify store costs and get quoted a build fee. The build fee is usually the smallest number in the first year.',
    bodyHtml: `<p>Clients ask what a Shopify store costs and get quoted a build fee. The build fee is usually the smallest number in the first year. Here is the full picture, based on the stores we currently maintain.</p>
<h2>The build</h2>
<p>A straightforward catalogue on a customised existing theme runs from around £699 and takes four to six weeks. Custom functionality, complex product variants or migrating a large catalogue push that up. Be suspicious of anyone quoting a fixed price before they have seen your product data, because product data is where the effort hides.</p>
<h2>The platform</h2>
<p>Shopify's own subscription is the predictable part. It is published on their site and does not surprise anyone. Check the current plans directly rather than trusting a figure from an article, because pricing changes.</p>
<h2>Transaction costs</h2>
<p>Card processing is charged per transaction as a percentage plus a fixed fee. If you use a payment provider other than Shopify's own, there is an additional platform fee on top. For most small stores this is the second largest cost after the build, and it scales directly with success, so model it at your expected revenue rather than today's.</p>
<h2>Apps</h2>
<p>This is the cost that creeps. Each app looks inexpensive monthly. A typical store we inherit is running eleven of them: reviews, email, loyalty, upsells, a page builder, a currency converter, two abandoned-cart tools that duplicate each other, and something nobody remembers installing.</p>
<p>Our rule is that an app has to either make money or save a person's time, measurably. We usually remove three or four on taking over a store, and the store works no worse for it. Apps also slow the site down, so the cost is not only the subscription.</p>
<h2>The theme</h2>
<p>Premium themes are a one-off purchase, and a good one is worth paying for. The hidden cost is updates: themes get new versions, and if yours has been customised, applying an update is development work rather than a button. Budget for that once a year or accept that you will fall behind.</p>
<h2>Maintenance</h2>
<p>The line nobody quotes. Products change, promotions need building, payment providers change their requirements, and something breaks after a platform update. A store with no maintenance budget does not stay still, it degrades. Plan for a few hours a month, whether that is your time or ours.</p>
<h2>Photography and content</h2>
<p>Strictly not a Shopify cost, but it is the one that decides whether the store sells. Product photography is the highest-return spend in this entire list and the one most often skipped, because it arrives after the build when the budget is spent.</p>
<h2>The honest summary</h2>
<p>For a small UK store, the build is roughly a third of your first-year cost. The rest is platform, processing, apps, maintenance and content. If a quote covers only the build and calls that the cost of the store, it is not wrong, but it is answering a different question from the one you asked.</p>`,
  },
  {
    handle: 'printed-brochures-are-not-dead-badly-printed-ones-are',
    title: 'Printed brochures are not dead, badly printed ones are',
    date: '2026-09-13T15:28:19Z',
    image: '/images/blog-brochure-print.jpg',
    excerpt:
      'Every year someone declares print dead, and every year our clients with showrooms, counters and trade stands keep asking for it.',
    bodyHtml: `<p>Every year someone declares print dead, and every year our clients with showrooms, counters and trade stands keep asking for it. The reason is that a brochure does something a website cannot: it stays in the room after you leave, and it survives the customer forgetting your name.</p>
<p>What has died is cheap print. A flimsy leaflet on thin stock actively damages the impression of a business, because people read production quality as a proxy for competence. If you are going to print, the decisions below are what separate a piece that works from one that goes straight in the bin.</p>
<h2>Stock weight</h2>
<p>Paper is measured in grams per square metre. A standard office sheet is 80gsm. A leaflet on 130gsm feels disposable. At 170gsm it feels considered. A business card below 350gsm feels like a photocopy. Weight is the single cheapest upgrade available to you and the one clients most often decline to save a small amount.</p>
<h2>Finish</h2>
<p>Matt laminate resists fingerprints and feels more expensive. Gloss makes photography sing but shows every mark, which matters for anything handled repeatedly — menus especially. Uncoated stock takes a pen, which is the right choice if anyone needs to write on it. Soft-touch laminate feels excellent and costs more than most small runs justify.</p>
<h2>Quantity</h2>
<p>This is where most money is wasted. Per-unit price falls steeply with volume, so printers will quote you five thousand when you asked for five hundred, and the saving per brochure looks compelling. Then your address changes, or a product is discontinued, and four thousand units go in a skip.</p>
<p>Order what you will use in six to nine months. The extra per-unit cost is almost always less than the value of the stock you would have thrown away.</p>
<h2>Briefing the printer</h2>
<p>Printers work from specifications, not intentions. A usable brief states the flat size and folded size, the stock and finish for cover and inside pages, the number of pages, the quantity, whether it is full colour on both sides, and the delivery address and date. Supply artwork as a press-ready PDF with 3mm bleed and fonts embedded.</p>
<p>Ask for a proof. On a digital run a PDF proof is usually enough. On anything litho-printed, or anything where colour accuracy matters — packaging, a brand rollout — ask for a physical proof and look at it in daylight.</p>
<h2>What we actually see working</h2>
<p>Three formats earn their cost consistently for the businesses we work with. A single well-made A5 card that a customer keeps. A showroom catalogue heavy enough that people do not roll it up. And signage, which is print that nobody calls print but which quietly does more selling than any brochure.</p>
<p>The common thread is that each one is encountered at a moment when the customer is already paying attention. Print fails when it is used to create attention and succeeds when it is used to convert it.</p>`,
  },
  {
    handle: 'how-to-answer-a-bad-review-without-making-it-worse',
    title: 'How to answer a bad review without making it worse',
    date: '2026-09-13T15:00:30Z',
    image: '/images/blog-bad-review.jpg',
    excerpt:
      'A bad review feels personal, and the instinct is to defend yourself. That instinct is the problem.',
    bodyHtml: `<p>A bad review feels personal, and the instinct is to defend yourself. That instinct is the problem. The review is not a conversation with the person who wrote it. It is a piece of writing that hundreds of future customers will read, and they will judge you on your reply far more than on the complaint.</p>
<h2>The structure</h2>
<p>We give every client the same four-sentence shape, in this order.</p>
<p><strong>One: thank them.</strong> Not effusively. "Thank you for taking the time to tell us about this" is enough. It signals to the reader that feedback is welcome here.</p>
<p><strong>Two: acknowledge the specific thing.</strong> Name it. "You waited forty minutes for your table and nobody explained why" shows you read the review. A generic "we are sorry you had a poor experience" shows you did not.</p>
<p><strong>Three: say what you have done.</strong> Not what you will consider. Something concrete, even if small: you have spoken to the team, changed the process, added staff on that shift. This is the sentence that converts a reader.</p>
<p><strong>Four: move it offline.</strong> Give a direct email address or phone number and invite them to contact you. This ends the public exchange without looking like you are hiding.</p>
<h2>The two things never to write</h2>
<p><strong>Never dispute the facts in public.</strong> Even when the reviewer is wrong, and sometimes they are plainly wrong, arguing makes you look worse than the original complaint did. A reader cannot verify who is right. They can see who is defensive. If a review is genuinely fabricated, report it to the platform and reply briefly and neutrally in the meantime.</p>
<p><strong>Never mention their name or their booking details.</strong> Confirming that someone was a customer, what they bought or when they visited is disclosing their personal data on a public page. It is also the fastest way to turn a one-star review into a complaint about your business elsewhere.</p>
<h2>Speed matters more than polish</h2>
<p>We answer reviews within 48 hours for our clients, and we would suggest the same to anyone doing it themselves. A thoughtful reply three weeks later is read as damage control. A decent reply the next day is read as normal practice.</p>
<h2>What a good policy looks like</h2>
<p>Agree in advance who replies, what they are allowed to offer without asking, and which situations get escalated. Most businesses that respond badly do so because the person replying was improvising under pressure. A one-page policy removes that.</p>
<p>One last thing: reply to the good reviews too. It costs a minute, and a listing where every review has a response is a considerably stronger signal than a high average with silence underneath it.</p>`,
  },
  {
    handle: 'your-google-business-profile-is-doing-more-work-than-your-website',
    title: 'Your Google Business Profile is doing more work than your website',
    date: '2026-09-13T13:24:03Z',
    image: '/images/blog-google-profile.jpg',
    excerpt:
      'When we take on a new client we look at the Google Business Profile before we look at anything else.',
    bodyHtml: `<p>When we take on a new client we look at the Google Business Profile before we look at anything else. Not because it is the most interesting channel, but because it is almost always the one with the largest gap between what it is doing and what it could be doing.</p>
<p>The reason is simple. Someone searching for a kitchen showroom in their town is shown a map and three listings before they are shown a single website. Those listings carry your hours, your phone number, your photographs and your reviews. A customer can decide whether to call you without ever visiting your site.</p>
<h2>The fifteen-minute audit</h2>
<p>We work through the same six checks every time, and we find problems in almost every account.</p>
<h3>1. Is it claimed and verified?</h3>
<p>An unclaimed listing still appears, it just cannot be edited by you. Anyone can suggest changes to it, including competitors and well-meaning members of the public. If you have never verified yours, someone else is effectively in control of how your business appears.</p>
<h3>2. Are the hours right, including holidays?</h3>
<p>Wrong hours are the most common fault and the most expensive one. A customer who drives to a closed shop does not usually give you a second attempt. Bank holidays matter here more than people expect, because Google prompts users with "hours might differ" warnings that push them towards a competitor showing confirmed hours.</p>
<h3>3. Are there duplicates?</h3>
<p>Businesses that have moved, rebranded or changed phone number often have two or three listings competing with each other. Reviews scatter across them, and Google is not reliable about picking the right one to show.</p>
<h3>4. When was the last photo added?</h3>
<p>Listings with recent photography get more engagement, and it does not need to be a professional shoot. Current, honest photographs of the actual premises outperform stock imagery every time. If the newest picture is four years old, customers notice.</p>
<h3>5. Are reviews answered?</h3>
<p>Not just the bad ones. A listing where every review has a reply reads as a business that is paying attention. A listing with thirty reviews and no replies reads as one that has stopped caring, regardless of the star rating.</p>
<h3>6. Do the categories match what you actually sell?</h3>
<p>The primary category has a heavy influence on which searches you appear in. We regularly find businesses filed under a category they picked in a hurry years ago that no longer describes the majority of their revenue.</p>
<h2>What changes when you fix it</h2>
<p>The metric worth watching is not views. It is direction requests and calls, because those are people deciding to come to you. In our experience the fixes above show up in those numbers within four to six weeks, which is considerably faster than organic social.</p>
<p>None of this is difficult. It is simply nobody's job, which is why it stays undone. If you want us to run the audit on yours, send us the listing and we will tell you what we would change, whether or not you hire us.</p>`,
  },
];

export const getArticle = (handle: string) => articles.find((a) => a.handle === handle);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });
