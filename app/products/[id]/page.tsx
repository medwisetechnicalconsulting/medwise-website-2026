import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { getProductPath, getProductWhatsAppUrl } from '@/lib/products';
import { ALL_PRODUCTS, catalogPath, findProduct } from '@/lib/catalogs';
import { SITE_CONFIG, getBreadcrumbSchema } from '@/lib/seo/schema';

interface PageProps {
  params: Promise<{ id: string }>;
}

// Lowercase the first word for use mid-sentence, but keep acronyms (ICU, TENS) and proper names (Mayo) as written.
function lowerFirst(text: string): string {
  const [first, ...rest] = text.split(' ');
  if (/^[A-Z0-9]{2,}$/.test(first) || first === 'Mayo') return text;
  return [first.toLowerCase(), ...rest].join(' ');
}

// Only the products in the catalog get pages; any other /products/<id> is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_PRODUCTS.map((product) => ({ id: product.id }));
}

function metaDescription(description: string): string {
  if (description.length <= 155) return description;
  return `${description.slice(0, 152).replace(/\s+\S*$/, '')}...`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = findProduct(id)?.product;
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
  const found = findProduct(id);
  if (!found) notFound();
  const { product, catalog } = found;

  const path = getProductPath(product.id);
  const url = `${SITE_CONFIG.url}${path}`;
  const listPath = catalogPath(catalog);
  const categoryName =
    catalog.categories.find((category) => category.id === product.category)?.name ?? product.subcategory;
  // Branded models are named by model ("About the BC-10"); generic items are not.
  const branded = Boolean(product.brand);
  const related = catalog.products.filter(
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
    ...(product.brand && { brand: { '@type': 'Brand', name: product.brand } }),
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
    { name: catalog.label, url: listPath },
    { name: product.name, url: path },
  ]);

  return (
    <>
      {/* Product markup is only valid with an offer, so priced-on-request items get breadcrumbs only. */}
      {product.price && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <div className="bg-white pt-6 sm:pt-8 pb-16 sm:pb-20">
        <div className="container-site">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[hsl(var(--muted-foreground))]">
              <li><Link href="/" className="hover:text-[hsl(var(--primary))] hover:underline underline-offset-4">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`${listPath}?category=${product.category}`} className="hover:text-[hsl(var(--primary))] hover:underline underline-offset-4">
                  {categoryName}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[hsl(var(--foreground))]">{product.model}</li>
            </ol>
          </nav>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-start">
            <div>
            <div
              className={`relative flex aspect-square items-center justify-center rounded-lg border border-[hsl(var(--border))] p-8 ${
                product.image ? 'bg-white' : 'bg-[hsl(var(--muted))]'
              }`}
            >
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 560px"
                  className="object-contain p-8"
                />
              ) : (
                <span className="text-center">
                  <span className="block font-semibold">{product.model}</span>
                  <span className="mt-1 block text-sm text-[hsl(var(--muted-foreground))]">
                    Photo on request. Ask us on WhatsApp for pictures of the model in stock.
                  </span>
                </span>
              )}
            </div>
            {product.imageCredit && (
              <p className="mt-2 text-xs text-[hsl(var(--muted-foreground))]">
                {branded ? 'Photo' : 'Representative photo'}:{' '}
                <a href={product.imageCredit.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[hsl(var(--primary))]">
                  {product.imageCredit.author}
                </a>
                , {product.imageCredit.license}
              </p>
            )}
            </div>

            <div>
              <p className="text-[0.9375rem] text-[hsl(var(--muted-foreground))]">
                {product.brand ? `${product.brand} · ${product.subcategory}` : categoryName}
              </p>
              <h1 className="mt-2 font-bold tracking-tight leading-tight text-3xl lg:text-4xl">{product.name}</h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">{product.tagline}</p>

              <div className="mt-6 border-y border-[hsl(var(--border))] py-5">
                <p className="text-sm text-[hsl(var(--muted-foreground))]">Price in Kenya</p>
                <p className="mt-1 text-3xl font-bold tracking-tight">{product.priceFormatted}</p>
                {!product.price && (
                  <p className="mt-2 text-[0.9375rem] text-[hsl(var(--muted-foreground))]">
                    Ask on WhatsApp or call for a current price and the models in stock.
                  </p>
                )}
              </div>

              {product.delivery && (
                <dl className="mt-5 space-y-3 text-[0.9375rem]">
                  {product.delivery && (
                    <div>
                      <dt className="font-semibold">Delivery</dt>
                      <dd className="text-[hsl(var(--muted-foreground))]">{product.delivery}</dd>
                    </div>
                  )}
                </dl>
              )}

              <div className="mt-7 flex flex-col sm:flex-row md:flex-col xl:flex-row gap-3">
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex-1">
                  Ask for a quote on WhatsApp
                </a>
                <a href={`tel:${SITE_CONFIG.telephone}`} className="btn-pill-secondary flex-1">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {SITE_CONFIG.telephone}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 border-t border-[hsl(var(--border))] pt-10 sm:pt-12">
            <section className="lg:col-span-7">
              <h2 className="font-bold tracking-tight text-2xl sm:text-[1.75rem]">
                {branded ? `About the ${product.model}` : `About the ${lowerFirst(product.model)}`}
              </h2>
              <p className="mt-4 text-base sm:text-[1.0625rem] leading-relaxed text-[hsl(var(--muted-foreground))]">{product.description}</p>
              {product.highlights.length > 0 && (
                <>
                  <h3 className="mt-8 font-semibold text-lg">Key features</h3>
                  <ul className="mt-3 space-y-2.5">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--primary))]" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </section>

            {product.specs.length > 0 && (
              <section className="lg:col-span-5">
                <h2 className="font-bold tracking-tight text-2xl sm:text-[1.75rem]">
                  {branded ? `${product.model} specifications` : 'Typical specifications'}
                </h2>
                <dl className="mt-4 divide-y divide-[hsl(var(--border))] border-y border-[hsl(var(--border))] text-[0.9375rem]">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="grid grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-4 gap-y-1 py-3">
                      <dt className="font-semibold">{spec.label}</dt>
                      <dd className="text-[hsl(var(--muted-foreground))] break-words">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
                {catalog.specsNote && (
                  <p className="mt-3 text-sm text-[hsl(var(--muted-foreground))]">{catalog.specsNote}</p>
                )}
              </section>
            )}
          </div>

          {related.length > 0 && (
            <section className="mt-16 border-t border-[hsl(var(--border))] pt-10 sm:pt-12">
              <h2 className="font-bold tracking-tight text-2xl sm:text-[1.75rem]">Other {categoryName.toLowerCase()}</h2>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((other) => (
                  <ProductCard key={other.id} product={other} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
