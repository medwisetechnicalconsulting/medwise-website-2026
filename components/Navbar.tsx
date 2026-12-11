'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/seo/schema';
import MedwiseLogo from './MedwiseLogo';

const PRODUCT_LINKS = [
  { href: '/products', title: 'Laboratory equipment', note: 'Hematology, chemistry, immunoassay and microscopes' },
  { href: '/products/consumables', title: 'Consumables and reagents', note: 'Vacutainers, rapid test kits and stains' },
  { href: '/products/others', title: 'Department equipment', note: 'Dental, theatre, maternity, ICU and wards' },
  { href: '/products/spare-parts', title: 'Spare parts and accessories', note: 'Valves, pumps, probes, gaskets and stands' },
];

const MAIN_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);

  // Close menus on navigation (adjusting state during render, as React recommends)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setProductsOpen(false);
  }

  // Close the products menu on outside click or Escape
  useEffect(() => {
    if (!productsOpen) return;
    const onClick = (e: MouseEvent) => {
      if (productsRef.current && !productsRef.current.contains(e.target as Node)) setProductsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setProductsOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [productsOpen]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname?.startsWith(href));
  const linkClass = (href: string) =>
    `py-2 text-[0.9375rem] font-medium transition-colors hover:text-[hsl(var(--primary))] ${
      isActive(href) ? 'text-[hsl(var(--primary))]' : 'text-[hsl(var(--foreground))]'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 border-b border-[hsl(var(--border))] supports-[backdrop-filter]:bg-white/90">
      <div className="container-site flex h-16 lg:h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="Medwise Technical Consulting, home" className="shrink-0">
          <MedwiseLogo variant="light" size="md" />
        </Link>

        {/* Desktop navigation (1024px and up) */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-8">
          <div
            ref={productsRef}
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={productsOpen}
              aria-controls="products-menu"
              onClick={() => setProductsOpen((o) => !o)}
              className={`${linkClass('/products')} inline-flex items-center gap-1 cursor-pointer`}
            >
              Products
              <ChevronDown className={`w-4 h-4 transition-transform ${productsOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>

            {productsOpen && (
              <div id="products-menu" className="absolute left-0 top-full pt-2 z-50">
                <ul className="w-[22rem] rounded-lg border border-[hsl(var(--border))] bg-white p-2 shadow-lg">
                  {PRODUCT_LINKS.map((p) => (
                    <li key={p.href}>
                      <Link href={p.href} className="block rounded-md px-3 py-2.5 hover:bg-[hsl(var(--muted))]">
                        <span className="block text-[0.9375rem] font-semibold text-[hsl(var(--foreground))]">{p.title}</span>
                        <span className="block text-sm text-[hsl(var(--muted-foreground))]">{p.note}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {MAIN_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)} aria-current={isActive(l.href) ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a
            href={`tel:${SITE_CONFIG.telephone}`}
            className="inline-flex items-center gap-2 text-[0.9375rem] font-medium hover:text-[hsl(var(--primary))]"
          >
            <Phone className="w-4 h-4 text-[hsl(var(--primary))]" aria-hidden="true" />
            {SITE_CONFIG.telephone}
          </a>
          <Link href="/contact" className="btn-pill-primary">
            Get a quote
          </Link>
        </div>

        {/* Phone and tablet: call button and menu toggle */}
        <div className="flex items-center gap-1 lg:hidden">
          <a
            href={`tel:${SITE_CONFIG.telephone}`}
            aria-label={`Call ${SITE_CONFIG.telephone}`}
            className="flex h-11 w-11 items-center justify-center rounded-md text-[hsl(var(--primary))] hover:bg-[hsl(var(--muted))]"
          >
            <Phone className="w-5 h-5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-md hover:bg-[hsl(var(--muted))] cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="lg:hidden border-t border-[hsl(var(--border))] bg-white max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          <div className="container-site py-4">
            <p className="pt-2 pb-1 text-sm font-semibold text-[hsl(var(--muted-foreground))]">Products</p>
            <ul className="border-b border-[hsl(var(--border))] pb-3">
              {PRODUCT_LINKS.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="block py-2.5">
                    <span className="block font-medium">{p.title}</span>
                    <span className="block text-sm text-[hsl(var(--muted-foreground))]">{p.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="py-2">
              {MAIN_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`block ${linkClass(l.href)} py-3 text-base`}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-[hsl(var(--border))] pt-4 pb-2">
              <Link href="/contact" className="btn-pill-primary w-full">
                Get a free quote
              </Link>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=Hello%20Medwise%20Technical%20Consulting`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-secondary w-full"
              >
                Message us on WhatsApp
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
