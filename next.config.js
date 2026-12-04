/** @type {import('next').NextConfig} */
// Built as plain static pages (the `out` folder) for Cloudflare Pages.
// Redirects for old Shopify addresses live in public/_redirects.
module.exports = {
  output: 'export',
  images: { unoptimized: true },
};
