import Image from 'next/image';
import PageHeader from './PageHeader';
import FinalCtaSection from './FinalCtaSection';
import CategoryShowcase, { CategoryExtras, categoryBreadcrumbLd, getCategoryMetadata } from './CategoryShowcase';
import { getDepartment } from '@/lib/departments';
import { getCategory } from '@/lib/categories';
import { getCatalogListSchema } from '@/lib/seo/schema';

export const getDepartmentMetadata = getCategoryMetadata;

// A category with its own product catalog. Until the catalog has products,
// the page shows what we supply in that category instead.
export default function DepartmentCatalogPage({ slug }: { slug: string }) {
  const department = getDepartment(slug);
  if (department.products.length === 0) return <CategoryShowcase slug={slug} />;

  const category = getCategory(slug);
  const path = `/products/${slug}`;
  const listLd = getCatalogListSchema(
    { name: category.title, description: category.description, pagePath: path },
    department.products.map((product) => ({
      id: product.id,
      name: product.name,
      description: product.description,
      pagePath: path,
      image: product.image,
      category: category.name,
      price: product.price,
      specs: product.keySpecs,
    }))
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryBreadcrumbLd(category)) }} />

      <PageHeader
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: category.name }]}
        title={category.title}
        intro={category.intro}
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

      <CategoryExtras category={category} />
      <FinalCtaSection />
    </>
  );
}
