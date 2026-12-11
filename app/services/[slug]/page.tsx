import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Phone, ArrowRight } from 'lucide-react';
import { SITE_CONFIG, getBreadcrumbSchema } from '@/lib/seo/schema';
import PageHeader from '@/components/PageHeader';
import { SERVICES_DATA } from '@/lib/services-data';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(SERVICES_DATA).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA[slug];

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: service.seoTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `${SITE_CONFIG.url}/services/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.metaDescription,
      url: `${SITE_CONFIG.url}/services/${service.slug}`,
      siteName: 'Medwise Technical Consulting',
      locale: 'en_KE',
      type: 'article',
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function IndividualServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICES_DATA[slug];

  if (!service) {
    notFound();
  }

  // Related Services Data
  const relatedServices = service.relatedSlugs
    .map((relSlug) => SERVICES_DATA[relSlug])
    .filter(Boolean);

  // Structured Data Schema (JSON-LD)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    provider: {
      '@type': 'MedicalBusiness',
      name: 'Medwise Technical Consulting',
      telephone: SITE_CONFIG.telephone,
      url: SITE_CONFIG.url,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Kenya',
    },
    description: service.metaDescription,
  };

  return (
    <>
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getBreadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Services', url: '/services' },
              { name: service.title, url: `/services/${service.slug}` },
            ])
          ),
        }}
      />

      <PageHeader
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: service.title }]}
        title={service.title}
        intro={service.intro}
      />

      <div className="bg-white py-12 sm:py-16">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <article className="lg:col-span-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-slate-100">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover"
              />
            </div>

            <div className="mt-10 space-y-10">
              {service.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-bold tracking-tight text-2xl sm:text-[1.75rem] leading-snug">{section.heading}</h2>
                  <p className="mt-3 text-base sm:text-[1.0625rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
                    {section.content}
                  </p>
                  {section.bullets && (
                    <ul className="mt-4 space-y-2.5 text-base">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--primary))]" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {service.supportedAreas && (
                <section className="border-t border-[hsl(var(--border))] pt-10">
                  <h2 className="font-bold tracking-tight text-2xl sm:text-[1.75rem] leading-snug">
                    Equipment and departments we support
                  </h2>
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-base">
                    {service.supportedAreas.map((area) => (
                      <li key={area} className="flex items-start gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--primary))]" aria-hidden="true" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </article>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-6">
              <h2 className="font-semibold text-xl leading-snug">{service.ctaHeadline}</h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">{service.ctaText}</p>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hello Medwise, I am asking about ${service.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  Message an engineer on WhatsApp
                </a>
                <a href={`tel:${SITE_CONFIG.telephone}`} className="btn-pill-secondary w-full">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {SITE_CONFIG.telephone}
                </a>
              </div>
            </div>
          </aside>
        </div>

        {relatedServices.length > 0 && (
          <div className="container-site mt-16 border-t border-[hsl(var(--border))] pt-12">
            <h2 className="font-bold tracking-tight text-2xl sm:text-3xl">Related services</h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="service-card group flex flex-col rounded-lg border border-[hsl(var(--border))] bg-white p-5"
                >
                  <h3 className="font-semibold text-lg leading-snug group-hover:text-[hsl(var(--primary))]">{rel.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))] line-clamp-2">
                    {rel.shortDescription}
                  </p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[hsl(var(--primary))]">
                    Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
