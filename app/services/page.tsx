import { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG, getBreadcrumbSchema } from '@/lib/seo/schema';
import { SERVICES_DATA } from '@/lib/services-data';
import ServiceCard from '@/components/ServiceCard';
import PageHeader from '@/components/PageHeader';
import FinalCtaSection from '@/components/FinalCtaSection';

export const metadata: Metadata = {
  title: 'Medical Equipment Consulting & Technical Services Kenya',
  description: 'Independent medical equipment technical consulting, installation, preventive maintenance, repair, calibration, and procurement guidance for healthcare facilities across Kenya.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/services`,
  },
  openGraph: {
    title: 'Medical Equipment Consulting & Technical Services in Kenya',
    description: 'Comprehensive biomedical engineering field support from pre-purchase guidance to maintenance and calibration across Kenya.',
    url: `${SITE_CONFIG.url}/services`,
    siteName: 'Medwise Technical Consulting',
    locale: 'en_KE',
    type: 'website',
  },
};

export default function ServicesPage() {
  const servicesList = Object.values(SERVICES_DATA);
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <PageHeader
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Services' }]}
        title="Medical equipment services in Kenya"
        intro="We support healthcare facilities from planning and equipment selection through procurement, installation, operator training, preventive maintenance, repair and calibration."
      >
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a
            href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent('Hello Medwise, I would like a technical consultation for my healthcare facility.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            Talk to an engineer on WhatsApp
          </a>
          <Link href="/contact" className="btn-pill-secondary">
            Request a consultation
          </Link>
        </div>
      </PageHeader>

      <section className="bg-white py-14 sm:py-20">
        <div className="container-site">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <dl className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[hsl(var(--border))] pt-10">
            <div>
              <dt className="font-semibold text-lg">Brand-neutral advice</dt>
              <dd className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
                Recommendations based on your workload and budget, not on a single brand&apos;s sales targets.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-lg">Practising engineers</dt>
              <dd className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
                Field-experienced biomedical staff based in Kisumu and Nairobi, working across Kenya.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-lg">Support for the whole lifecycle</dt>
              <dd className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
                From pre-purchase audits to preventive maintenance and calibration.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
