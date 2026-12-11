import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import FaqList from '@/components/FaqList';
import ConsumablesCatalogClient from '@/components/ConsumablesCatalogClient';
import { SITE_CONFIG, getBreadcrumbSchema, getCatalogListSchema, getFaqSchema } from '@/lib/seo/schema';
import { CONSUMABLES_CATALOG } from '@/lib/consumables';

export const metadata: Metadata = {
  title: 'Laboratory Consumables & Rapid Diagnostic Kits Kenya',
  description:
    'Standardized clinical laboratory consumables in Kenya: vacuum blood collection tubes (EDTA, plain clot activator), rapid diagnostic test kits (Widal, Brucella, Malaria RDT, HBsAg, HCG), staining kits (Gram’s, Field’s, ZN), microscope slides, tips, and clinical PPE with prompt nationwide delivery.',
  keywords: [
    'laboratory consumables Kenya',
    'vacutainer blood tubes Kenya',
    'EDTA tubes price Kenya',
    'Widal test kit Kenya',
    'Brucella antigen kit Kenya',
    'microscope slides 7101 price Kenya',
    'cover slips price Kenya',
    'Grams staining kit Kenya',
    'malaria RDT test kits Kenya',
    'HBsAg rapid test kit Kenya',
    'yellow tips 200ul Kenya',
    'blue tips 1000ul Kenya',
    'urine specimen containers 100pcs Kenya',
    'blood collection needles Kenya',
    'medical consumables supplier Kisumu Nairobi',
    'hospital lab supplies wholesale Kenya',
  ],
  alternates: {
    canonical: '/products/consumables',
  },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: `${SITE_CONFIG.url}/products/consumables`,
    title: 'Laboratory Consumables & Rapid Diagnostic Kits Kenya | Medwise',
    description:
      'Standardized vacutainer tubes, staining kits, rapid diagnostic test cassettes, microscope slides, and laboratory PPE, delivered to facilities across Kenya.',
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        alt: 'Medwise Laboratory Consumables & Diagnostic Reagents Kenya',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Laboratory Consumables & Diagnostic Kits Kenya | Medwise',
    description:
      'Verified clinical lab consumables, vacutainer tubes, staining solutions, and rapid test kits for Kenyan healthcare facilities.',
    images: [SITE_CONFIG.ogImage],
  },
};

const consumablesFaqs = [
  {
    question: 'How do I order laboratory consumables in bulk for my clinic or hospital?',
    answer:
      'Use the WhatsApp button on any item, or send your supply list to our team on +254 117 233 522. We supply single boxes, hospital cartons and mixed clinic packages, and confirm the delivery time with your quotation.',
  },
  {
    question: 'Are your blood collection tubes and diagnostic test kits standardized to Kenya regulatory requirements?',
    answer:
      'Yes. All vacuum blood collection tubes comply with international ISO 6710 and CLSI standards. Rapid diagnostic test kits (including Malaria Pf RDTs, HBsAg, and Syphilis RPR) are CE-marked, WHO-prequalified, and compliant with Kenya Pharmacy and Poisons Board (PPB) guidelines.',
  },
  {
    question: 'What are the recommended storage temperatures for staining solutions and rapid kits?',
    answer:
      'Febrile agglutination antigens (Widal, Brucella), blood grouping antisera (Anti-A, B, D), and Coomb’s reagents must be stored refrigerated at 2°C to 8°C (do not freeze). Most lateral flow rapid test cassettes (Malaria RDT, HCG, HBsAg, H. Pylori) and staining kits are stabilized for tropical room temperature storage between 15°C and 30°C in their sealed desiccant pouches.',
  },
  {
    question: 'Do you offer scheduled recurring monthly lab restocking for healthcare facilities?',
    answer:
      'Yes. Medwise partners with hospitals, maternity clinics, and outpatient diagnostic centers for scheduled bi-weekly or monthly restocking of high-turnover consumables such as EDTA tubes, yellow tips, microscope slides, urine containers, and examination gloves, preventing unexpected stock-outs.',
  },
  {
    question: 'Do you deliver to facilities outside Nairobi and Kisumu?',
    answer:
      'Yes. We deliver from Kisumu and Nairobi to facilities across Kenya. Delivery time depends on your location and the items ordered, and we confirm it when we send your quotation.',
  },
];

export default function ConsumablesPage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: 'Laboratory Consumables & Diagnostic Kits', url: '/products/consumables' },
  ]);

  const faqLd = getFaqSchema(consumablesFaqs);

  // Consumables have no listed prices, so they are listed by name and URL only.
  const consumablesListLd = getCatalogListSchema(
    {
      name: 'Laboratory Consumables & Rapid Diagnostic Kits Kenya',
      description:
        'Blood collection tubes, rapid diagnostic kits, staining kits, slides, pipette tips and other laboratory consumables supplied in Kenya.',
      pagePath: '/products/consumables',
    },
    CONSUMABLES_CATALOG.map((item) => ({
      id: item.id,
      name: item.name,
      description: item.description,
      pagePath: '/products/consumables',
      image: item.image,
      category: item.subcategory,
    }))
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(consumablesListLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <PageHeader
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: 'Consumables and reagents' }]}
        title="Laboratory consumables and rapid diagnostic kits"
        intro="Blood collection tubes, staining solutions, rapid test cassettes, microscope slides, pipette tips and PPE for clinics, laboratories and hospitals across Kenya."
      >
        <p className="mt-5 text-[0.9375rem] text-[hsl(var(--muted-foreground))]">
          Looking for analyzers, centrifuges or microscopes?{' '}
          <Link href="/products" className="font-semibold text-[hsl(var(--primary))] underline underline-offset-4">
            See laboratory equipment
          </Link>
        </p>
      </PageHeader>

      <section aria-label="Consumables catalogue" className="bg-white py-10 sm:py-14">
        <div className="container-site">
          <ConsumablesCatalogClient />
        </div>
      </section>

      <section className="bg-[hsl(var(--muted))] py-16 sm:py-20">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">Consumables questions</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
              Ordering, storage and delivery of laboratory supplies.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={consumablesFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
