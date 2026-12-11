import Link from 'next/link';
import type { ReactNode } from 'react';

export interface Crumb {
  name: string;
  href?: string;
}

// Shared top section for inner pages: breadcrumbs, one H1 and an intro.
export default function PageHeader({
  crumbs,
  title,
  intro,
  children,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-[hsl(var(--muted))] border-b border-[hsl(var(--border))]">
      <div className="container-site py-10 sm:py-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[hsl(var(--muted-foreground))]">
            {crumbs.map((c, i) => (
              <li key={c.name} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {c.href ? (
                  <Link href={c.href} className="hover:text-[hsl(var(--primary))] underline-offset-4 hover:underline">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-[hsl(var(--foreground))]">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-5 max-w-4xl font-bold tracking-tight leading-[1.1] text-3xl sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
