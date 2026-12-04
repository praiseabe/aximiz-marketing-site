/** @type {import('next').NextConfig} */
module.exports = {
  images: { unoptimized: true },
  async redirects() {
    return [
      // Old Shopify addresses that no longer have their own page
      { source: '/blogs/news', destination: '/blogs/marketing', permanent: true },
      { source: '/blogs/news/:path+', destination: '/blogs/marketing', permanent: true },
      { source: '/collections/:path+', destination: '/collections', permanent: true },
      { source: '/policies/privacy-policy', destination: '/pages/privacy-policy', permanent: true },
      { source: '/policies/terms-of-service', destination: '/pages/terms-of-service', permanent: true },
      { source: '/pages/websites-development', destination: '/pages/website-development', permanent: true },
      { source: '/search', destination: '/', permanent: false },
      { source: '/cart', destination: '/', permanent: false },
      { source: '/account/:path*', destination: '/', permanent: false },
      { source: '/products/:path*', destination: '/collections', permanent: false },
    ];
  },
};
