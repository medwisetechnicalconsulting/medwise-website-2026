import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ServiceItem } from '@/lib/services-data';

export default function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="service-card group flex flex-col overflow-hidden rounded-lg border border-[hsl(var(--border))] bg-white"
    >
      <div className="relative aspect-[16/10] w-full bg-slate-100">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-semibold text-lg leading-snug group-hover:text-[hsl(var(--primary))]">{service.title}</h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
          {service.shortDescription}
        </p>
        <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[hsl(var(--primary))]">
          Learn more
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
