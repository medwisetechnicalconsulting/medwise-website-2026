import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG, getBreadcrumbSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Medical Equipment Spare Parts & Accessories Kenya',
  description:
    'Analyzer valves, pumps and cuvettes, autoclave gaskets, patient monitor probes and stands, dialysis bloodlines, OT consumables and biosafety UV lamps. Stocked in Kenya, with fitting by our engineers.',
  alternates: { canonical: '/products/spare-parts' },
  openGraph: {
    title: 'Medical Equipment Spare Parts & Accessories in Kenya',
    description:
      'Analyzer, autoclave, patient monitor, dialysis and OT spare parts, stocked in Kenya with fitting by our engineers.',
    url: `${SITE_CONFIG.url}/products/spare-parts`,
    siteName: SITE_CONFIG.name,
    images: [{ url: SITE_CONFIG.ogImage }],
  },
};

const sparePartsCategories = [
  {
    id: 'analyzer-components-cuvettes',
    title: 'Analyzer Spare Parts, Cuvettes & Sample Cups',
    image: '/images/products/analyzer-parts-cuvettes.jpg',
    imageAlt: 'Clinical analyzer spare parts, valves, lamps and reaction cuvettes',
    description: 'Genuine OEM and compatible fluidic components, optical lamps, reaction vessels, and sample cups for clinical analyzers.',
    items: [
      'Solenoid Valves & Fluidic Valve Blocks',
      'Peristaltic & Syringe Liquid Pumps',
      'Mainboard & Power Supply (PSU) Repair/Replacement',
      'High-Precision Fluidic Tubing & Manifolds',
      'Biochemistry Halogen Lamps & Photometer Filters',
      'Sample & Reagent Aspiration Probes',
      'Reaction Cuvettes (Disposable & Reusable Quartz/Plastic)',
      'Sample Cups & Micro-Tubes (Conical, Flat-Bottom, Hita-type, Cup-in-Cup)',
    ],
  },
  {
    id: 'patient-monitoring-stands',
    title: 'Patient Monitoring Accessories, Probes & Rolling Stands',
    image: '/images/products/patient-monitor-probes-stands.jpg',
    imageAlt: 'Patient monitor SpO2 sensors, ECG leads, NIBP cuffs, and rolling stands',
    description: 'High-durability sensors, leads, cuffs, and heavy-duty mounting/rolling stands compatible with major monitor brands.',
    items: [
      'Reusable & Disposable SpO2 Sensors (Adult, Pediatric, Neonatal)',
      '3-Lead & 5-Lead ECG Trunk Cables & Leadwires',
      'NIBP Cuffs (Infant to Thigh) & Air Connection Hoses',
      'Skin & Rectal Temperature Probes',
      'Galvanic & Paramagnetic Oxygen Sensors (FiO2 Cells)',
      'Height-Adjustable Mobile Rolling Stands for Patient Monitors',
      'Heavy-Duty Trolley Stands for Ultrasound Machines & ECG Units',
    ],
  },
  {
    id: 'autoclave-sterilization-parts',
    title: 'Autoclave & Sterilizer Spare Parts',
    image: '/images/products/autoclave-heating-elements-gaskets.jpg',
    imageAlt: 'Autoclave immersion heating elements, silicone door gaskets, and safety valves',
    description: 'Heavy-duty replacement elements, sealing gaskets, and safety valves for vertical, tabletop, and horizontal steam autoclaves.',
    items: [
      'High-Wattage Electric Heating Elements (Immersion Type)',
      'Heat-Resistant Silicone & Rubber Door Gaskets/Seals',
      'Safety Release Valves & Pressure Relief Valves',
      'Solenoid Valves for Steam & Water Release',
      'Pressure Gauges & Temperature Controllers/Sensors (PT100)',
      'Water Level Sensors & Heating Element Protection Switches',
    ],
  },
  {
    id: 'dialysis-consumables',
    title: 'Universal Dialysis Consumables & Blood Lines',
    image: '/images/products/dialysis-bloodlines-dialyzers.jpg',
    imageAlt: 'Hemodialysis arterial and venous blood lines, dialyzers, and fistula needles',
    description: 'Universal medical-grade consumables and accessories for renal care and hemodialysis units.',
    items: [
      'Universal Hemodialysis Blood Tubing Lines (Arterial & Venous Sets)',
      'High-Flux & Low-Flux Hollow-Fiber Dialyzers',
      'AV Fistula Needles (Arterial & Venous with Safety Clip)',
      'Acid Concentrate & Bicarbonate Cartridges/Powder',
      'Disinfection & Citric Acid Cleaning Solutions',
      'Central Venous Hemodialysis Catheters (Temporary & Permcath)',
    ],
  },
  {
    id: 'anaesthesia-respiratory',
    title: 'Anaesthesia, Respiratory & OT Consumables',
    image: '/images/products/anaesthesia-breathing-circuits-diathermy.jpg',
    imageAlt: 'Anaesthesia breathing circuits, face masks, and diathermy monopolar pencils',
    description: 'Breathing circuits, face masks, and monopolar/bipolar accessories for OT workstations and ICU ventilators.',
    items: [
      'Reusable & Disposable Breathing Circuits (Adult & Pediatric)',
      'Ventilator & Anaesthesia HME Filters & Catheter Mounts',
      'Oxygen Face Masks, Venturi Masks & Nasal Cannulas',
      'Silicon Resuscitator Bags (Ambu Bags) & Anaesthesia Masks',
      'Monopolar Cautery Pencils (Button & Foot-switch operated)',
      'Patient Return Plates / Neutral Electrodes (Disposable & Reusable Silicon)',
    ],
  },
  {
    id: 'lab-safety-uv-lamps',
    title: 'Biosafety Cabinet UV Lamps & Cleanroom Spares',
    image: '/images/products/biosafety-cabinet-uv-lamps.jpg',
    imageAlt: 'Germicidal UV-C lamps and HEPA filters for biosafety cabinets',
    description: 'Germicidal replacement lamps, HEPA filters, and maintenance accessories for Laminar Flow and Biosafety Cabinets.',
    items: [
      'Germicidal UV-C Replacement Lamps (T5/T8 - 15W, 30W, 36W)',
      'Main H14 HEPA Filters & Exhaust Pre-Filters',
      'Differential Pressure Gauges (Dwyer Magnehelic)',
      'Blower Motors & Speed Controllers',
    ],
  },
];

export default function SparePartsPage() {
  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: 'Spare Parts & Accessories', url: '/products/spare-parts' },
  ]);
  const wa = (text: string) => `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <PageHeader
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: 'Spare parts and accessories' }]}
        title="Medical equipment spare parts and accessories in Kenya"
        intro="Analyzer valves, autoclave gaskets, dialysis bloodlines, monitor stands, biosafety cabinet UV lamps and patient monitor probes, sourced and fitted by our engineers to keep your equipment running."
      />

      <section className="bg-white py-10 sm:py-14">
        <div className="container-site grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sparePartsCategories.map((category) => (
            <article key={category.id} className="flex flex-col overflow-hidden rounded-lg border border-[hsl(var(--border))] bg-white">
              <div className="relative aspect-[16/10] w-full bg-slate-100">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h2 className="font-semibold text-lg leading-snug">{category.title}</h2>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">{category.description}</p>
                <ul className="mt-4 space-y-1.5 border-t border-[hsl(var(--border))] pt-4 text-[0.9375rem]">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--primary))]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-5">
                  <a
                    href={wa(`Hello Medwise, I would like a quotation for: ${category.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full"
                  >
                    Ask for a quote on WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="container-site">
          <div className="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6 border-t border-[hsl(var(--border))] pt-8">
            <div className="max-w-2xl">
              <h2 className="font-semibold text-xl">Looking for a part that is not listed?</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
                Our engineers source hard-to-find circuit boards, optical assemblies, sensor probes and autoclave heating
                elements. Send us the equipment model and the part you need.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={wa('Hello Medwise, I am looking for a medical equipment spare part:')} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                Ask on WhatsApp
              </a>
              <Link href="/services/medical-equipment-repair" className="btn-pill-secondary">
                Repair service
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
