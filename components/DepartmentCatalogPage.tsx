import type { Metadata } from 'next';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import PageHeader from './PageHeader';
import { getDepartment, getDepartmentHref } from '@/lib/departments';
import { SITE_CONFIG, getBreadcrumbSchema, getCatalogListSchema } from '@/lib/seo/schema';

export function getDepartmentMetadata(slug: string): Metadata {
  const department = getDepartment(slug);
  const path = `/products/${department.slug}`;
  return {
    title: department.title,
    description: department.description,
    alternates: { canonical: path },
    openGraph: {
      title: `${department.title} | ${SITE_CONFIG.name}`,
      description: department.description,
      url: `${SITE_CONFIG.url}${path}`,
      siteName: SITE_CONFIG.name,
      images: [{ url: SITE_CONFIG.ogImage }],
    },
  };
}

export default function DepartmentCatalogPage({ slug }: { slug: string }) {
  const department = getDepartment(slug);

  // No products yet: send visitors to the Others page instead of showing an empty page.
  // redirect() is temporary (307), so search engines will pick the page up once it has products.
  if (department.products.length === 0) redirect(getDepartmentHref(slug));

  const path = `/products/${department.slug}`;
  const listLd = getCatalogListSchema(
    { name: department.title, description: department.description, pagePath: path },
    department.products.map((product) => ({
      id: product.id,
      name: product.name,
      description: product.description,
      pagePath: path,
      image: product.image,
      category: department.name,
      price: product.price,
      specs: product.keySpecs,
    }))
  );
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: department.name, url: path },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <PageHeader
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: department.name }]}
        title={department.title}
        intro={department.intro}
      />

      <section className="bg-white py-10 sm:py-14">
        <div className="container-site grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {department.products.map((product) => (
            <article
              key={product.id}
              id={product.id}
              className="flex flex-col rounded-lg border border-[hsl(var(--border))] bg-white scroll-mt-28"
            >
              <div className="relative aspect-[4/3] border-b border-[hsl(var(--border))]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
                  className="object-contain p-6"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-semibold text-lg leading-snug">{product.name}</h2>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">{product.tagline}</p>
                <p className="mt-4 text-xl font-bold tracking-tight">{product.priceFormatted}</p>
                <ul className="mt-4 space-y-1.5 border-t border-[hsl(var(--border))] pt-4 text-sm">
                  {product.highlights.slice(0, 4).map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--primary))]" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                {product.keySpecs.length > 0 && (
                  <dl className="mt-4 divide-y divide-[hsl(var(--border))] border-t border-[hsl(var(--border))] text-sm">
                    {product.keySpecs.map((spec) => (
                      <div key={spec.label} className="grid grid-cols-2 gap-3 py-2">
                        <dt className="font-semibold">{spec.label}</dt>
                        <dd className="text-[hsl(var(--muted-foreground))]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <p className="mt-3 text-sm text-[hsl(var(--muted-foreground))]">
                  Installation and training by our engineers · {product.deliveryTime}
                </p>
                <div className="mt-auto pt-5">
                  <a
                    href={department.whatsAppUrl(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full"
                  >
                    Ask for a quote on WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
