import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface ServiceItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const SERVICES: ServiceItem[] = [
  {
    slug: 'pre-purchase-consulting',
    title: 'Pre-purchase technical consulting',
    description: 'Workload evaluation, technical specification drafting, and site readiness audits matched to your clinical throughput.',
    image: '/images/services/pre-purchase-consulting.jpg',
    alt: 'Official opening of a new dispensary laboratory equipped with Medwise support',
  },
  {
    slug: 'sourcing-medical-equipment',
    title: 'Equipment sourcing and supply',
    description: 'Procurement of verified diagnostic and therapeutic equipment across imaging, laboratory, ICU and theatre.',
    image: '/images/gallery/polani-2.jpeg',
    alt: 'Hematology analyzer and microscopes supplied to Polani Medical Centre',
  },
  {
    slug: 'installation-user-training',
    title: 'Installation and calibration',
    description: 'Electrical and mechanical setup, then calibration with a traceable certificate.',
    image: '/images/gallery/narok-3.jpeg',
    alt: 'URIT CA-200 chemistry analyzer installed in a hospital laboratory in Narok',
  },
  {
    slug: 'installation-user-training',
    title: 'Staff training',
    description: 'Hands-on training for technologists and clinical staff on operation, quality control and daily upkeep.',
    image: '/images/gallery/narok-4.jpeg',
    alt: 'Laboratory staff being trained on a chemistry analyzer in Narok',
  },
  {
    slug: 'preventive-maintenance-service-contracts',
    title: 'Preventive maintenance contracts',
    description: 'Scheduled maintenance, fluidic line flushing, optical alignment and genuine manufacturer parts.',
    image: '/images/gallery/unam-2.jpeg',
    alt: 'Hematology analyzer opened for preventive maintenance',
  },
  {
    slug: 'medical-equipment-repair',
    title: 'Breakdown and board repair',
    description: 'PCB board repairs and pump troubleshooting, with a 4-hour average emergency response.',
    image: '/images/gallery/lukanji-2.jpeg',
    alt: 'Biomedical technician repairing analyzer valves and the motor drive mechanism',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-[hsl(var(--muted))] py-16 sm:py-20 lg:py-24">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">
              Medical equipment services
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
              From choosing a machine to keeping it running: one team of biomedical engineers for the
              whole life of your equipment.
            </p>
          </div>
          <Link href="/services" className="btn-pill-secondary self-start md:self-auto">
            All services
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service) => (
            <Link
              key={service.title}
              href={`/services/${service.slug}`}
              className="service-card group flex flex-col bg-white rounded-lg overflow-hidden border border-[hsl(var(--border))]"
            >
              <div className="relative aspect-[16/10] bg-slate-100">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-semibold text-lg leading-snug group-hover:text-[hsl(var(--primary))]">
                  {service.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
                  {service.description}
                </p>
                <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[hsl(var(--primary))]">
                  Learn more
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
