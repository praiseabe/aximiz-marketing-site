# Aximiz Marketing website

Next.js + Tailwind, exported as static pages and hosted free on Cloudflare Pages. Moved from the Shopify store aximizmarketing.myshopify.com in December 2026. Page addresses match the old Shopify ones (`/pages/...`, `/blogs/marketing/...`, `/collections`); old Shopify-only links are redirected in `public/_redirects`.

## Cloudflare Pages settings
- Framework preset: Next.js (Static HTML Export)
- Build command: `npx next build`
- Build output directory: `out`
- Environment variables: `NEXT_PUBLIC_WEB3FORMS_KEY` (and `NEXT_PUBLIC_SITE_URL` once the domain is connected)

## Where to edit things
- Phone, emails, address, opening hours: `lib/site.ts`
- Services and their prices: `lib/services.ts`
- Reach / Engage / Grow packages: `lib/packages.ts`
- FAQ: `lib/faq.ts`
- Blog posts: `lib/articles.ts`
- Page text: `app/page.tsx` (home) and `components/pages/*`

## Enquiry forms
Forms are sent by Web3Forms (free, 250 a month). Get an access key at web3forms.com, add it in Cloudflare Pages as `NEXT_PUBLIC_WEB3FORMS_KEY`, then retry the latest deployment so it is built in.

## Run locally
npm install && npm run dev
