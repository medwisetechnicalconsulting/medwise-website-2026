import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, CheckCircle2, MessageSquare } from 'lucide-react';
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
    <div className="bg-white min-h-screen pt-28 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-10">
        <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--primary))] hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>All Products</span>
        </Link>

        <header className="space-y-3 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[hsl(var(--foreground))]">
            {department.title}
          </h1>
          <p className="text-base text-[hsl(var(--muted-foreground))] leading-relaxed">{department.intro}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {department.products.map((product) => (
            <article
              key={product.id}
              id={product.id}
              className="flex flex-col justify-between rounded-2xl border border-[hsl(var(--border))] bg-white p-5 shadow-2xs scroll-mt-28"
            >
              <div className="space-y-3">
                <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-4">
                  <div className="relative h-full w-full">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 360px"
                      className="object-contain"
                    />
                  </div>
                  {product.badge && <div className="absolute top-2.5 left-2.5 chip-label shadow-xs">{product.badge}</div>}
                </div>
                <h2 className="text-base font-bold leading-snug text-[hsl(var(--foreground))]">{product.name}</h2>
                <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">{product.tagline}</p>
                <div className="text-lg font-extrabold text-[hsl(var(--foreground))]">{product.priceFormatted}</div>
                <ul className="space-y-1.5 border-t border-[hsl(var(--border))] pt-3">
                  {product.highlights.slice(0, 4).map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-xs text-[hsl(var(--foreground))]">
                      <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[hsl(var(--primary))]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                {product.keySpecs.length > 0 && (
                  <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                    {product.keySpecs.map((spec) => (
                      <div key={spec.label} className="contents">
                        <dt className="font-semibold text-[hsl(var(--foreground))]">{spec.label}</dt>
                        <dd className="text-[hsl(var(--muted-foreground))]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <p className="text-xs text-[hsl(var(--muted-foreground))]">
                  {product.warranty} · {product.deliveryTime}
                </p>
              </div>
              <a
                href={department.whatsAppUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-primary mt-4 w-full py-2.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-white" />
                <span>Ask for a quote on WhatsApp</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
