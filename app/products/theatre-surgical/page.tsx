import type { Metadata } from 'next';
import FaqList from '@/components/FaqList';
import PageHeader from '@/components/PageHeader';
import FinalCtaSection from '@/components/FinalCtaSection';
import ProductsCatalogClient from '@/components/ProductsCatalogClient';
import { SITE_CONFIG, getBreadcrumbSchema, getCatalogListSchema, getFaqSchema } from '@/lib/seo/schema';
import { getProductPath } from '@/lib/products';
import { THEATRE_CATALOG, THEATRE_CATEGORIES_CONFIG } from '@/lib/theatre';

const PATH = '/products/theatre-surgical';
const TITLE = 'Operating Theatre Equipment Prices in Kenya';
const DESCRIPTION =
  'Operating tables, theatre lights, anaesthesia machines, diathermy, patient monitors, autoclaves and surgical instrument sets in Kenya, priced in KSh.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'theatre equipment Kenya',
    'operating table price in Kenya',
    'theatre light price in Kenya',
    'anaesthesia machine price in Kenya',
    'diathermy machine price Kenya',
    'patient monitor price in Kenya',
    'defibrillator price in Kenya',
    'autoclave price in Kenya',
    'surgical instrument sets Kenya',
    'caesarean section set price Kenya',
    'laparotomy set Kenya',
    'orthopaedic set Kenya',
    'laryngoscope price Kenya',
    'oxygen concentrator price in Kenya',
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: `${SITE_CONFIG.url}${PATH}`,
    title: `${TITLE} | Medwise`,
    description: DESCRIPTION,
    siteName: SITE_CONFIG.name,
    images: [{ url: SITE_CONFIG.ogImage, alt: 'Operating theatre and surgical equipment in Kenya' }],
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
    question: 'What equipment does an operating theatre need?',
    answer:
      'Start with an operating table, a theatre light, an anaesthesia machine, a patient monitor, diathermy, suction and an autoclave. Add oxygen, a defibrillator, laryngoscopes, Ambu bags, trolleys and the instrument sets for the operations you do. A theatre that handles caesareans also needs a baby warmer. Our theatre equipment list on the blog covers the room requirements too.',
  },
  {
    question: 'Electric or hydraulic operating table?',
    answer:
      'An electric table is positioned with a remote control, which helps in long or orthopaedic operations. A hydraulic table is adjusted by hand, costs less and works during a power cut. For a theatre that mainly does caesareans and general surgery, a hydraulic table is often enough.',
  },
  {
    question: 'LED or halogen theatre light?',
    answer:
      'LED lights run cooler and the lamps last longer, so they suit a main theatre. A halogen light costs less to buy and is suitable for minor procedures. For major surgery, a double-arm LED light gives the fewest shadows.',
  },
  {
    question: 'What size of autoclave do I need?',
    answer:
      'A 50-litre autoclave suits a clinic or minor theatre, 70 litres suits a hospital with one theatre, and 100 litres suits a busier theatre that also sterilises linen. Tell us how many operations you do on your busiest day and we will help you choose.',
  },
  {
    question: 'Which instruments are in each surgical set?',
    answer:
      'The product pages show the typical contents. Sets differ between manufacturers, so we list every piece on your quotation. Ask your surgeon to check the list before you order, and tell us if you want pieces added or changed.',
  },
  {
    question: 'Do you install theatre equipment?',
    answer:
      'Yes. We check the room, ceiling, power and gas supply first. Our engineers then install and test the equipment and train your team to use it. We also service it afterwards. Prices are confirmed with your quotation; tap WhatsApp on any product or call +254 117 233 522.',
  },
];

export default function TheatreSurgicalPage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: 'Theatre and surgical', url: PATH },
  ]);

  const productListLd = getCatalogListSchema(
    {
      name: 'Operating Theatre and Surgical Equipment in Kenya',
      description: DESCRIPTION,
      pagePath: PATH,
    },
    THEATRE_CATALOG.map((product) => ({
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
          { name: 'Theatre and surgical' },
        ]}
        title="Operating theatre and surgical equipment in Kenya"
        intro="Operating tables, theatre lights, anaesthesia, diathermy, monitors, autoclaves and surgical instrument sets for hospitals and clinics, with prices in KSh. Our engineers install the equipment and train your theatre team."
      />

      <section aria-label="Product catalogue" className="bg-white py-10 sm:py-14">
        <div className="container-site">
          <ProductsCatalogClient
            products={THEATRE_CATALOG}
            categories={THEATRE_CATEGORIES_CONFIG}
            labels={{
              all: 'All products',
              noun: 'products',
              count: 'products',
              search: 'Search operating tables, CS sets, autoclaves...',
            }}
          />
        </div>
      </section>

      <section className="bg-[hsl(var(--muted))] py-16 sm:py-20">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">Common questions</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
              Equipping an operating theatre.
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
