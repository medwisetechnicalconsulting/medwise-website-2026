import Image from 'next/image';

interface Brand {
  name: string;
  slug: string;
  image: string;
}

const BRANDS: Brand[] = [
  {
    name: 'Mindray',
    slug: 'mindray',
    image: '/images/brands/mindray.png',
  },
  {
    name: 'Dymind',
    slug: 'dymind',
    image: '/images/brands/dymind.png',
  },
  {
    name: 'Zybio',
    slug: 'zybio',
    image: '/images/brands/zybio.png',
  },
  {
    name: 'Urit',
    slug: 'urit',
    image: '/images/brands/urit.png',
  },
  {
    name: 'Dirui',
    slug: 'dirui',
    image: '/images/brands/dirui.png',
  },
  {
    name: 'Seamaty',
    slug: 'seamaty',
    image: '/images/brands/seamaty.png',
  },
  {
    name: 'Olympus',
    slug: 'olympus',
    image: '/images/brands/olympus.png',
  },
  {
    name: 'Sysmex',
    slug: 'sysmex',
    image: '/images/brands/sysmex.svg',
  },
  {
    name: 'Roche',
    slug: 'roche',
    image: '/images/brands/roche.png',
  },
  {
    name: 'Beckman Coulter',
    slug: 'beckman-coulter',
    image: '/images/brands/beckman-coulter.svg',
  },
  {
    name: 'BD',
    slug: 'bd',
    image: '/images/brands/bd.svg',
  },
  {
    name: 'Thermo Fisher',
    slug: 'thermo-fisher',
    image: '/images/brands/thermo-fisher.svg',
  },
  {
    name: 'bioMérieux',
    slug: 'biomerieux',
    image: '/images/brands/biomerieux.svg',
  },
  {
    name: 'Abbott',
    slug: 'abbott',
    image: '/images/brands/abbott.png',
  },
];

export default function BrandsSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-site">
        <div className="max-w-2xl">
          <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">
            Brands we install and service
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
            We install, repair and calibrate equipment from these manufacturers, and source from them.
            We are independent of all of them, so our advice is not tied to one brand.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 border-l border-t border-[hsl(var(--border))]">
          {BRANDS.map((brand) => (
            <li
              key={brand.slug}
              className="flex h-24 sm:h-28 items-center justify-center border-r border-b border-[hsl(var(--border))] p-5"
            >
              <div className="relative h-9 sm:h-10 w-full">
                <Image
                  src={brand.image}
                  alt={`${brand.name} logo`}
                  fill
                  sizes="160px"
                  className="object-contain"
                  unoptimized
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
