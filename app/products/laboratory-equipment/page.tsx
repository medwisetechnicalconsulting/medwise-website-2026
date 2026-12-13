import type { Metadata } from 'next';
import Link from 'next/link';
import FaqList from '@/components/FaqList';
import PageHeader from '@/components/PageHeader';
import FinalCtaSection from '@/components/FinalCtaSection';
import ProductsCatalogClient from '@/components/ProductsCatalogClient';
import { SITE_CONFIG, getBreadcrumbSchema, getCatalogListSchema, getFaqSchema } from '@/lib/seo/schema';
import { PRODUCTS_CATALOG, CATEGORIES_CONFIG, getProductPath } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Medical & Lab Equipment Prices in Kenya (KSh)',
  description:
    'Explore brand-neutral medical equipment and clinical laboratory machines in Kenya. Compare prices in KSh for 3-part & 5-part hematology (Mindray BC 10, Zybio Z3, BC 5000), automated biochemistry, POCT immunoassay, microscopes, and consumables with WhatsApp ordering, installation and calibration.',
  keywords: [
    'Mindray BC 10 price in Kenya',
    'Zybio Z3 price Kenya',
    'Mindray BC 5000 price Kenya',
    'Dymind DH36 hematology analyzer Kenya',
    'Dymind DF 55 5 part analyzer Kenya',
    'Bioelab EC 30 CBC machine Kenya',
    'Icubio ichem 535 Kenya',
    'Seamaty SD1 dry chemistry analyzer price Kenya',
    'Zybio EXC 200 automated biochemistry Kenya',
    'Bioelab as 160 analyzer price Kenya',
    'Mindray BS 240 clinical chemistry price Kenya',
    'Olympus CX23 microscope price Kenya',
    'Olympus CX21 Kenya',
    'Finecare FS 113 immunoassay price Kenya',
    'medical equipment for sale Kenya',
    'hematology analyzer for sale Kenya',
    'laboratory machines Kenya prices in KSh',
    'buy medical equipment via WhatsApp Kenya',
    'medical equipment supplier Kisumu Nairobi',
  ],
  alternates: {
    canonical: '/products/laboratory-equipment',
  },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: `${SITE_CONFIG.url}/products/laboratory-equipment`,
    title: 'Medical & Laboratory Equipment for Sale in Kenya: Prices in KSh | Medwise',
    description:
      'Verified hematology analyzers, biochemistry platforms, immunoassay POCT, Olympus microscopes, and consumables with full specs, KSh pricing, installation and WhatsApp buying guidance.',
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        alt: 'Medwise Medical Equipment Catalog Kenya',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medical & Laboratory Equipment for Sale in Kenya | Prices in KSh',
    description:
      'Verified hematology, biochemistry, microscopes, and lab equipment with transparent KSh pricing and WhatsApp ordering.',
    images: [SITE_CONFIG.ogImage],
  },
};

const productsFaqs = [
  {
    question: 'How much does a 3-part hematology analyzer cost in Kenya?',
    answer:
      'In Kenya, automated 3-part differential hematology analyzers typically range between KSh 380,000 and KSh 500,000 depending on the model and speed. For example, the Bioelab EC 30 is priced at KSh 380,000, the Zybio Z3 and Dymind DH36 are KSh 450,000, and the Mindray BC 10 is KSh 500,000. Every delivery includes site inspection, commissioning and training by our engineers.',
  },
  {
    question: 'What is the price of a 5-part hematology analyzer in Kenya?',
    answer:
      '5-part differential hematology analyzers in Kenya range between KSh 900,000 and KSh 1,000,000+. Popular models include the Zybio Z50 (KSh 900,000), Dymind DF 55 (KSh 900,000), and Mindray BC 5000 (KSh 1,000,000). These machines utilize laser flow cytometry for comprehensive white blood cell subpopulation counting.',
  },
  {
    question: 'What is the cost of clinical biochemistry analyzers in Kenya?',
    answer:
      'Semi-automated biochemistry photometers such as the Icubio iChem-535 and Dymind DP-C16 start at KSh 170,000. Microfluidic dry chemistry analyzers like the Seamaty SD 1 cost KSh 450,000 with zero liquid reagent waste. Fully automated clinical chemistry platforms range from KSh 1,000,000 (Bioelab AS-160) to KSh 1,200,000 (Zybio EXC 200 and Mindray BS 240).',
  },
  {
    question: 'How do I order through WhatsApp?',
    answer:
      'Every product has a WhatsApp button. It opens a chat with Medwise Technical Consulting (+254 117 233 522) with the model and product link already filled in, so our biomedical team can quote the price, payment terms and delivery to your county.',
  },
  {
    question: 'Do you provide delivery, installation, and calibration across Kenya?',
    answer:
      'Yes. Medwise operates from Kisumu (Kisumu-Kakamega Road HQ) and our Nairobi Field Hub, serving all 47 counties across Kenya including Mombasa, Eldoret, Nakuru, Machakos, and Western Kenya. Every machine includes professional biomedical engineer installation, operator training, and calibration certificates.',
  },
  {
    question: 'Should my facility choose a 3-part or 5-part hematology analyzer?',
    answer:
      'For primary healthcare clinics, maternity centers, and outpatient dispensaries handling under 30–40 CBC tests per day, an automated 3-part analyzer (e.g., Mindray BC 10 or Zybio Z3) is the most cost-effective solution. For Level 4 and Level 5 hospitals, specialized oncology/pediatric centers, or referral labs handling complex cases, a 5-part differential analyzer (e.g., Mindray BC 5000 or Zybio Z50) is recommended for precise eosinophil, basophil, and neutrophil counts.',
  },
];

export default function LaboratoryEquipmentPage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: 'Laboratory equipment', url: '/products/laboratory-equipment' },
  ]);

  const productListLd = getCatalogListSchema(
    {
      name: 'Medical & Laboratory Equipment Catalog Kenya',
      description:
        'Hematology, biochemistry and immunoassay analyzers, microscopes and other laboratory equipment with KSh prices in Kenya.',
      pagePath: '/products/laboratory-equipment',
    },
    PRODUCTS_CATALOG.map((product) => ({
      id: product.id,
      name: product.name,
      description: product.description,
      pagePath: '/products/laboratory-equipment',
      itemPath: getProductPath(product.id),
      image: product.image,
      brand: product.brand,
      model: product.model,
      category: product.subcategory,
      price: product.price,
      specs: product.specs,
    }))
  );
  const faqLd = getFaqSchema(productsFaqs);

  return (
    <>
      {/* Structured SEO Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productListLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <PageHeader
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: 'Laboratory equipment' }]}
        title="Medical and laboratory equipment prices in Kenya"
        intro="Hematology, biochemistry and immunoassay analyzers, microscopes and other laboratory equipment, with prices in KSh. Every delivery includes site inspection, commissioning and training by our engineers."
      >
        <p className="mt-5 text-[0.9375rem] text-[hsl(var(--muted-foreground))]">
          Need reagents, tubes or test kits?{' '}
          <Link href="/products/lab-consumables" className="font-semibold text-[hsl(var(--primary))] underline underline-offset-4">
            See consumables and reagents
          </Link>
        </p>
      </PageHeader>

      <section aria-label="Equipment catalogue" className="bg-white py-10 sm:py-14">
        <div className="container-site">
          <ProductsCatalogClient products={PRODUCTS_CATALOG} categories={CATEGORIES_CONFIG} />
        </div>
      </section>

      <section className="bg-[hsl(var(--muted))] py-16 sm:py-20">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">Equipment questions</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
              Prices in KSh, analyzer types, warranties and delivery across Kenya.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={productsFaqs} />
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
