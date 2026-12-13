'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/seo/schema';
import MedwiseLogo from './MedwiseLogo';
import type { CategoryGroupLinks } from '@/lib/categories';

type ExtraLink = { href: string; name: string; note: string };

const MAIN_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const menuLinkClass =
  '-mx-2 block rounded-md px-2 py-1.5 text-[0.9375rem] font-medium hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--primary))]';

// The layout passes the live product categories in, so the catalogues stay on the server.
export default function Navbar({
  productGroups,
  extraLinks,
}: {
  productGroups: CategoryGroupLinks[];
  extraLinks: ExtraLink[];
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const productsRef = useRef<HTMLDivElement>(null);

  // Close menus on navigation (adjusting state during render, as React recommends)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setProductsOpen(false);
    setMobileProductsOpen(false);
    setOpenGroup(null);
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

  // One column per category group, plus one for setups and spare parts.
  const columns = productGroups.length + 1;

  // The thin red line along the top of the header is the brand red from the logo.
  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 border-t-[3px] border-t-[hsl(var(--accent))] border-b border-b-[hsl(var(--border))] supports-[backdrop-filter]:bg-white/90">
      <div className="container-site relative flex h-16 lg:h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="Medwise Technical Consulting, home" className="shrink-0">
          <MedwiseLogo variant="light" size="md" />
        </Link>

        {/* Desktop navigation (1024px and up) */}
        <nav aria-label="Main" className="hidden lg:flex self-stretch items-center gap-8">
          {/* Spans the full header height so the pointer can reach the menu below without closing it. */}
          <div
            ref={productsRef}
            className="flex h-full items-center"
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
              <div id="products-menu" className="absolute inset-x-10 top-full z-50">
                <div
                  className="rounded-b-lg border border-t-0 border-[hsl(var(--border))] bg-white p-6 shadow-lg"
                  style={{ maxWidth: `${columns * 16}rem` }}
                >
                  <div className="grid gap-8" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
                    {productGroups.map((group) => (
                      <div key={group.id}>
                        <p className="text-sm font-semibold text-[hsl(var(--muted-foreground))]">{group.name}</p>
                        <ul className="mt-2 space-y-0.5">
                          {group.categories.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} className={menuLinkClass}>
                                {c.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div>
                      <p className="text-sm font-semibold text-[hsl(var(--muted-foreground))]">Setups and parts</p>
                      <ul className="mt-2 space-y-0.5">
                        {extraLinks.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} className={menuLinkClass}>
                              {l.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-5 border-t border-[hsl(var(--border))] pt-4">
                    <Link
                      href="/products"
                      className="text-[0.9375rem] font-semibold text-[hsl(var(--primary))] underline-offset-4 hover:underline"
                    >
                      All product categories
                    </Link>
                  </div>
                </div>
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
          className="lg:hidden border-t border-[hsl(var(--border))] bg-white max-h-[calc(100dvh-4rem-3px)] overflow-y-auto"
        >
          <div className="container-site py-2">
            <ul className="divide-y divide-[hsl(var(--border))]">
              {/* Products is collapsed by default so the other links stay in view. */}
              <li>
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen((o) => !o)}
                  aria-expanded={mobileProductsOpen}
                  aria-controls="mobile-products"
                  className={`flex w-full items-center justify-between py-3.5 text-base font-medium cursor-pointer ${
                    isActive('/products') ? 'text-[hsl(var(--primary))]' : ''
                  }`}
                >
                  Products
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${mobileProductsOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {mobileProductsOpen && (
                  <div id="mobile-products" className="pb-3">
                    <Link href="/products" className="block py-2.5 font-semibold text-[hsl(var(--primary))]">
                      All product categories
                    </Link>
                    <ul className="border-l-2 border-[hsl(var(--border))]">
                      {productGroups.map((group) => {
                        const open = openGroup === group.id;
                        return (
                          <li key={group.id}>
                            <button
                              type="button"
                              onClick={() => setOpenGroup(open ? null : group.id)}
                              aria-expanded={open}
                              aria-controls={`mobile-group-${group.id}`}
                              className="flex w-full items-center justify-between py-2.5 pl-4 font-medium cursor-pointer"
                            >
                              {group.name}
                              <ChevronDown
                                className={`w-4 h-4 text-[hsl(var(--muted-foreground))] transition-transform ${open ? 'rotate-180' : ''}`}
                                aria-hidden="true"
                              />
                            </button>
                            {open && (
                              <ul id={`mobile-group-${group.id}`} className="pb-2">
                                {group.categories.map((c) => (
                                  <li key={c.href}>
                                    <Link
                                      href={c.href}
                                      aria-current={pathname === c.href ? 'page' : undefined}
                                      className={`block py-2 pl-8 text-[0.9375rem] ${
                                        pathname === c.href
                                          ? 'font-semibold text-[hsl(var(--primary))]'
                                          : 'text-[hsl(var(--muted-foreground))]'
                                      }`}
                                    >
                                      {c.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                      {extraLinks.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} className="block py-2.5 pl-4 font-medium">
                            {l.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
              {MAIN_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? 'page' : undefined}
                    className={`block py-3.5 text-base font-medium ${isActive(l.href) ? 'text-[hsl(var(--primary))]' : ''}`}
                  >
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
