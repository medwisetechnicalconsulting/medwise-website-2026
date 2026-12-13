import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeader from './PageHeader';
import FinalCtaSection from './FinalCtaSection';
import { CATALOG_CATEGORIES, getCategory, type CatalogCategory } from '@/lib/categories';
import { SITE_CONFIG, getBreadcrumbSchema } from '@/lib/seo/schema';

export function getCategoryMetadata(slug: string): Metadata {
  const category = getCategory(slug);
  const path = `/products/${category.slug}`;
  return {
    title: category.title,
    description: category.description,
    alternates: { canonical: path },
    openGraph: {
      title: `${category.title} | ${SITE_CONFIG.name}`,
      description: category.description,
      url: `${SITE_CONFIG.url}${path}`,
      siteName: SITE_CONFIG.name,
      images: [{ url: SITE_CONFIG.ogImage }],
    },
  };
}

function whatsAppQuoteUrl(item: string, category: CatalogCategory) {
  const text = `Hello Medwise Technical Consulting, I would like a quotation for: ${item} (${category.name}). ${SITE_CONFIG.url}/products/${category.slug}`;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

const STEPS = [
  {
    title: 'Advice before you buy',
    text: 'We look at your space, workload, power and budget, and recommend the right model.',
    href: '/services/pre-purchase-consulting',
  },
  {
    title: 'Supply',
    text: 'We source the equipment, with price and delivery time confirmed in one quotation.',
    href: '/services/sourcing-medical-equipment',
  },
  {
    title: 'Installation and training',
    text: 'Our engineers inspect the site, install and commission the equipment and train your staff.',
    href: '/services/installation-user-training',
  },
  {
    title: 'Maintenance and repair',
    text: 'Preventive maintenance, calibration and repairs for the life of the equipment.',
    href: '/services/preventive-maintenance-service-contracts',
  },
];

/** Advice, supply, installation and maintenance: what sets us apart from a plain supplier. */
export function HowWeWork() {
  return (
    <section className="bg-[hsl(var(--muted))] py-14 sm:py-16">
      <div className="container-site">
        <h2 className="font-bold tracking-tight text-2xl sm:text-3xl">More than a supplier</h2>
        <p className="mt-3 max-w-2xl text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
          One team of biomedical engineers from the first question to years of servicing.
        </p>
        {/* Same ruled-step style as the homepage "How a project runs" section. */}
        <ol className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
          {STEPS.map((step, i) => (
            <li key={step.title} className="border-t-2 border-[hsl(var(--primary))] pt-5">
              <span className="block text-sm font-semibold text-[hsl(var(--primary))]">Step {i + 1}</span>
              <h3 className="mt-2 font-semibold text-lg leading-snug">
                <Link href={step.href} className="underline-offset-4 hover:text-[hsl(var(--primary))] hover:underline">
                  {step.title}
                </Link>
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** How we work, buying guides and related categories: shown on every category page. */
export function CategoryExtras({ category }: { category: CatalogCategory }) {
  const related = CATALOG_CATEGORIES.filter((c) => c.group === category.group && c.slug !== category.slug);

  return (
    <>
      <HowWeWork />

      <section className="bg-white py-14 sm:py-16">
        <div className="container-site grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {category.guides.length > 0 && (
            <div>
              <h2 className="font-bold tracking-tight text-2xl">Buying guides</h2>
              <ul className="mt-5 divide-y divide-[hsl(var(--border))] border-y border-[hsl(var(--border))]">
                {category.guides.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/blog/${g.slug}`}
                      className="flex items-center justify-between gap-4 py-3.5 font-medium hover:text-[hsl(var(--primary))]"
                    >
                      {g.label}
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h2 className="font-bold tracking-tight text-2xl">Related categories</h2>
            <ul className="mt-5 divide-y divide-[hsl(var(--border))] border-y border-[hsl(var(--border))]">
              {related.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products/${c.slug}`}
                    className="flex items-center justify-between gap-4 py-3.5 font-medium hover:text-[hsl(var(--primary))]"
                  >
                    {c.name}
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="flex items-center justify-between gap-4 py-3.5 font-semibold text-[hsl(var(--primary))]"
                >
                  All product categories
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export function categoryBreadcrumbLd(category: CatalogCategory) {
  return getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: category.name, url: `/products/${category.slug}` },
  ]);
}

/** Category page while it has no product listings: what we supply, with a quote button for each item. */
export default function CategoryShowcase({ slug }: { slug: string }) {
  const category = getCategory(slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryBreadcrumbLd(category)) }} />

      <PageHeader
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: category.name }]}
        title={category.title}
        intro={category.intro}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-pill-primary">
            Request a quote
          </Link>
          <a
            href={whatsAppQuoteUrl(category.name.toLowerCase(), category)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-secondary"
          >
            Ask on WhatsApp
          </a>
        </div>
      </PageHeader>

      <section aria-labelledby="supply-heading" className="bg-white py-12 sm:py-16">
        <div className="container-site">
          <h2 id="supply-heading" className="font-bold tracking-tight text-2xl sm:text-3xl">
            What we supply
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[hsl(var(--muted-foreground))]">
            Prices depend on brand, model and configuration. Ask about any item and we will send options with prices.
          </p>
          {/* A price-list style table of rows; each whole row opens a WhatsApp quote request. */}
          <ul className="mt-8 grid grid-cols-1 lg:grid-cols-2 lg:gap-x-12 border-t border-[hsl(var(--border))]">
            {category.items.map((item) => (
              <li key={item} className="border-b border-[hsl(var(--border))]">
                <a
                  href={whatsAppQuoteUrl(item, category)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[3.5rem] items-center justify-between gap-4 py-3.5"
                >
                  <span className="font-medium leading-snug group-hover:text-[hsl(var(--primary))]">{item}</span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[hsl(var(--primary))]">
                    <span className="hidden sm:inline">Ask for a price</span>
                    <span className="sm:hidden">Price</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CategoryExtras category={category} />
      <FinalCtaSection />
    </>
  );
}
