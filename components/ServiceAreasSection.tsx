import PhotoBackdrop from '@/components/PhotoBackdrop';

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
    <section className="relative isolate overflow-hidden bg-[hsl(var(--foreground))] text-white py-16 sm:py-20 lg:py-24">
      <PhotoBackdrop src="/images/backgrounds/nurse-ward.jpg" position="center 30%" tint={0.84} />
      <div className="container-site">
        <div className="max-w-3xl">
          <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl text-white">Where we work</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-white/80">
            Our engineers are based in Kisumu and Nairobi and travel across Kenya to install, calibrate
            and service equipment. If your county is not listed, contact us anyway.
          </p>

          <ul className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 text-[0.9375rem]">
            {AREAS.map((area) => (
              <li key={area} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--accent))]" aria-hidden="true" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
