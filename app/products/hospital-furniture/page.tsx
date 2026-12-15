import type { Metadata } from 'next';
import FaqList from '@/components/FaqList';
import PageHeader from '@/components/PageHeader';
import FinalCtaSection from '@/components/FinalCtaSection';
import ProductsCatalogClient from '@/components/ProductsCatalogClient';
import { SITE_CONFIG, getBreadcrumbSchema, getCatalogListSchema, getFaqSchema } from '@/lib/seo/schema';
import { getProductPath } from '@/lib/products';
import { FURNITURE_CATALOG, FURNITURE_CATEGORIES_CONFIG } from '@/lib/hospital-furniture';

const PATH = '/products/hospital-furniture';
const TITLE = 'Hospital Beds & Furniture Prices in Kenya';
const DESCRIPTION =
  'Hospital beds, ICU beds, mattresses, examination couches, delivery beds, crash carts, trolleys, bedside lockers and drip stands in Kenya, with prices in KSh.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'hospital bed price in Kenya',
    'single crank hospital bed Kenya',
    'double crank hospital bed Kenya',
    'three crank hospital bed Kenya',
    'electric hospital bed Kenya',
    'ICU bed price Kenya',
    'hospital mattress Kenya',
    'examination couch price Kenya',
    'delivery bed price Kenya',
    'crash cart Kenya',
    'emergency trolley Kenya',
    'patient trolley Kenya',
    'stretcher price Kenya',
    'instrument trolley Kenya',
    'Mayo trolley Kenya',
    'linen trolley Kenya',
    'bedside locker Kenya',
    'overbed table Kenya',
    'drip stand Kenya',
    'hospital furniture Kenya',
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: `${SITE_CONFIG.url}${PATH}`,
    title: `${TITLE} | Medwise`,
    description: DESCRIPTION,
    siteName: SITE_CONFIG.name,
    images: [{ url: SITE_CONFIG.ogImage, alt: 'Hospital beds and furniture in Kenya' }],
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
    question: 'Which hospital bed should I choose?',
    answer:
      'A single crank bed, which raises the backrest, suits general wards and health centres. A double crank bed also raises the legs, which stops patients sliding down the bed. A three crank bed adds height adjustment, which makes getting in and out safer and saves nurses\' backs. Electric beds do the same with a hand remote, and the five function ICU bed also tilts head-down and head-up for critical care. Tell us about the ward and we will advise before you buy.',
  },
  {
    question: 'Do the beds come with a mattress?',
    answer:
      'The single crank bed and the three crank bed include a mattress. For the other beds, the waterproof mackintosh mattress is sold separately: KSh 5,500 for a single crank bed and KSh 6,000 for a double crank bed. Ask us about mattresses for electric beds.',
  },
  {
    question: 'What should a ward be equipped with?',
    answer:
      'Each bed space usually needs a bed and mattress, a bedside locker, a drip stand and, for patients who eat in bed, an overbed table. Each ward also needs an instrument or dressing trolley, a linen trolley, a patient trolley for transfers and a crash cart for emergencies. Our medical ward equipment list on the blog goes through it in detail.',
  },
  {
    question: 'How much does hospital furniture cost?',
    answer:
      'Each product shows its price in KSh. Prices can change with stock and the model supplied, so we confirm the price with your quotation. For a full ward or a new facility we quote the whole list together. Tap WhatsApp on any product or call +254 117 233 522.',
  },
  {
    question: 'Do you deliver across Kenya?',
    answer:
      'Yes. We deliver to hospitals, clinics, nursing homes and patients at home across Kenya. Delivery time depends on your location and the items ordered, and we confirm it with your quotation.',
  },
];

export default function HospitalFurniturePage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: 'Hospital furniture and beds', url: PATH },
  ]);

  const productListLd = getCatalogListSchema(
    {
      name: 'Hospital Beds and Furniture in Kenya',
      description: DESCRIPTION,
      pagePath: PATH,
    },
    FURNITURE_CATALOG.map((product) => ({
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
          { name: 'Hospital furniture and beds' },
        ]}
        title="Hospital beds and furniture in Kenya"
        intro="Manual and electric hospital beds, mattresses, trolleys and stretchers, ward furniture, examination couches and delivery beds, for hospitals, clinics and patients at home, with prices in KSh."
      />

      <section aria-label="Product catalogue" className="bg-white py-10 sm:py-14">
        <div className="container-site">
          <ProductsCatalogClient
            products={FURNITURE_CATALOG}
            categories={FURNITURE_CATEGORIES_CONFIG}
            labels={{
              all: 'All products',
              noun: 'products',
              count: 'products',
              search: 'Search beds, trolleys, couches...',
            }}
          />
        </div>
      </section>

      <section className="bg-[hsl(var(--muted))] py-16 sm:py-20">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">Common questions</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
              Choosing a hospital bed, mattresses and what a ward needs.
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
