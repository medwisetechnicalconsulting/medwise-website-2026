'use client';

import { useState, useMemo, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import {
  ConsumableCategory,
  CONSUMABLES_CATEGORIES,
  CONSUMABLES_CATALOG,
} from '@/lib/consumables';
import ConsumableCard from './ConsumableCard';
import { SITE_CONFIG } from '@/lib/seo/schema';

export default function ConsumablesCatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<ConsumableCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Synchronize URL parameters and hash anchor on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get('category');
      if (
        catParam &&
        ['diagnostic-kits', 'collection-phlebotomy', 'microscopy-staining', 'plasticware-general', 'safety-waste'].includes(
          catParam
        )
      ) {
        // The URL is only available in the browser, so it is read once after the first render.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSelectedCategory(catParam as ConsumableCategory);
      }
      const qParam = params.get('q');
      if (qParam) {
        setSearchQuery(qParam);
      }

      if (window.location.hash) {
        const id = window.location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            element.classList.add('ring-2', 'ring-blue-500');
            setTimeout(() => {
              element.classList.remove('ring-2', 'ring-blue-500');
            }, 2500);
          }, 400);
        }
      }
    }
  }, []);

  const handleCategoryChange = (cat: ConsumableCategory | 'all') => {
    setSelectedCategory(cat);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (cat === 'all') {
        url.searchParams.delete('category');
      } else {
        url.searchParams.set('category', cat);
      }
      window.history.replaceState({}, '', url.toString());
    }
  };

  const filteredItems = useMemo(() => {
    return CONSUMABLES_CATALOG.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase().trim();
        const matchName = item.name.toLowerCase().includes(query);
        const matchSubcat = item.subcategory.toLowerCase().includes(query);
        const matchTagline = item.tagline.toLowerCase().includes(query);
        const matchPackaging = item.packaging.toLowerCase().includes(query);
        const matchDesc = item.description.toLowerCase().includes(query);
        const matchSpecs = item.specs.some(
          (s) => s.label.toLowerCase().includes(query) || s.value.toLowerCase().includes(query)
        );

        if (!matchName && !matchSubcat && !matchTagline && !matchPackaging && !matchDesc && !matchSpecs) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, searchQuery]);

  const isFiltering = selectedCategory !== 'all' || searchQuery.trim() !== '';

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('category');
      url.searchParams.delete('q');
      window.history.replaceState({}, '', url.toString());
    }
  };

  const bulkText = encodeURIComponent(
    'Hello Medwise Technical Consulting, I would like a quotation for laboratory consumables for our facility. Here is our supply list:'
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
        <div className="relative w-full md:max-w-md">
          <label htmlFor="consumable-search" className="sr-only">
            Search consumables
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
          <input
            id="consumable-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search, for example Widal, EDTA, slides or tips"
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
          Showing <strong className="font-semibold text-[hsl(var(--foreground))]">{filteredItems.length}</strong> of{' '}
          {CONSUMABLES_CATALOG.length} items
          {isFiltering && (
            <button type="button" onClick={resetAllFilters} className="ml-3 font-semibold text-[hsl(var(--primary))] hover:underline cursor-pointer">
              Clear filters
            </button>
          )}
        </p>
      </div>

      <div className="mt-5 -mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto">
        <div role="group" aria-label="Filter by category" className="flex w-max gap-2 pb-1">
          {CONSUMABLES_CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? CONSUMABLES_CATALOG.length
                : CONSUMABLES_CATALOG.filter((item) => item.category === cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id as ConsumableCategory | 'all')}
                aria-pressed={active}
                className={`min-h-[40px] rounded-md border px-4 text-sm font-medium cursor-pointer transition-colors ${
                  active
                    ? 'border-[hsl(var(--foreground))] bg-[hsl(var(--foreground))] text-white'
                    : 'border-[hsl(var(--border))] bg-white hover:border-[hsl(var(--foreground))]'
                }`}
              >
                {cat.shortName} <span className={active ? 'text-white/70' : 'text-[hsl(var(--muted-foreground))]'}>({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredItems.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <ConsumableCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-lg border border-dashed border-[hsl(var(--border))] p-10 text-center">
          <h3 className="font-semibold text-lg">Nothing matched &ldquo;{searchQuery}&rdquo;</h3>
          <p className="mx-auto mt-2 max-w-md text-[0.9375rem] text-[hsl(var(--muted-foreground))]">
            We supply many reagents, stains and phlebotomy items that are not listed here. Ask us and we will quote it.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={resetAllFilters} className="btn-pill-secondary cursor-pointer">
              Clear filters
            </button>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                `Hello Medwise Technical Consulting, I am looking for: ${searchQuery || 'a laboratory consumable'}`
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

      <div className="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6 border-t border-[hsl(var(--border))] pt-8">
        <div className="max-w-2xl">
          <h2 className="font-semibold text-xl">Ordering for a whole facility?</h2>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
            Send us your supply list and we will quote single boxes, hospital cartons or mixed clinic packages, with
            the delivery time confirmed in the quotation.
          </p>
        </div>
        <a
          href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${bulkText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
        >
          Send your list on WhatsApp
        </a>
      </div>
    </div>
  );
}
