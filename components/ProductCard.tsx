'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Product, getProductWhatsAppUrl, getProductPath } from '@/lib/products';

interface ProductCardProps {
  product: Product;
  /** Kept for callers that still pass it; the card now links to the product page. */
  onOpenSpecs?: (product: Product) => void;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  // Built from SITE_CONFIG only, so the server and browser render the same link.
  const waUrl = getProductWhatsAppUrl(product);
  const href = getProductPath(product.id);

  return (
    <article
      id={product.id}
      className="service-card group relative flex flex-col rounded-lg border border-[hsl(var(--border))] bg-white scroll-mt-28"
    >
      <div
        className={`relative flex aspect-[4/3] items-center justify-center border-b border-[hsl(var(--border))] p-6 ${
          product.image && !imgError ? 'bg-white' : 'bg-[hsl(var(--muted))]'
        }`}
      >
        {product.image && !imgError ? (
          <Image
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
            className="object-contain p-6"
          />
        ) : (
          // No suitable photo yet: a plain tile rather than an unrelated picture.
          <span className="text-center">
            <span className="block text-sm font-semibold text-[hsl(var(--foreground))]">{product.model}</span>
            <span className="mt-1 block text-xs text-[hsl(var(--muted-foreground))]">Photo on request</span>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          {product.brand ? `${product.brand} · ${product.subcategory}` : product.subcategory}
        </p>
        <h3 className="mt-1.5 font-semibold text-lg leading-snug group-hover:text-[hsl(var(--primary))]">
          {/* The link covers the whole card; the WhatsApp link sits above it. */}
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))] line-clamp-2">
          {product.tagline}
        </p>

        <p className="mt-4 text-xl font-bold tracking-tight">{product.priceFormatted}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[hsl(var(--primary))]">
            Specifications <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask about the ${product.name} on WhatsApp`}
            className="relative z-10 inline-flex min-h-[40px] items-center rounded-md px-3 text-sm font-semibold text-[#187446] hover:bg-[#1f8f55]/10"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
