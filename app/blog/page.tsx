import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/mdx';
import PageHeader from '@/components/PageHeader';
import BlogCards from '@/components/BlogCards';
import { getBreadcrumbSchema, SITE_CONFIG } from '@/lib/seo/schema';
import FinalCtaSection from '@/components/FinalCtaSection';

export const metadata: Metadata = {
  title: 'Medical Equipment Insights & Technical Guides Kenya',
  description:
    'Expert biomedical engineering articles on choosing X-ray machines, clinic setup checklists, laboratory equipment calibration, and maintenance standards in Kenya.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Medical Equipment Insights & Biomedical Guides Kenya | Medwise',
    description:
      'Technical guides on medical device procurement, X-ray selection, laboratory analyzer maintenance, and precision calibration in Kenya.',
    url: `${SITE_CONFIG.url}/blog`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        alt: `${SITE_CONFIG.name}: Technical Knowledge & Guides`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medical Equipment Insights & Biomedical Guides Kenya | Medwise',
    description:
      'Technical guides on medical device procurement, X-ray selection, laboratory analyzer maintenance, and precision calibration in Kenya.',
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog Insights', url: '/blog' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <PageHeader
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Blog' }]}
        title="Medical equipment guides and price lists"
        intro="Buying guides, equipment lists with prices, and maintenance advice written by biomedical engineers for clinics, laboratories and hospitals in Kenya."
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="container-site">
          <BlogCards posts={posts} headingLevel={2} />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
