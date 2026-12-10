import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, MessageSquare, Phone, ShieldCheck, Truck } from 'lucide-react';
import {
  PRODUCTS_CATALOG,
  CATEGORIES_CONFIG,
  getProductById,
  getProductPath,
  getProductWhatsAppUrl,
} from '@/lib/products';
import { SITE_CONFIG, getBreadcrumbSchema } from '@/lib/seo/schema';

interface PageProps {
  params: Promise<{ id: string }>;
}

// Only the products in the catalog get pages; any other /products/<id> is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS_CATALOG.map((product) => ({ id: product.id }));
}

function metaDescription(description: string): string {
  if (description.length <= 155) return description;
  return `${description.slice(0, 152).replace(/\s+\S*$/, '')}...`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: 'Product Not Found' };

  const title = product.price
    ? `${product.name} Price in Kenya`
    : `${product.name} in Kenya`;
  const description = metaDescription(product.description);
  const path = getProductPath(product.id);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      url: `${SITE_CONFIG.url}${path}`,
      siteName: SITE_CONFIG.name,
      locale: 'en_KE',
      type: 'website',
      images: [{ url: product.image ?? SITE_CONFIG.ogImage, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const path = getProductPath(product.id);
  const url = `${SITE_CONFIG.url}${path}`;
  const categoryName =
    CATEGORIES_CONFIG.find((category) => category.id === product.category)?.name ?? product.subcategory;
  const related = PRODUCTS_CATALOG.filter(
    (other) => other.category === product.category && other.id !== product.id
  ).slice(0, 3);
  const whatsAppUrl = getProductWhatsAppUrl(product);

  // Product markup only carries an Offer when there is a real price.
  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': url,
    url,
    name: product.name,
    description: product.description,
    ...(product.image && { image: `${SITE_CONFIG.url}${product.image}` }),
    brand: { '@type': 'Brand', name: product.brand },
    model: product.model,
    category: product.subcategory,
    ...(product.price && {
      offers: {
        '@type': 'Offer',
        url,
        price: product.price,
        priceCurrency: 'KES',
        seller: { '@id': `${SITE_CONFIG.url}/#organization` },
      },
    }),
    additionalProperty: product.specs.map((spec) => ({
      '@type': 'PropertyValue',
      name: spec.label,
      value: spec.value,
    })),
  };

  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: product.name, url: path },
  ]);

  return (
    <div className="bg-white min-h-screen pt-28 pb-20">
      {/* Product markup is only valid with an offer, so priced-on-request items get breadcrumbs only. */}
      {product.price && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <div className="max-w-[1100px] mx-auto px-4 sm:px-8 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[hsl(var(--muted-foreground))]">
          <Link href="/products" className="inline-flex items-center gap-1.5 font-semibold text-[hsl(var(--primary))] hover:underline">
            <ArrowLeft className="w-4 h-4" />
            <span>All Products</span>
          </Link>
          <span>/</span>
          <span>{categoryName}</span>
        </nav>

        {/* Main: image + summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="relative flex items-center justify-center rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-6 aspect-square">
            {product.image ? (
              <div className="relative h-full w-full">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 520px"
                  className="object-contain"
                />
              </div>
            ) : (
              <span className="text-sm font-bold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                {product.model}
              </span>
            )}
            {product.badge && <div className="absolute top-3 left-3 chip-label shadow-xs">{product.badge}</div>}
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-[hsl(var(--muted))] border border-[hsl(var(--border))] px-3 py-1">
                {product.subcategory}
              </span>
              <span className="rounded-full border border-[hsl(var(--border))] px-3 py-1">{product.brand}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[hsl(var(--foreground))] leading-tight">
              {product.name}
            </h1>
            <p className="text-base text-[hsl(var(--muted-foreground))] leading-relaxed">{product.tagline}</p>

            <div className="rounded-xl border border-[hsl(var(--border))] bg-slate-50 px-5 py-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
                Price in Kenya
              </div>
              <div className="mt-1 text-2xl font-extrabold text-[hsl(var(--foreground))]">{product.priceFormatted}</div>
              <div className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">Model: {product.model}</div>
            </div>

            {(product.warranty || product.delivery) && (
              <ul className="space-y-2 text-sm text-[hsl(var(--foreground))]">
                {product.warranty && (
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0 text-[hsl(var(--primary))]" />
                    <span>{product.warranty}</span>
                  </li>
                )}
                {product.delivery && (
                  <li className="flex items-start gap-2.5">
                    <Truck className="w-4 h-4 mt-0.5 shrink-0 text-[hsl(var(--primary))]" />
                    <span>{product.delivery}</span>
                  </li>
                )}
              </ul>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-primary flex-1 py-3 text-sm font-semibold bg-emerald-600 hover:bg-emerald-700"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Ask for a quote on WhatsApp</span>
              </a>
              <a href={`tel:${SITE_CONFIG.telephone}`} className="btn-pill-secondary flex-1 py-3 text-sm font-semibold">
                <Phone className="w-4 h-4" />
                <span>Call {SITE_CONFIG.telephone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Description + highlights */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 border-t border-[hsl(var(--border))] pt-10">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[hsl(var(--foreground))]">About the {product.model}</h2>
            <p className="text-sm sm:text-base text-[hsl(var(--muted-foreground))] leading-relaxed">{product.description}</p>
          </div>
          {product.highlights.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-[hsl(var(--foreground))]">Key features</h2>
              <ul className="space-y-2.5">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-[hsl(var(--foreground))]">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[hsl(var(--primary))]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Specifications */}
        {product.specs.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[hsl(var(--foreground))]">
              {product.model} specifications
            </h2>
            <div className="overflow-hidden rounded-xl border border-[hsl(var(--border))]">
              <table className="w-full text-left text-sm">
                <tbody>
                  {product.specs.map((spec) => (
                    <tr key={spec.label} className="border-b border-[hsl(var(--border))] last:border-0">
                      <th scope="row" className="w-2/5 bg-slate-50 px-4 py-3 font-semibold text-[hsl(var(--foreground))]">
                        {spec.label}
                      </th>
                      <td className="px-4 py-3 text-[hsl(var(--muted-foreground))]">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Related products */}
        {related.length > 0 && (
          <section className="space-y-4 border-t border-[hsl(var(--border))] pt-10">
            <h2 className="text-xl sm:text-2xl font-bold text-[hsl(var(--foreground))]">Other {categoryName.toLowerCase()}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((other) => (
                <Link
                  key={other.id}
                  href={getProductPath(other.id)}
                  className="group rounded-xl border border-[hsl(var(--border))] p-4 hover:shadow-md transition-shadow"
                >
                  <div className="text-xs font-semibold text-[hsl(var(--muted-foreground))]">{other.brand}</div>
                  <div className="mt-1 font-bold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] leading-snug">
                    {other.name}
                  </div>
                  <div className="mt-2 text-sm font-semibold text-[hsl(var(--foreground))]">{other.priceFormatted}</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
