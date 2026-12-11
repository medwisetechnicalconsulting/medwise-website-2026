'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { ConsumableItem, getConsumableWhatsAppUrl } from '@/lib/consumables';

interface ConsumableCardProps {
  item: ConsumableItem;
  initialExpanded?: boolean;
}

export default function ConsumableCard({ item, initialExpanded = false }: ConsumableCardProps) {
  const [open, setOpen] = useState(initialExpanded);
  const [imgError, setImgError] = useState(false);

  // Open the details when the page is opened at #item-id
  useEffect(() => {
    // The URL is only available in the browser, so it is read once after the first render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (window.location.hash === `#${item.id}`) setOpen(true);
  }, [item.id]);

  // Built from SITE_CONFIG only, so the server and browser render the same link.
  const waUrl = getConsumableWhatsAppUrl(item);

  return (
    <article id={item.id} className="flex flex-col rounded-lg border border-[hsl(var(--border))] bg-white scroll-mt-28">
      <div className="relative flex aspect-[4/3] items-center justify-center border-b border-[hsl(var(--border))] bg-white">
        {item.image && !imgError ? (
          <Image
            src={item.image}
            alt={item.name}
            onError={() => setImgError(true)}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
            className="object-contain p-6"
          />
        ) : (
          <span className="text-sm font-semibold text-[hsl(var(--muted-foreground))]">{item.subcategory}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-[hsl(var(--muted-foreground))]">{item.subcategory}</p>
        <h3 className="mt-1.5 font-semibold text-lg leading-snug">{item.name}</h3>
        <p className="mt-2 text-sm">
          <span className="font-semibold">Pack: </span>
          <span className="text-[hsl(var(--muted-foreground))]">{item.packaging}</span>
        </p>
        <p className={`mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))] ${open ? '' : 'line-clamp-3'}`}>
          {item.description}
        </p>
        {item.storage && (
          <p className="mt-2 text-sm">
            <span className="font-semibold">Storage: </span>
            <span className="text-[hsl(var(--muted-foreground))]">{item.storage}</span>
          </p>
        )}

        <details
          className="group mt-4 border-t border-[hsl(var(--border))]"
          open={open}
          onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
        >
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between text-sm font-semibold text-[hsl(var(--primary))] [&::-webkit-details-marker]:hidden">
            Features and specifications
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ul className="space-y-1.5 pb-3 text-sm">
            {item.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--primary))]" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          {item.specs?.length > 0 && (
            <dl className="divide-y divide-[hsl(var(--border))] border-t border-[hsl(var(--border))] text-sm">
              {item.specs.map((s) => (
                <div key={s.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 py-2">
                  <dt className="font-semibold">{s.label}</dt>
                  <dd className="text-[hsl(var(--muted-foreground))] break-words">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </details>

        <div className="mt-auto pt-4">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask for a quote for ${item.name} on WhatsApp`}
            className="btn-whatsapp w-full"
          >
            Ask for a quote on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
