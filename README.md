# Aximiz Marketing website

Next.js + Tailwind, hosted on Vercel. Moved from the Shopify store aximizmarketing.myshopify.com in December 2026. Page addresses match the old Shopify ones (`/pages/...`, `/blogs/marketing/...`, `/collections`).

## Where to edit things
- Phone, emails, address, opening hours: `lib/site.ts`
- Services and their prices: `lib/services.ts`
- Reach / Engage / Grow packages: `lib/packages.ts`
- FAQ: `lib/faq.ts`
- Blog posts: `lib/articles.ts`
- Page text: `app/page.tsx` (home) and `components/pages/*`

## Enquiry forms
Forms are sent by Web3Forms (free). Get an access key at web3forms.com, then in Vercel add the environment variable `NEXT_PUBLIC_WEB3FORMS_KEY` and redeploy.

## Run locally
npm install && npm run dev
