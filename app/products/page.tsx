import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import FinalCtaSection from '@/components/FinalCtaSection';
import { HowWeWork } from '@/components/CategoryShowcase';
import { SITE_CONFIG, getBreadcrumbSchema } from '@/lib/seo/schema';
import { PRODUCT_EXTRA_LINKS, getCategoryGroups } from '@/lib/categories';

const description =
  'Medical and laboratory equipment in Kenya by category, with prices in KSh. Supplied, installed and serviced by our biomedical engineers, who work across Kenya.';

export const metadata: Metadata = {
  title: 'Medical Equipment & Supplies in Kenya by Category',
  description,
  alternates: { canonical: '/products' },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: `${SITE_CONFIG.url}/products`,
    title: 'Medical Equipment & Supplies in Kenya by Category | Medwise',
    description,
    siteName: SITE_CONFIG.name,
    images: [{ url: SITE_CONFIG.ogImage, alt: 'Medwise medical equipment catalogue, Kenya' }],
  },
};

function CategoryCard({ href, name, note, cta }: { href: string; name: string; note: string; cta: string }) {
  return (
    <Link
      href={href}
      className="service-card group flex flex-col rounded-lg border border-[hsl(var(--border))] bg-white p-5 sm:p-6"
    >
      <h3 className="font-semibold text-lg leading-snug group-hover:text-[hsl(var(--primary))]">{name}</h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">{note}</p>
      <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[hsl(var(--primary))]">
        {cta}
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </span>
    </Link>
  );
}

export default function ProductsHubPage() {
  const groups = getCategoryGroups();
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <PageHeader
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products' }]}
        title="Medical equipment and supplies in Kenya"
        intro="Equipment and supplies for clinics, laboratories and hospitals, with advice before you buy and engineers who install, train and maintain. Every delivery includes site inspection, commissioning and training."
      />

      <section aria-label="Product categories" className="bg-white py-12 sm:py-16">
        <div className="container-site space-y-12 sm:space-y-14">
          {groups.map((group) => (
            <div key={group.id}>
              <h2 className="font-bold tracking-tight text-2xl sm:text-3xl">{group.name}</h2>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {group.categories.map((c) => (
                  <CategoryCard
                    key={c.href}
                    href={c.href}
                    name={c.name}
                    note={c.note}
                    cta={c.productCount ? `View ${c.productCount} products` : 'See what we supply'}
                  />
                ))}
              </div>
            </div>
          ))}

          <div>
            <h2 className="font-bold tracking-tight text-2xl sm:text-3xl">Setups and parts</h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {PRODUCT_EXTRA_LINKS.map((l) => (
                <CategoryCard key={l.href} href={l.href} name={l.name} note={l.note} cta="View" />
              ))}
            </div>
          </div>

          <p className="max-w-3xl text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
            Looking for equipment that is not listed here?{' '}
            <Link href="/contact" className="font-semibold text-[hsl(var(--primary))] underline underline-offset-4">
              Ask us for a quote
            </Link>{' '}
            and we will tell you what we can supply.
          </p>
        </div>
      </section>

      <HowWeWork />
      <FinalCtaSection />
    </>
  );
}
