'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import type { Product, ProductCategory, ProductCategoryConfig } from '@/lib/products';
import ProductCard from './ProductCard';
import { SITE_CONFIG } from '@/lib/seo/schema';

interface ProductsCatalogClientProps {
  products: Product[];
  categories: ProductCategoryConfig[];
  /** Wording for this catalogue, e.g. "equipment" and "models", or "products" and "products". */
  labels?: { all: string; noun: string; count: string; search: string };
}

const LAB_LABELS = {
  all: 'All equipment',
  noun: 'equipment',
  count: 'models',
  search: 'Search by model, brand or specification',
};

export default function ProductsCatalogClient({ products, categories, labels = LAB_LABELS }: ProductsCatalogClientProps) {
  const router = useRouter();
  const VALID = categories.map((c) => c.id as string);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Read ?category= and ?q= on first load; scroll to #product-id links.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('category');
    if (catParam === 'consumables') {
      router.push('/products/lab-consumables');
      return;
    }
    // The URL is only available in the browser, so it is read once after the first render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (catParam && VALID.includes(catParam)) setSelectedCategory(catParam as ProductCategory);
    const qParam = params.get('q');
    if (qParam) setSearchQuery(qParam);
    if (window.location.hash) {
      const el = document.getElementById(window.location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView({ block: 'center' }), 300);
    }
    // VALID is derived from the categories prop, which does not change after the first render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  const handleCategoryChange = (cat: ProductCategory | 'all') => {
    setSelectedCategory(cat);
    const url = new URL(window.location.href);
    if (cat === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', cat);
    window.history.replaceState({}, '', url.toString());
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return products.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        [p.name, p.model, p.brand ?? '', p.subcategory, p.tagline].some((s) => s.toLowerCase().includes(q)) ||
        p.specs.some((s) => s.label.toLowerCase().includes(q) || s.value.toLowerCase().includes(q))
      );
    });
  }, [products, selectedCategory, searchQuery]);

  const isFiltering = selectedCategory !== 'all' || searchQuery.trim() !== '';
  const reset = () => {
    handleCategoryChange('all');
    setSearchQuery('');
  };

  const tabs: { id: ProductCategory | 'all'; label: string; count: number }[] = [
    { id: 'all', label: labels.all, count: products.length },
    ...categories.map((c) => ({
      id: c.id,
      label: c.name,
      count: products.filter((p) => p.category === c.id).length,
    })),
  ];

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
        <div className="relative w-full md:max-w-md">
          <label htmlFor="product-search" className="sr-only">
            Search {labels.noun}
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
          <input
            id="product-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={labels.search}
            className="w-full min-h-[44px] rounded-md border border-[hsl(var(--border))] bg-white py-2.5 pl-10 pr-10 text-base placeholder:text-[hsl(var(--muted-foreground))] focus:border-[hsl(var(--primary))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary)/0.15)]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <p className="text-sm text-[hsl(var(--muted-foreground))]" aria-live="polite">
          Showing <strong className="font-semibold text-[hsl(var(--foreground))]">{filteredProducts.length}</strong> of{' '}
          {products.length} {labels.count}
          {isFiltering && (
            <button type="button" onClick={reset} className="ml-3 font-semibold text-[hsl(var(--primary))] hover:underline cursor-pointer">
              Clear filters
            </button>
          )}
        </p>
      </div>

      <div className="mt-5 -mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto">
        <div role="group" aria-label="Filter by category" className="flex w-max gap-2 pb-1">
          {tabs.map((t) => {
            const active = selectedCategory === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleCategoryChange(t.id)}
                aria-pressed={active}
                className={`min-h-[40px] rounded-md border px-4 text-sm font-medium cursor-pointer transition-colors ${
                  active
                    ? 'border-[hsl(var(--foreground))] bg-[hsl(var(--foreground))] text-white'
                    : 'border-[hsl(var(--border))] bg-white hover:border-[hsl(var(--foreground))]'
                }`}
              >
                {t.label} <span className={active ? 'text-white/70' : 'text-[hsl(var(--muted-foreground))]'}>({t.count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-lg border border-dashed border-[hsl(var(--border))] p-10 text-center">
          <h3 className="font-semibold text-lg">No {labels.noun} matched &ldquo;{searchQuery}&rdquo;</h3>
          <p className="mx-auto mt-2 max-w-md text-[0.9375rem] text-[hsl(var(--muted-foreground))]">
            We source many items that are not listed here. Tell us what you need and we will quote it.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={reset} className="btn-pill-secondary cursor-pointer">
              Clear filters
            </button>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                `Hello Medwise Technical Consulting, I am looking for: ${searchQuery || 'medical equipment'}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
