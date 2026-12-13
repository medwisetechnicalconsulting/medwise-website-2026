import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/seo/schema';
import { PRODUCT_EXTRA_LINKS, getCategory } from '@/lib/categories';

const FOOTER_CATEGORIES = ['laboratory-equipment', 'theatre-surgical', 'icu-critical-care', 'maternal-newborn', 'hospital-furniture'];

const SOCIAL = [
  { label: 'WhatsApp', href: SITE_CONFIG.socialLinks.whatsapp, d: 'M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z' },
  { label: 'LinkedIn', href: SITE_CONFIG.socialLinks.linkedin, d: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z' },
  { label: 'Facebook', href: SITE_CONFIG.socialLinks.facebook, d: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
  { label: 'Instagram', href: SITE_CONFIG.socialLinks.instagram, d: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
  { label: 'TikTok', href: SITE_CONFIG.socialLinks.tiktok, d: 'M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 1.733 6.338 6.338 0 0 0 8.86 8.986V9.664a8.212 8.212 0 0 0 5.769 2.26V8.479a4.814 4.814 0 0 1-2.756-1.793z' },
];

const COLUMNS = [
  {
    title: 'Services',
    links: [
      { href: '/services/pre-purchase-consulting', label: 'Pre-purchase consulting' },
      { href: '/services/sourcing-medical-equipment', label: 'Equipment sourcing and supply' },
      { href: '/services/installation-user-training', label: 'Installation and training' },
      { href: '/services/preventive-maintenance-service-contracts', label: 'Preventive maintenance' },
      { href: '/services/medical-equipment-repair', label: 'Repair and spare parts' },
    ],
  },
  {
    title: 'Products',
    links: [
      // The main categories; the full list is on /products and in the menu.
      ...FOOTER_CATEGORIES.map((slug) => {
        const c = getCategory(slug);
        return { href: `/products/${c.slug}`, label: c.name };
      }),
      { href: PRODUCT_EXTRA_LINKS[0].href, label: PRODUCT_EXTRA_LINKS[0].name },
      { href: '/products', label: 'All product categories' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About us' },
      { href: '/#gallery', label: 'Recent work' },
      { href: '/blog', label: 'Guides and price lists' },
      { href: '/contact', label: 'Contact' },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[hsl(var(--muted))] border-t-[3px] border-t-[hsl(var(--accent))]">
      <div className="container-site py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/medwise-logo.png"
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 rounded-full bg-white object-contain"
              />
              <span className="font-bold text-lg leading-tight">Medwise Technical Consulting</span>
            </Link>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))] max-w-sm">
              Independent biomedical engineers: equipment advice, sourcing, installation, calibration and
              maintenance for hospitals and clinics across Kenya.
            </p>

            <ul className="mt-6 space-y-3 text-[0.9375rem]">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" />
                <span>Kisumu Kakamega Road, Kisumu (head office) and Nairobi</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1.5 h-4 w-4 shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" />
                <a href={`tel:${SITE_CONFIG.telephone}`} className="inline-block py-1 font-semibold hover:text-[hsl(var(--primary))]">
                  {SITE_CONFIG.telephone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1.5 h-4 w-4 shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="inline-block py-1 break-all hover:text-[hsl(var(--primary))]">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" />
                <span>Mon to Fri 8:00 to 17:00, Sat 9:00 to 13:00</span>
              </li>
            </ul>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
              <h2 className="text-sm font-semibold text-[hsl(var(--foreground))]">{col.title}</h2>
              <ul className="mt-3 text-[0.9375rem] text-[hsl(var(--muted-foreground))]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {/* py-1.5 makes each link a comfortable tap target on phones */}
                    <Link href={l.href} className="inline-block py-1.5 hover:text-[hsl(var(--primary))]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-[hsl(var(--foreground))]">Follow us</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-[hsl(var(--border))] bg-white text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--foreground))] hover:text-[hsl(var(--foreground))]"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d={s.d} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[hsl(var(--border))] pt-6 text-sm text-[hsl(var(--muted-foreground))]">
          <p>&copy; {year} Medwise Technical Consulting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
