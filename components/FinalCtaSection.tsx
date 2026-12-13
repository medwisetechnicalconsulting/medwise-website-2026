import Link from 'next/link';
import { Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/seo/schema';
import PhotoBackdrop from '@/components/PhotoBackdrop';

export default function FinalCtaSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[hsl(var(--foreground))] text-white py-16 sm:py-20">
      <PhotoBackdrop src="/images/backgrounds/hospital-ward.jpg" position="center 60%" tint={0.85} />
      <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        <div className="lg:col-span-7">
          {/* Short rule in the logo red, the same mark as the header and footer lines */}
          <span className="mb-6 block h-[3px] w-12 bg-[hsl(var(--accent))]" aria-hidden="true" />
          <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl text-white">
            Planning a new clinic, lab or ward?
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-white/80 max-w-xl">
            Tell us what you are setting up and we will send a quotation with equipment matched to your
            workload and budget, not to one brand.
          </p>
          <p className="mt-6 text-sm text-white/70">
            4-hour average emergency response · Certified calibration · 10-year support commitment
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
          <Link href="/contact" className="btn-pill-ghost">
            Request a free quote
          </Link>
          <a
            href={`tel:${SITE_CONFIG.telephone}`}
            className="btn-outline-light"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            {SITE_CONFIG.telephone}
          </a>
        </div>
      </div>
    </section>
  );
}
