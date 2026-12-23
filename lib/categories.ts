import { PRODUCTS_CATALOG } from '@/lib/products';
import { ORTHO_CATALOG } from '@/lib/orthopaedics';
import { FURNITURE_CATALOG } from '@/lib/hospital-furniture';
import { DENTAL_CATALOG } from '@/lib/dental';
import { MATERNITY_CATALOG } from '@/lib/maternity';
import { THEATRE_CATALOG } from '@/lib/theatre';
import { CONSUMABLES_CATALOG } from '@/lib/consumables';
import { DEPARTMENTS } from '@/lib/departments';

// The full product range, organised the way buyers search: by product type, in
// four groups. Every category has a page at /products/<slug> and is shown in the
// menu, the footer, /products and the sitemap. A category with products lists
// them; one without products yet shows what we supply and asks for a quote
// (components/CategoryShowcase.tsx).

export type CategoryGroupId = 'diagnostics' | 'departments' | 'infrastructure' | 'care';

export const CATEGORY_GROUPS: { id: CategoryGroupId; name: string }[] = [
  { id: 'diagnostics', name: 'Diagnostics' },
  { id: 'departments', name: 'Departments' },
  { id: 'infrastructure', name: 'Infrastructure' },
  { id: 'care', name: 'Care and supplies' },
];

export interface CatalogCategory {
  /** URL segment: the category page lives at /products/<slug>. */
  slug: string;
  name: string;
  /** One line under the name in the menu and on /products. */
  note: string;
  group: CategoryGroupId;
  productCount: number;
  /** Page title and meta description (≤160 characters). */
  title: string;
  description: string;
  /** Opening paragraph under the H1. */
  intro: string;
  /** Equipment we supply in this category, shown while it has no product listings. */
  items: string[];
  /** Related buying guides on the blog. */
  guides: { slug: string; label: string }[];
}

const departmentCount = (slug: string) => DEPARTMENTS.find((d) => d.slug === slug)?.products.length ?? 0;

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  // Diagnostics
  {
    slug: 'laboratory-equipment',
    name: 'Laboratory equipment',
    note: 'Hematology, biochemistry, immunoassay analyzers and microscopes',
    group: 'diagnostics',
    productCount: PRODUCTS_CATALOG.length,
    title: 'Laboratory Equipment Prices in Kenya',
    description: 'Hematology, biochemistry and immunoassay analyzers, microscopes and lab equipment in Kenya, with prices in KSh.',
    intro: 'Analyzers, microscopes and bench equipment for clinical laboratories.',
    items: [],
    guides: [],
  },
  {
    slug: 'lab-consumables',
    name: 'Lab consumables and reagents',
    note: 'Rapid test kits, blood collection tubes, stains and plasticware',
    group: 'diagnostics',
    productCount: CONSUMABLES_CATALOG.length,
    title: 'Laboratory Consumables & Reagents Kenya',
    description: 'Rapid test kits, blood collection tubes, stains and lab plasticware in Kenya.',
    intro: 'Test kits, reagents and supplies for clinical laboratories.',
    items: [],
    guides: [],
  },
  {
    slug: 'imaging-radiology',
    name: 'Imaging and radiology',
    note: 'X-ray, ultrasound and radiation protection',
    group: 'diagnostics',
    productCount: 0,
    title: 'X-Ray, Ultrasound & Imaging Equipment Kenya',
    description:
      'Digital and mobile X-ray, ultrasound machines and radiation protection for hospitals and clinics in Kenya. Advice, supply, installation and servicing.',
    intro:
      'Imaging equipment for clinics, hospitals and diagnostic centres. We help you size the room, the power supply and the workload before you buy, then install and service the machine.',
    items: [
      'Digital X-ray (DR) systems',
      'Mobile and portable X-ray units',
      'Ultrasound machines, portable and cart-based',
      'C-arm fluoroscopy units',
      'X-ray viewers and accessories',
      'Lead aprons, thyroid shields and radiation protection',
    ],
    guides: [{ slug: 'how-to-choose-an-x-ray-machine-for-a-clinic-in-kenya', label: 'How to choose an X-ray machine for a clinic' }],
  },
  {
    slug: 'clinic-diagnostics',
    name: 'Clinic diagnostics and scales',
    note: 'BP machines, ECG, diagnostic sets and weighing scales',
    group: 'diagnostics',
    productCount: 0,
    title: 'Clinic Diagnostic Equipment & Medical Scales Kenya',
    description:
      'BP machines, ECG machines, diagnostic sets, pulse oximeters, glucometers and medical scales for clinics in Kenya, with advice and supply.',
    intro: 'Everyday diagnostic equipment for consultation rooms, outpatient departments and triage.',
    items: [
      'Blood pressure machines, digital and aneroid',
      'Stethoscopes',
      'Diagnostic sets (otoscopes and ophthalmoscopes)',
      'ECG machines',
      'Pulse oximeters',
      'Glucometers and test strips',
      'Thermometers',
      'Adult, baby and height-measuring scales',
      'Examination lamps',
    ],
    guides: [
      { slug: 'consultation-room-equipment-list-kenya', label: 'Consultation room equipment list and prices' },
      { slug: 'triage-equipment-list-requirements-kenya', label: 'Triage area equipment list' },
      { slug: 'essential-clinic-setup-equipment-checklist-kenya', label: 'Equipment checklist for setting up a clinic' },
    ],
  },

  // Departments
  {
    slug: 'theatre-surgical',
    name: 'Theatre and surgical',
    note: 'Operating tables, theatre lights, anaesthesia, surgical sets and autoclaves',
    group: 'departments',
    productCount: THEATRE_CATALOG.length,
    title: 'Operating Theatre & Surgical Equipment Kenya',
    description:
      'Operating tables, theatre lights, anaesthesia machines, diathermy, surgical sets and autoclaves in Kenya, with prices in KSh and installation.',
    intro:
      'Equipment for operating theatres and procedure rooms. We plan the theatre layout with you, then supply, install and commission the equipment and train your team.',
    items: [
      'Operating tables, hydraulic and electric',
      'LED theatre lights, ceiling and mobile',
      'Anaesthesia machines',
      'Diathermy (electrosurgical) units',
      'Suction machines',
      'Surgical instrument sets',
      'Instrument trolleys and Mayo stands',
      'Theatre patient monitors',
    ],
    guides: [{ slug: 'theatre-equipment-list-requirements-kenya', label: 'Operating theatre equipment list and requirements' }],
  },
  {
    slug: 'icu-critical-care',
    name: 'ICU and critical care',
    note: 'Patient monitors, ventilators, infusion pumps and defibrillators',
    group: 'departments',
    productCount: departmentCount('icu-critical-care'),
    title: 'ICU & Critical Care Equipment Kenya',
    description:
      'Patient monitors, ICU ventilators, infusion and syringe pumps and defibrillators for ICU and HDU in Kenya, with installation and servicing.',
    intro: 'Equipment for ICU and HDU beds: monitoring, ventilation, infusion and resuscitation, installed and maintained by our engineers.',
    items: [
      'Multi-parameter patient monitors',
      'ICU ventilators, invasive and non-invasive',
      'CPAP machines',
      'Syringe and infusion pumps',
      'Defibrillators and AEDs',
      'ICU beds',
      'Crash carts',
    ],
    guides: [{ slug: 'hospital-department-equipment-list-price-kenya-2026', label: 'Hospital department equipment lists and setup costs' }],
  },
  {
    slug: 'emergency-ambulance',
    name: 'Emergency and ambulance',
    note: 'Stretchers, resuscitation, first aid and ambulance fit-out',
    group: 'departments',
    productCount: 0,
    title: 'Emergency, First Aid & Ambulance Equipment Kenya',
    description:
      'Stretchers, spine boards, resuscitators, portable suction, AEDs and first aid kits for emergency departments and ambulances in Kenya.',
    intro: 'Equipment for casualty departments, ambulances and first aid points.',
    items: [
      'Ambulance and scoop stretchers',
      'Spine boards and head immobilisers',
      'Manual resuscitators (bag-valve masks)',
      'Portable suction units',
      'AEDs',
      'Cervical collars and splints',
      'First aid kits',
      'Ambulance oxygen sets',
    ],
    guides: [{ slug: 'emergency-room-equipment-list-kenya', label: 'Emergency room equipment list and requirements' }],
  },
  {
    slug: 'maternal-newborn',
    name: 'Maternal and newborn',
    note: 'Delivery beds and sets, incubators, warmers and phototherapy',
    group: 'departments',
    productCount: MATERNITY_CATALOG.length,
    title: 'Maternity, Delivery & Newborn Equipment Kenya',
    description:
      'Delivery beds and sets, fetal dopplers, incubators, radiant warmers, resuscitaires, bubble CPAP and phototherapy for maternity and newborn units in Kenya.',
    intro: 'Equipment for maternity wards, delivery rooms and newborn units.',
    items: [
      'Delivery beds',
      'CTG fetal monitors',
      'Fetal dopplers',
      'Infant radiant warmers',
      'Baby incubators',
      'Phototherapy units',
      'Neonatal resuscitation equipment',
      'Vacuum extractors',
    ],
    guides: [
      { slug: 'delivery-room-equipment-list-kenya', label: 'Delivery room equipment list' },
      { slug: 'maternity-ward-equipment-list-kenya', label: 'Maternity ward equipment list' },
      { slug: 'nursery-equipment-list-kenya', label: 'Nursery and neonatal unit equipment list' },
    ],
  },
  {
    slug: 'dental',
    name: 'Dental',
    note: 'Dental chairs, compressors, dental X-ray and handpieces',
    group: 'departments',
    productCount: DENTAL_CATALOG.length,
    title: 'Dental Equipment & Prices in Kenya',
    description:
      'Dental chairs, compressors, intraoral X-ray, scalers, curing lights and autoclaves for dental clinics in Kenya, with installation and servicing.',
    intro: 'Equipment for a dental operatory, supplied, installed and serviced by our engineers.',
    items: [
      'Dental chair units',
      'Oil-free dental compressors',
      'Intraoral X-ray units and sensors',
      'Ultrasonic scalers',
      'LED curing lights',
      'High- and low-speed handpieces',
      'Dental autoclaves',
      'Apex locators and endodontic motors',
    ],
    guides: [{ slug: 'dental-equipment-list-kenya', label: 'Dental equipment list and setup cost' }],
  },
  {
    slug: 'renal-dialysis',
    name: 'Renal care and dialysis',
    note: 'Dialysis machines, water treatment and dialysis chairs',
    group: 'departments',
    productCount: 0,
    title: 'Dialysis Machines & Renal Equipment Kenya',
    description:
      'Haemodialysis machines, RO water treatment, dialysis chairs and dialysis consumables for renal units in Kenya, with planning and installation.',
    intro:
      'Equipment for renal units. A dialysis unit depends on its water treatment, so we plan the machines, the water plant and the room together.',
    items: [
      'Haemodialysis machines',
      'Reverse osmosis (RO) water treatment plants',
      'Dialysis chairs and beds',
      'Dialysers and bloodlines',
      'Dialysis concentrates',
    ],
    guides: [],
  },

  // Infrastructure
  {
    slug: 'hospital-furniture',
    name: 'Hospital furniture and beds',
    note: 'Hospital beds, couches, trolleys, lockers and ward furniture',
    group: 'infrastructure',
    productCount: FURNITURE_CATALOG.length,
    title: 'Hospital Beds & Furniture Prices in Kenya',
    description:
      'Hospital beds, examination couches, bedside lockers, trolleys, screens and ward furniture in Kenya, with prices and delivery.',
    intro: 'Beds, couches, trolleys and ward furniture for hospitals and clinics.',
    items: [
      'Hospital beds: manual, 2-function, 3-function and electric',
      'Examination couches',
      'Bedside lockers and overbed tables',
      'Patient trolleys',
      'Medicine and dressing trolleys',
      'IV stands',
      'Ward screens',
      'Waiting area seating',
    ],
    guides: [
      { slug: 'hospital-bed-kenya-price-guide', label: 'Hospital bed prices and types' },
      { slug: 'medical-ward-equipment-list-kenya', label: 'Medical ward equipment list' },
    ],
  },
  {
    slug: 'sterilization',
    name: 'Sterilization and infection control',
    note: 'Autoclaves, sterilizers and disinfection equipment',
    group: 'infrastructure',
    productCount: 0,
    title: 'Autoclaves & Sterilization Equipment Kenya',
    description:
      'Benchtop and vertical autoclaves, hot air ovens and sterilization supplies for hospitals, clinics and labs in Kenya, with installation and repair.',
    intro: 'Sterilization equipment for theatres, CSSDs, dental clinics and laboratories, installed and repaired by our engineers.',
    items: [
      'Benchtop autoclaves',
      'Vertical and horizontal autoclaves',
      'Class B dental autoclaves',
      'Hot air ovens',
      'UV sterilizer cabinets',
      'Sterilization pouches and indicator tape',
    ],
    guides: [{ slug: 'autoclave-repair-services-kenya', label: 'Autoclave repair: common faults and fixes' }],
  },
  {
    slug: 'medical-gases-oxygen',
    name: 'Medical gases and oxygen therapy',
    note: 'Oxygen concentrators, cylinders, regulators and flowmeters',
    group: 'infrastructure',
    productCount: 0,
    title: 'Oxygen Concentrators & Oxygen Therapy Kenya',
    description:
      'Oxygen concentrators, cylinders, regulators, flowmeters, humidifiers and nebulisers for hospitals, clinics and home care in Kenya.',
    intro: 'Oxygen therapy equipment for wards, clinics, ambulances and home care.',
    items: [
      'Oxygen concentrators',
      'Oxygen cylinders and trolleys',
      'Regulators and flowmeters',
      'Oxygen humidifiers',
      'Nasal cannulas and oxygen masks',
      'Nebulisers',
    ],
    guides: [],
  },
  {
    slug: 'cold-chain',
    name: 'Cold chain',
    note: 'Vaccine and blood bank refrigerators and laboratory freezers',
    group: 'infrastructure',
    productCount: 0,
    title: 'Vaccine Fridges, Blood Bank & Lab Freezers Kenya',
    description:
      'Vaccine refrigerators, blood bank refrigerators, pharmacy fridges and laboratory freezers in Kenya, with installation and servicing.',
    intro: 'Refrigeration for vaccines, blood, reagents and medicines, where a stable temperature matters.',
    items: [
      'Vaccine refrigerators',
      'Blood bank refrigerators',
      'Pharmacy and reagent refrigerators',
      'Laboratory freezers (-20 °C and -80 °C)',
      'Cold boxes and vaccine carriers',
      'Temperature data loggers',
    ],
    guides: [],
  },

  // Care and supplies
  {
    slug: 'orthopaedics-home-care',
    name: 'Orthopaedics, physiotherapy and home care',
    note: 'Supports, mobility aids, physiotherapy and home care equipment',
    group: 'care',
    productCount: ORTHO_CATALOG.length,
    title: 'Orthopaedic, Physiotherapy & Home Care Equipment Kenya',
    description:
      'Wheelchairs, walking aids, orthopaedic supports, physiotherapy equipment and home care beds in Kenya, for hospitals and patients at home.',
    intro: 'Mobility, rehabilitation and home care equipment for hospitals, physiotherapy clinics and patients at home.',
    items: [
      'Wheelchairs',
      'Walking frames, crutches and rollators',
      'Orthopaedic supports and braces',
      'Cervical collars',
      'Physiotherapy equipment (TENS and therapeutic ultrasound)',
      'Commodes and shower chairs',
      'Home care beds',
      'Pressure-relief air mattresses',
    ],
    guides: [],
  },
  {
    slug: 'medical-consumables',
    name: 'Medical consumables',
    note: 'Gloves, syringes, cannulas, dressings and ward supplies',
    group: 'care',
    productCount: 0,
    title: 'Medical Consumables & Hospital Supplies Kenya',
    description:
      'Gloves, syringes, IV cannulas, giving sets, dressings, sutures, catheters and PPE for hospitals and clinics in Kenya.',
    intro: 'Everyday ward and theatre supplies for hospitals and clinics.',
    items: [
      'Examination and surgical gloves',
      'Syringes and needles',
      'IV cannulas and giving sets',
      'Gauze, bandages and dressings',
      'Sutures',
      'Catheters and urine bags',
      'Face masks and PPE',
      'Cotton wool',
    ],
    guides: [],
  },
];

export function getCategory(slug: string): CatalogCategory {
  const category = CATALOG_CATEGORIES.find((c) => c.slug === slug);
  if (!category) throw new Error(`Unknown category: ${slug}`);
  return category;
}

export interface CategoryGroupLinks {
  id: CategoryGroupId;
  name: string;
  categories: { href: string; name: string; note: string; productCount: number }[];
}

/** Every category by group. Plain data, so it can be passed to client components. */
export function getCategoryGroups(): CategoryGroupLinks[] {
  return CATEGORY_GROUPS.map((group) => ({
    ...group,
    categories: CATALOG_CATEGORIES.filter((c) => c.group === group.id).map((c) => ({
      href: `/products/${c.slug}`,
      name: c.name,
      note: c.note,
      productCount: c.productCount,
    })),
  }));
}

/** Pages that sit beside the categories in the menu, the footer and /products. */
export const PRODUCT_EXTRA_LINKS = [
  {
    href: '/products/solutions-by-department',
    name: 'Solutions by department',
    note: 'Complete setups for dental, theatre, maternity and ICU',
  },
  {
    href: '/products/spare-parts',
    name: 'Spare parts and accessories',
    note: 'Valves, pumps, probes, gaskets and stands',
  },
];
