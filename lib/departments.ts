import { DENTAL_CATALOG, getDentalWhatsAppUrl, type DentalProduct } from '@/lib/dental';
import { MATERNITY_CATALOG, getMaternityWhatsAppUrl } from '@/lib/maternity';
import { THEATRE_CATALOG, getTheatreWhatsAppUrl } from '@/lib/theater';
import { ICU_CATALOG, getIcuWhatsAppUrl } from '@/lib/icu';
import { HOSPITAL_FURNITURE_CATALOG, getHospitalFurnitureWhatsAppUrl } from '@/lib/hospitalfuniture';

// All department catalogs share the same product shape.
export type DepartmentProduct = Omit<DentalProduct, 'department'> & { department: string };

export const SOLUTIONS_PATH = '/products/solutions-by-department';

export interface Department {
  /** URL segment: the page lives at /products/<slug>. Matches its slug in lib/categories.ts. */
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  /** Section on the solutions-by-department page to send visitors to while the catalog is empty. */
  solutionsAnchor: string;
  products: DepartmentProduct[];
  whatsAppUrl: (product: DepartmentProduct) => string;
}

// To publish a department page, add products to its catalog in lib/<department>.ts.
// Until a catalog has products, /products/<slug> redirects to the solutions-by-department page.
export const DEPARTMENTS: Department[] = [
  {
    slug: 'dental',
    name: 'Dental',
    title: 'Dental Equipment & Prices in Kenya',
    description:
      'Dental chairs, compressors, intraoral X-ray, scalers and curing lights for dental clinics in Kenya, with prices, installation and servicing.',
    intro:
      'Equipment for a dental operatory: chair units, compressors, imaging and hand instruments, supplied, installed and serviced by our engineers.',
    solutionsAnchor: 'dental',
    products: DENTAL_CATALOG,
    whatsAppUrl: (product) => getDentalWhatsAppUrl(product),
  },
  {
    slug: 'maternal-newborn',
    name: 'Maternal and newborn',
    title: 'Maternity, Delivery & Newborn Equipment Kenya',
    description:
      'Delivery beds, fetal monitors, infant warmers, NICU and resuscitation equipment for maternity units in Kenya, with prices and installation.',
    intro:
      'Equipment for maternity wards, delivery rooms and newborn units: delivery beds, fetal monitoring, newborn care and resuscitation.',
    solutionsAnchor: 'maternity',
    products: MATERNITY_CATALOG,
    whatsAppUrl: (product) => getMaternityWhatsAppUrl(product),
  },
  {
    slug: 'theatre-surgical',
    name: 'Theatre and surgical',
    title: 'Operating Theatre & Surgical Equipment Kenya',
    description:
      'Operating tables, theatre lights, anaesthesia machines, diathermy, surgical instruments and suction machines in Kenya, with prices and installation.',
    intro:
      'Equipment for operating theatres and procedure rooms: tables, lights, anaesthesia, diathermy, instruments and suction.',
    solutionsAnchor: 'theatre',
    products: THEATRE_CATALOG,
    whatsAppUrl: (product) => getTheatreWhatsAppUrl(product),
  },
  {
    slug: 'icu-critical-care',
    name: 'ICU and critical care',
    title: 'ICU & Critical Care Equipment Kenya',
    description:
      'Patient monitors, ICU ventilators, infusion and syringe pumps and defibrillators for ICU and HDU in Kenya, with prices and installation.',
    intro:
      'Equipment for ICU and HDU beds: patient monitoring, ventilation, infusion and resuscitation.',
    solutionsAnchor: 'icu',
    products: ICU_CATALOG,
    whatsAppUrl: (product) => getIcuWhatsAppUrl(product),
  },
  {
    slug: 'hospital-furniture',
    name: 'Hospital furniture and beds',
    title: 'Hospital Beds & Furniture Prices in Kenya',
    description:
      'Hospital beds, examination couches, bedside lockers, trolleys and ward furniture in Kenya, with prices and delivery.',
    intro: 'Beds, couches, trolleys and ward furniture for hospitals and clinics.',
    solutionsAnchor: '',
    products: HOSPITAL_FURNITURE_CATALOG,
    whatsAppUrl: (product) => getHospitalFurnitureWhatsAppUrl(product),
  },
];

export function getDepartment(slug: string): Department {
  const department = DEPARTMENTS.find((d) => d.slug === slug);
  if (!department) throw new Error(`Unknown department: ${slug}`);
  return department;
}

/** Departments that have products and therefore a live page. */
export function getLiveDepartments(): Department[] {
  return DEPARTMENTS.filter((d) => d.products.length > 0);
}

/** Where to link for a department: its own page once it has products, otherwise its solutions section (or /products). */
export function getDepartmentHref(slug: string): string {
  const department = DEPARTMENTS.find((d) => d.slug === slug);
  if (department && department.products.length > 0) return `/products/${department.slug}`;
  return department?.solutionsAnchor ? `${SOLUTIONS_PATH}#${department.solutionsAnchor}` : '/products';
}
