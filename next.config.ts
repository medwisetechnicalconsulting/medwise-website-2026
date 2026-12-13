import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Product pages that moved when the catalogue was split into categories.
  // Query strings carry over, so /products?category=hematology keeps its filter.
  async redirects() {
    return [
      {
        source: '/products',
        has: [{ type: 'query', key: 'category' }],
        destination: '/products/laboratory-equipment',
        permanent: true,
      },
      { source: '/products/consumables', destination: '/products/lab-consumables', permanent: true },
      { source: '/products/others', destination: '/products/solutions-by-department', permanent: true },
      { source: '/products/theater-and-icu', destination: '/products/theatre-surgical', permanent: true },
      { source: '/products/maternity', destination: '/products/maternal-newborn', permanent: true },
    ];
  },
};

export default nextConfig;
