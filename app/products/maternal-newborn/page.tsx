import type { Metadata } from 'next';
import FaqList from '@/components/FaqList';
import PageHeader from '@/components/PageHeader';
import FinalCtaSection from '@/components/FinalCtaSection';
import ProductsCatalogClient from '@/components/ProductsCatalogClient';
import { SITE_CONFIG, getBreadcrumbSchema, getCatalogListSchema, getFaqSchema } from '@/lib/seo/schema';
import { getProductPath } from '@/lib/products';
import { MATERNITY_CATALOG, MATERNITY_CATEGORIES_CONFIG } from '@/lib/maternity';

const PATH = '/products/maternal-newborn';
const TITLE = 'Maternity & Newborn Equipment Prices in Kenya';
const DESCRIPTION =
  'Delivery beds and sets, fetal dopplers, incubators, radiant warmers, resuscitaires, bubble CPAP, phototherapy and suction machines in Kenya, priced in KSh.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'maternity equipment Kenya',
    'delivery bed price in Kenya',
    'delivery set price Kenya',
    'fetal doppler price in Kenya',
    'infant incubator price in Kenya',
    'baby incubator Kenya',
    'infant radiant warmer Kenya',
    'resuscitaire Kenya',
    'Pumani bubble CPAP Kenya',
    'phototherapy machine price Kenya',
    'bilirubinometer Kenya',
    'vacuum extractor Kenya',
    'MVA kit price Kenya',
    'suction machine price in Kenya',
    'newborn unit equipment Kenya',
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: `${SITE_CONFIG.url}${PATH}`,
    title: `${TITLE} | Medwise`,
    description: DESCRIPTION,
    siteName: SITE_CONFIG.name,
    images: [{ url: SITE_CONFIG.ogImage, alt: 'Maternity and newborn equipment in Kenya' }],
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
    question: 'What equipment does a delivery room need?',
    answer:
      'At each delivery bed: the bed itself, delivery sets (enough for one to be sterile while others are cleaned), a fetal doppler, an examination light, suction, a radiant warmer or resuscitaire for the baby, a baby scale and colour-coded waste bins. Add a vacuum extractor for assisted deliveries and an MVA kit for incomplete miscarriages. Our delivery room equipment list on the blog goes through it in detail.',
  },
  {
    question: 'Incubator, radiant warmer or resuscitaire: which do I need?',
    answer:
      'A radiant warmer keeps a baby warm on an open bed, which suits the first minutes after birth and babies who need procedures. An incubator is a closed, temperature-controlled space for premature and small babies who need warmth for days or weeks. A resuscitaire is a radiant warmer with suction, oxygen and gauges built in, for resuscitating newborns in the delivery room or theatre.',
  },
  {
    question: 'Phototherapy light with or without a light meter?',
    answer:
      'Both treat newborn jaundice. The light gets weaker as lamps age, and you cannot see this by eye. The model with a light meter lets your nurses check the intensity reaching the baby, so you know when the lamps need replacing. If you already have a separate light meter, the model without one is enough.',
  },
  {
    question: 'Do you install the newborn unit equipment?',
    answer:
      'Yes. For incubators, warmers, resuscitaires and CPAP, we check the power and oxygen supply first. Our engineers then install and test the equipment and train your nurses to use and clean it. We also service it afterwards.',
  },
  {
    question: 'How much does it cost to equip a maternity unit?',
    answer:
      'Each product shows its price in KSh. Prices can change with stock and the model supplied, so we confirm the price with your quotation. For a full delivery room or newborn unit we quote the whole list together. Tap WhatsApp on any product or call +254 117 233 522.',
  },
];

export default function MaternalNewbornPage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: 'Maternal and newborn', url: PATH },
  ]);

  const productListLd = getCatalogListSchema(
    {
      name: 'Maternity and Newborn Equipment in Kenya',
      description: DESCRIPTION,
      pagePath: PATH,
    },
    MATERNITY_CATALOG.map((product) => ({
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
          { name: 'Maternal and newborn' },
        ]}
        title="Maternity and newborn equipment in Kenya"
        intro="Delivery beds and instrument sets, fetal dopplers, incubators, radiant warmers, resuscitaires, bubble CPAP, phototherapy and suction for labour wards and newborn units, with prices in KSh. Our engineers install the newborn unit equipment and train your nurses."
      />

      <section aria-label="Product catalogue" className="bg-white py-10 sm:py-14">
        <div className="container-site">
          <ProductsCatalogClient
            products={MATERNITY_CATALOG}
            categories={MATERNITY_CATEGORIES_CONFIG}
            labels={{
              all: 'All products',
              noun: 'products',
              count: 'products',
              search: 'Search incubators, delivery sets, suction...',
            }}
          />
        </div>
      </section>

      <section className="bg-[hsl(var(--muted))] py-16 sm:py-20">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">Common questions</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
              Equipping a delivery room and a newborn unit.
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
