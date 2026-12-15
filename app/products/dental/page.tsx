import type { Metadata } from 'next';
import FaqList from '@/components/FaqList';
import PageHeader from '@/components/PageHeader';
import FinalCtaSection from '@/components/FinalCtaSection';
import ProductsCatalogClient from '@/components/ProductsCatalogClient';
import { SITE_CONFIG, getBreadcrumbSchema, getCatalogListSchema, getFaqSchema } from '@/lib/seo/schema';
import { getProductPath } from '@/lib/products';
import { DENTAL_CATALOG, DENTAL_CATEGORIES_CONFIG } from '@/lib/dental';

const PATH = '/products/dental';
const TITLE = 'Dental Equipment & Prices in Kenya';
const DESCRIPTION =
  'Dental chair units, digital dental X-ray, compressors, autoclaves, scalers, curing lights, apex locators and endomotors in Kenya, with prices in KSh.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'dental chair price in Kenya',
    'dental unit Kenya',
    'ZZLINKER dental chair Kenya',
    'dental X-ray price Kenya',
    'digital dental sensor Kenya',
    'dental compressor Kenya',
    'oil-free dental compressor price',
    'dental autoclave Kenya',
    'Class B autoclave price Kenya',
    'ultrasonic scaler Kenya',
    'LED curing light Kenya',
    'apex locator price Kenya',
    'endomotor Kenya',
    'amalgamator Kenya',
    'dental equipment suppliers Kenya',
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: `${SITE_CONFIG.url}${PATH}`,
    title: `${TITLE} | Medwise`,
    description: DESCRIPTION,
    siteName: SITE_CONFIG.name,
    images: [{ url: SITE_CONFIG.ogImage, alt: 'Dental equipment in Kenya' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TITLE} | Medwise`,
    description: DESCRIPTION,
    images: [SITE_CONFIG.ogImage],
  },
};

const faqs = [
  {
    question: 'What do I need to open a dental clinic?',
    answer:
      'For one chair, the core list is a dental unit, an oil-free compressor, an autoclave, an ultrasonic scaler and a curing light. Most clinics add an X-ray early on, and an apex locator and endomotor once they do root canals. Our dental equipment list on the blog goes through the full setup and what it costs.',
  },
  {
    question: 'Which compressor size do I need?',
    answer:
      'The 35 litre compressor is enough for one chair. Choose the 60 litre if you have two chairs, a single chair that runs all day, or plans to add a second chair. Both are oil-free, so the air reaching the patient is clean.',
  },
  {
    question: 'Why a Class B autoclave?',
    answer:
      'A Class B autoclave removes the air with a vacuum before it sterilises, so steam gets inside handpieces and other hollow instruments and into wrapped packs. A basic autoclave without a vacuum cannot do that reliably, which is why Class B is the standard for dental work.',
  },
  {
    question: 'Do you install the dental chair?',
    answer:
      'Yes. Before delivery we check that the room has the power, water and drainage the chair needs and where the compressor will go. Our engineers then install the unit and train your staff to use it.',
  },
  {
    question: 'How much does dental equipment cost?',
    answer:
      'Each product shows its price in KSh, and items marked "Price on request" are quoted when you ask. Prices can change with stock and the model supplied, so we confirm the price with your quotation. For a full clinic setup we quote the whole list together. Tap WhatsApp on any product or call +254 117 233 522.',
  },
];

export default function DentalPage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: 'Dental', url: PATH },
  ]);

  const productListLd = getCatalogListSchema(
    {
      name: 'Dental Equipment in Kenya',
      description: DESCRIPTION,
      pagePath: PATH,
    },
    DENTAL_CATALOG.map((product) => ({
      id: product.id,
      name: product.name,
      description: product.description,
      pagePath: PATH,
      itemPath: getProductPath(product.id),
      image: product.image,
      model: product.model,
      category: product.subcategory,
      price: product.price,
      specs: product.specs,
    }))
  );
  const faqLd = getFaqSchema(faqs);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productListLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <PageHeader
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Products', href: '/products' },
          { name: 'Dental' },
        ]}
        title="Dental equipment in Kenya"
        intro="Dental chair units, digital X-ray, compressors and autoclaves, scalers, curing lights and root canal equipment for dental clinics, with prices in KSh. Our engineers install the chair and train your staff."
      />

      <section aria-label="Product catalogue" className="bg-white py-10 sm:py-14">
        <div className="container-site">
          <ProductsCatalogClient
            products={DENTAL_CATALOG}
            categories={DENTAL_CATEGORIES_CONFIG}
            labels={{
              all: 'All products',
              noun: 'products',
              count: 'products',
              search: 'Search chairs, compressors, scalers...',
            }}
          />
        </div>
      </section>

      <section className="bg-[hsl(var(--muted))] py-16 sm:py-20">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">Common questions</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
              Setting up a dental clinic, compressors and sterilisation.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
