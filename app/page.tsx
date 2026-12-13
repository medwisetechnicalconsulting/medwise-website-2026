import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import CategoryGridSection from '@/components/CategoryGridSection';
import ServicesSection from '@/components/ServicesSection';
import HowWeHelp from '@/components/HowWeHelp';
import ProblemSection from '@/components/ProblemSection';
import BrandsSection from '@/components/BrandsSection';
import ServiceAreasSection from '@/components/ServiceAreasSection';
import GallerySection from '@/components/GallerySection';
import FaqSection from '@/components/FaqSection';
import FinalCtaSection from '@/components/FinalCtaSection';
import BlogPreviewSection from '@/components/BlogPreviewSection';
import { SITE_CONFIG, getFaqSchema } from '@/lib/seo/schema';
import { HOME_FAQS } from '@/lib/home-faqs';

export const metadata: Metadata = {
  title: { absolute: 'Medical Equipment Sourcing, Calibration & Consulting Kenya | Medwise' },
  description:
    'Medwise Technical Consulting provides brand-neutral medical device advisory, equipment sourcing, installation, training, precision calibration, and preventive maintenance in Kenya.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Medwise Technical Consulting: Medical Device Advisory & Sourcing Kenya',
    description:
      'Independent biomedical engineering consulting, medical equipment sourcing, and laboratory maintenance for healthcare facilities across Kenya.',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        alt: `${SITE_CONFIG.name}: Independent Medical Device Advisory Kenya`,
      },
    ],
  },
};

export default function HomePage() {
  const faqLd = getFaqSchema(HOME_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <Hero />
      {/* The full product range right after the hero, as buyers expect from a supplier. */}
      <CategoryGridSection />
      <ServicesSection />
      {/* Real project photos: the strongest proof, so they come early. */}
      <GallerySection />
      <HowWeHelp />
      <ProblemSection />
      <BrandsSection />
      <ServiceAreasSection />
      <FaqSection />
      <BlogPreviewSection />
      <FinalCtaSection />
    </>
  );
}
