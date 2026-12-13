import type { Metadata } from 'next';
import Image from 'next/image';
import { getBreadcrumbSchema, SITE_CONFIG } from '@/lib/seo/schema';
import PageHeader from '@/components/PageHeader';
import FinalCtaSection from '@/components/FinalCtaSection';

export const metadata: Metadata = {
  title: 'About Us: Biomedical Engineers Working Across Kenya',
  description:
    'Learn about Medwise Technical Consulting, our biomedical engineering team based in Kisumu and Nairobi, and our mission to provide independent medical device advice and maintenance across Kenya.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Medwise Technical Consulting: Independent Biomedical Engineering Kenya',
    description:
      'Biomedical engineering firm dedicated to independent medical device advisory, calibration, and equipment maintenance for healthcare facilities across Kenya.',
    url: `${SITE_CONFIG.url}/about`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        alt: `${SITE_CONFIG.name}: Biomedical Engineering Team & Mission`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Medwise Technical Consulting: Independent Biomedical Engineering Kenya',
    description:
      'Biomedical engineering firm dedicated to independent medical device advisory, calibration, and equipment maintenance for healthcare facilities across Kenya.',
  },
};

const PRINCIPLES = [
  {
    title: 'Advice that is not tied to a brand',
    text: 'We compare machines across manufacturers so you buy the right laboratory and diagnostic equipment at an honest market price, without single-brand sales pressure.',
  },
  {
    title: 'Engineers in the field',
    text: 'We commission equipment on site, follow manufacturer maintenance schedules, and calibrate the optics and fluidics of clinical analyzers.',
  },
  {
    title: 'Support for the life of the equipment',
    text: 'Maintenance agreements, reagent guidance and operator training keep equipment running and avoid costly idle time.',
  },
];

const REASONS = [
  {
    title: 'Qualified biomedical engineers',
    text: 'Our engineers have field experience servicing hematology, biochemistry and ultrasound equipment, so our advice is based on how machines actually perform in Kenyan labs.',
  },
  {
    title: 'Neutral equipment evaluation',
    text: 'We look at your patient volume, power stability and reagent access, and recommend equipment that fits your budget and capacity.',
  },
  {
    title: 'Preventive maintenance first',
    text: 'Planned servicing and calibration reduce breakdowns, extend equipment life and prevent delays in patient results.',
  },
  {
    title: 'You talk to an engineer',
    text: 'When you call or WhatsApp Medwise, you speak with biomedical technicians who understand sample preparation, fluidic blockages and error codes.',
  },
];

export default function AboutPage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'About Us', url: '/about' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <PageHeader
        crumbs={[{ name: 'Home', href: '/' }, { name: 'About us' }]}
        title="Biomedical engineers supporting Kenyan healthcare"
        intro="Medwise Technical Consulting helps clinics, county hospitals and private laboratories choose, install, calibrate and maintain medical equipment. We work from Kisumu and Nairobi and travel across Kenya."
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">What we stand for</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
              Our engineers handle pre-purchase assessments, commissioning, preventive maintenance and
              calibration, so your analyzers give dependable results.
            </p>
            <dl className="mt-8 divide-y divide-[hsl(var(--border))] border-y border-[hsl(var(--border))]">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="py-6">
                  <dt className="font-semibold text-lg">{p.title}</dt>
                  <dd className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
              <Image
                src="/images/gallery/narok-4.jpeg"
                alt="Medwise engineer training laboratory staff on a chemistry analyzer in Narok"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-[hsl(var(--muted-foreground))]">
              Training laboratory staff after an installation in Narok.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-[hsl(var(--muted))] py-16 sm:py-20 lg:py-24">
        <div className="container-site">
          <div className="max-w-2xl">
            <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">
              Why facilities work with Medwise
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
              150+ facilities equipped and more than 10 years of field experience in Kenyan hospitals and clinics.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {REASONS.map((r) => (
              <div key={r.title} className="border-t-2 border-[hsl(var(--primary))] pt-5">
                <h3 className="font-semibold text-lg">{r.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="font-bold tracking-tight leading-tight text-2xl sm:text-3xl">Where to find us</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
              Our head office is on Kisumu Kakamega Road, Kisumu, and we have a team in Nairobi. We serve
              healthcare facilities, county hospitals and private laboratories across Kenya.
            </p>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:pt-2">
            <div>
              <dt className="text-sm font-semibold text-[hsl(var(--primary))]">Head office</dt>
              <dd className="mt-1">Kisumu Kakamega Road, Kisumu</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-[hsl(var(--primary))]">Nairobi</dt>
              <dd className="mt-1">Nairobi Metropolitan field team</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-[hsl(var(--primary))]">Phone</dt>
              <dd className="mt-1">
                <a href={`tel:${SITE_CONFIG.telephone}`} className="inline-block py-2.5 hover:text-[hsl(var(--primary))]">{SITE_CONFIG.telephone}</a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-[hsl(var(--primary))]">Hours</dt>
              <dd className="mt-1">Mon to Fri 8:00 to 17:00, Sat 9:00 to 13:00</dd>
            </div>
          </dl>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
