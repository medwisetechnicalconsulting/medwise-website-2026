import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getCategoryGroups, PRODUCT_EXTRA_LINKS } from '@/lib/categories';

// Homepage catalogue: every product category in its group, so visitors see the
// full range at a glance, the way supplier sites lead with their categories.
export default function CategoryGridSection() {
  const groups = getCategoryGroups();

  return (
    <section aria-labelledby="categories-heading" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 id="categories-heading" className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">
              Equipment for every department
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
              From a single BP machine to a full theatre or laboratory, with advice before you buy and engineers
              who install and maintain it.
            </p>
          </div>
          <Link href="/products" className="btn-pill-secondary self-start md:self-auto">
            All product categories
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {groups.map((group) => (
            <div key={group.id} className="rounded-lg border border-[hsl(var(--border))] p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-[hsl(var(--primary))]">{group.name}</h3>
              <ul className="mt-3 divide-y divide-[hsl(var(--border))]">
                {group.categories.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="group flex items-start justify-between gap-3 py-3">
                      <span>
                        <span className="block font-semibold leading-snug group-hover:text-[hsl(var(--primary))]">
                          {c.name}
                        </span>
                        <span className="mt-0.5 block text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                          {c.note}
                        </span>
                      </span>
                      <ArrowRight
                        className="mt-1 w-4 h-4 shrink-0 text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--primary))]"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[0.9375rem] text-[hsl(var(--muted-foreground))]">
          Planning a whole department?{' '}
          <Link
            href={PRODUCT_EXTRA_LINKS[0].href}
            className="font-semibold text-[hsl(var(--primary))] underline underline-offset-4"
          >
            See complete setups by department
          </Link>
          {' '}or{' '}
          <Link
            href={PRODUCT_EXTRA_LINKS[1].href}
            className="font-semibold text-[hsl(var(--primary))] underline underline-offset-4"
          >
            find spare parts
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
