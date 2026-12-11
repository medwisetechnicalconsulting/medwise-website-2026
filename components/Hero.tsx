import Link from 'next/link';
import Image from 'next/image';

// Confirmed figures only (see the claims list in the project notes).
const STATS = [
  { value: '150+', label: 'facilities equipped' },
  { value: '10+ years', label: 'in clinical engineering' },
  { value: '4 hours', label: 'average emergency response' },
];

export default function Hero() {
  return (
    <section className="bg-white border-b border-[hsl(var(--border))]">
      <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center py-12 sm:py-16 lg:py-20">
        <div className="lg:col-span-6">
          <p className="eyebrow">Independent biomedical engineers in Kisumu and Nairobi</p>

          <h1 className="mt-4 font-bold tracking-tight leading-[1.08] text-[2.25rem] sm:text-5xl lg:text-[3.5rem]">
            Medical equipment for Kenyan hospitals and clinics
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-[hsl(var(--muted-foreground))] max-w-[34rem]">
            We help you choose the right equipment for your workload, then install, calibrate and
            maintain it, with traceable calibration certificates and 10-year support on what we supply.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href="/contact" className="btn-pill-primary">
              Get a free quote
            </Link>
            <Link href="/services" className="btn-pill-secondary">
              See our services
            </Link>
          </div>

          <dl className="mt-10 pt-8 border-t border-[hsl(var(--border))] grid grid-cols-3 gap-4 sm:gap-8 max-w-[34rem]">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-xl sm:text-3xl font-bold tracking-tight text-[hsl(var(--foreground))]">
                    {s.value}
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-[hsl(var(--muted-foreground))]">
                    {s.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="lg:col-span-6">
          <div className="relative aspect-[4/3] lg:aspect-[5/6] w-full overflow-hidden rounded-lg bg-slate-100">
            <Image
              src="/images/gallery/narok-2.jpeg"
              alt="Laboratory staff training on a newly installed chemistry analyzer at a hospital in Narok"
              fill
              priority
              quality={85}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[30%_center]"
            />
          </div>
          <figcaption className="mt-3 text-sm text-[hsl(var(--muted-foreground))]">
            Operator training after a chemistry analyzer installation in Narok.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
