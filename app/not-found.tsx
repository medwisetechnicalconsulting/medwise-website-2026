import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-site max-w-2xl">
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-3 font-bold tracking-tight leading-tight text-3xl sm:text-4xl">
          We could not find that page
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
          The link may be old or mistyped. These pages are a good place to start.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link href="/" className="btn-pill-primary">Home page</Link>
          <Link href="/products" className="btn-pill-secondary">Equipment and prices</Link>
          <Link href="/contact" className="btn-pill-secondary">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
