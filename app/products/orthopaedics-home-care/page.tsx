import type { Metadata } from 'next';
import FaqList from '@/components/FaqList';
import PageHeader from '@/components/PageHeader';
import FinalCtaSection from '@/components/FinalCtaSection';
import ProductsCatalogClient from '@/components/ProductsCatalogClient';
import { SITE_CONFIG, getBreadcrumbSchema, getCatalogListSchema, getFaqSchema } from '@/lib/seo/schema';
import { getProductPath } from '@/lib/products';
import { ORTHO_CATALOG, ORTHO_CATEGORIES_CONFIG } from '@/lib/orthopaedics';

const PATH = '/products/orthopaedics-home-care';
const TITLE = 'Wheelchairs, Crutches & Orthopaedic Supplies in Kenya';
const DESCRIPTION =
  'Wheelchairs, crutches, walking aids, orthopaedic supports, compression stockings, TENS machines, massage beds and plaster cutters in Kenya, with prices in KSh.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'wheelchair price in Kenya',
    'electric wheelchair Kenya',
    'reclining wheelchair Kenya',
    'commode wheelchair Kenya',
    'commode chair Kenya',
    'crutches Kenya',
    'elbow crutches Kenya',
    'walking stick Kenya',
    'white cane Kenya',
    'TENS machine Kenya',
    'massage bed Kenya',
    'plaster cutter Kenya',
    'knee brace Kenya',
    'lumbar support belt Kenya',
    'cervical collar Kenya',
    'compression stockings Kenya',
    'orthopaedic supplies Kenya',
    'physiotherapy equipment Kenya',
    'home care equipment Kenya',
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: `${SITE_CONFIG.url}${PATH}`,
    title: `${TITLE} | Medwise`,
    description: DESCRIPTION,
    siteName: SITE_CONFIG.name,
    images: [{ url: SITE_CONFIG.ogImage, alt: 'Orthopaedic, physiotherapy and home care equipment in Kenya' }],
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
    question: 'Which wheelchair should I choose?',
    answer:
      'A standard folding wheelchair suits most patients who can sit upright and move short distances. Choose detachable armrests and footrests if the patient transfers sideways to a bed or toilet, a reclining wheelchair if they cannot sit upright for long, a commode wheelchair if they need to use the toilet without changing chairs, and an electric wheelchair if they cannot push themselves. Tell us about the patient and we will advise before you buy.',
  },
  {
    question: 'Elbow crutches or armpit crutches?',
    answer:
      'Armpit (axillary) crutches give the most support and are easy to learn, so they are the usual choice for a short time after a fracture or operation. Elbow (forearm) crutches allow a more natural walking pattern and avoid pressure under the arm, so they are often preferred for longer-term use. A physiotherapist can advise which suits the patient.',
  },
  {
    question: 'How do I get the right size of support, brace or stocking?',
    answer:
      'Supports, braces, collars and compression stockings are sized by body measurements, such as waist, knee, ankle, calf or neck circumference. Send us the measurements and we will match the size. The compression class of medical stockings should be chosen with a clinician, as stockings are not suitable for everyone.',
  },
  {
    question: 'How much do these items cost?',
    answer:
      'Each product shows its price in KSh. Prices can change with stock and the model supplied, so we confirm the price with your quotation. Tap WhatsApp on any product or call +254 117 233 522 to order or to ask for photos of the models in stock.',
  },
  {
    question: 'Do you deliver across Kenya?',
    answer:
      'Yes. We deliver to hospitals, clinics, physiotherapy practices and patients at home across Kenya. Delivery time depends on your location and the items ordered, and we confirm it with your quotation.',
  },
];

export default function OrthopaedicsHomeCarePage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: 'Orthopaedics, physiotherapy and home care', url: PATH },
  ]);

  const productListLd = getCatalogListSchema(
    {
      name: 'Orthopaedic, Physiotherapy and Home Care Equipment in Kenya',
      description: DESCRIPTION,
      pagePath: PATH,
    },
    ORTHO_CATALOG.map((product) => ({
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
          { name: 'Orthopaedics, physiotherapy and home care' },
        ]}
        title="Orthopaedic, physiotherapy and home care equipment in Kenya"
        intro="Wheelchairs, crutches and walking aids, orthopaedic supports and compression stockings, physiotherapy equipment and plaster cutters, for hospitals, clinics and patients at home, with prices in KSh."
      />

      <section aria-label="Product catalogue" className="bg-white py-10 sm:py-14">
        <div className="container-site">
          <ProductsCatalogClient
            products={ORTHO_CATALOG}
            categories={ORTHO_CATEGORIES_CONFIG}
            labels={{
              all: 'All products',
              noun: 'products',
              count: 'products',
              search: 'Search wheelchairs, crutches, supports...',
            }}
          />
        </div>
      </section>

      <section className="bg-[hsl(var(--muted))] py-16 sm:py-20">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">Common questions</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
              Choosing a wheelchair, crutches and the right size of support.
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
