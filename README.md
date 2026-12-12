# Aximiz Marketing website

Next.js + Tailwind, exported as static pages and hosted free on Cloudflare. Moved from the Shopify store aximizmarketing.myshopify.com in December 2026. Page addresses match the old Shopify ones (`/pages/...`, `/blogs/marketing/...`, `/collections`); old Shopify-only links are redirected in `public/_redirects`.

## Cloudflare settings (Pages)
Live at https://marketing.aximiz.co.uk (GoDaddy CNAME `marketing` -> the project's `.pages.dev` address; the domain's DNS stays at GoDaddy).
- Framework preset: Next.js (Static HTML Export)
- Build command: `npx next build`
- Build output directory: `out`
- Build variables: `NEXT_PUBLIC_WEB3FORMS_KEY`, `NEXT_PUBLIC_SITE_URL=https://marketing.aximiz.co.uk`

`wrangler.jsonc` is the earlier Workers setup (aximiz-marketing-site.muddy-grass-feab.workers.dev); keep it until the Pages site is live, then the Worker can be deleted.

## Where to edit things
- Phone, emails, address, opening hours: `lib/site.ts`
- Services and their prices: `lib/services.ts`
- Reach / Engage / Grow packages: `lib/packages.ts`
- FAQ: `lib/faq.ts`
- Blog posts: `lib/articles.ts`
- Page text: `app/page.tsx` (home) and `components/pages/*`

## Enquiry forms
Forms are sent by Web3Forms (free, 250 a month). Get an access key at web3forms.com, add it in the Cloudflare Pages project (Settings → Variables and secrets) as `NEXT_PUBLIC_WEB3FORMS_KEY`, then retry the latest deployment so it is built in.

## Run locally
npm install && npm run dev
