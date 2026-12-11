import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG, getBreadcrumbSchema } from '@/lib/seo/schema';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us: Kisumu & Nairobi',
  description:
    'Get in touch with Medwise Technical Consulting on Kisumu Kakamega Road, Kisumu, Kenya for medical device pre-purchase consulting, routine repairs, and calibration services.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Medwise Technical Consulting: Kisumu Kakamega Road',
    description:
      'Direct biomedical engineering helpline for medical device selection, Zybio Z3 analyzer repairs, calibration, and emergency technical support in Kenya.',
    url: `${SITE_CONFIG.url}/contact`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        alt: `${SITE_CONFIG.name}: Contact & Office Location`,
      },
    ],
  },
};

export default function ContactPage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Contact Us', url: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <PageHeader
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Contact' }]}
        title="Contact Medwise Technical Consulting"
        intro="Questions about choosing equipment, a repair, a calibration schedule or setting up a facility? Call, message us on WhatsApp or send the form and an engineer will reply."
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5 space-y-8">
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent('Hello Medwise Technical Consulting, I would like to ask about your services.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                Message us on WhatsApp
              </a>
              <a href={`tel:${SITE_CONFIG.telephone}`} className="btn-pill-secondary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {SITE_CONFIG.telephone}
              </a>
            </div>

            <dl className="divide-y divide-[hsl(var(--border))] border-y border-[hsl(var(--border))]">
              <div className="flex gap-4 py-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold">Offices</dt>
                  <dd className="mt-1 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
                    Head office: Kisumu Kakamega Road, Kisumu
                    <br />
                    Nairobi: field team for the Nairobi region
                  </dd>
                </div>
              </div>
              <div className="flex gap-4 py-5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold">Phone</dt>
                  <dd className="mt-1 text-[0.9375rem]">
                    <a href={`tel:${SITE_CONFIG.telephone}`} className="inline-block py-2.5 hover:text-[hsl(var(--primary))]">+254 117 233 522</a>
                    <span className="text-[hsl(var(--muted-foreground))]"> or </span>
                    <a href={`tel:${SITE_CONFIG.altTelephone}`} className="inline-block py-2.5 hover:text-[hsl(var(--primary))]">+254 711 233 522</a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4 py-5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="font-semibold">Email</dt>
                  <dd className="mt-1 text-[0.9375rem]">
                    <a href={`mailto:${SITE_CONFIG.email}`} className="inline-block py-2.5 break-all hover:text-[hsl(var(--primary))]">
                      {SITE_CONFIG.email}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4 py-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold">Hours</dt>
                  <dd className="mt-1 text-[0.9375rem] text-[hsl(var(--muted-foreground))]">
                    Monday to Friday 8:00 to 17:00
                    <br />
                    Saturday 9:00 to 13:00
                  </dd>
                </div>
              </div>
            </dl>

            <div className="rounded-lg border-l-4 border-[hsl(var(--accent))] bg-[hsl(var(--muted))] p-5">
              <h2 className="font-semibold text-lg">Equipment down?</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
                Call {SITE_CONFIG.telephone}. Our average emergency response time is 4 hours, and our engineers travel to
                facilities across Kenya.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-10">
            <ContactForm />

            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <h2 className="font-semibold text-xl">Find our Kisumu office</h2>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-2.5 text-[0.9375rem] font-semibold text-[hsl(var(--primary))] hover:underline underline-offset-4"
                >
                  Open in Google Maps
                </a>
              </div>
              <div className="mt-4 aspect-[4/3] sm:aspect-video w-full overflow-hidden rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted))]">
                <iframe
                  title="Map showing the Medwise office on Kisumu Kakamega Road, Kisumu"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.817342!2d34.768!3d-0.0917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182aa4c575cf26d9%3A0xb35a0f624d77b587!2sKisumu%20Kakamega%20Rd%2C%20Kisumu!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
