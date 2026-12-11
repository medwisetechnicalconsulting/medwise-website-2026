import Image from 'next/image';

const AREAS = [
  'Kisumu (head office)',
  'Nairobi Metropolitan',
  'Eldoret and Uasin Gishu',
  'Nakuru and Rift Valley',
  'Sagana and Kirinyaga',
  'Kakamega',
  'Siaya',
  'Homa Bay',
  'Kisii',
  'Bungoma',
  'Kericho',
  'Nyeri and Central Kenya',
  'Machakos',
  'Mombasa and Coast',
  'Busia and Western',
  'Vihiga',
  'Embu and Eastern',
];

export default function ServiceAreasSection() {
  return (
    <section className="bg-[hsl(var(--muted))] py-16 sm:py-20 lg:py-24">
      <div className="container-site grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">Where we work</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
            Our engineers are based in Kisumu and Nairobi and travel across Kenya to install, calibrate
            and service equipment. If your county is not listed, contact us anyway.
          </p>

          <ul className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 text-[0.9375rem]">
            {AREAS.map((area) => (
              <li key={area} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--primary))]" aria-hidden="true" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-100">
          <Image
            src="/images/gallery/narok-1.jpeg"
            alt="URIT CA-200 chemistry analyzer and computer installed by Medwise engineers in Narok"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
