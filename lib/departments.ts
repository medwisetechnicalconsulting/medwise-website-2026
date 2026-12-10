import { DENTAL_CATALOG, getDentalWhatsAppUrl, type DentalProduct } from '@/lib/dental';
import { MATERNITY_CATALOG, getMaternityWhatsAppUrl } from '@/lib/maternity';
import { THEATER_ICU_CATALOG, getTheaterIcuWhatsAppUrl } from '@/lib/theater';
import { HOSPITAL_FURNITURE_CATALOG, getHospitalFurnitureWhatsAppUrl } from '@/lib/hospitalfuniture';

// All four department catalogs share the same product shape.
export type DepartmentProduct = Omit<DentalProduct, 'department'> & { department: string };

export interface Department {
  /** URL segment: the page lives at /products/<slug>. */
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  /** Section on /products/others to send visitors to while the catalog is empty. */
  othersAnchor: string;
  products: DepartmentProduct[];
  whatsAppUrl: (product: DepartmentProduct) => string;
}

// To publish a department page, add products to its catalog in lib/<department>.ts.
// Until a catalog has products, /products/<slug> redirects to /products/others.
export const DEPARTMENTS: Department[] = [
  {
    slug: 'dental',
    name: 'Dental Equipment',
    title: 'Dental Equipment & Prices in Kenya',
    description:
      'Dental chairs, compressors, intraoral X-ray, scalers and curing lights for dental clinics in Kenya, with prices, installation and servicing.',
    intro:
      'Equipment for a dental operatory: chair units, compressors, imaging and hand instruments, supplied, installed and serviced by our engineers.',
    othersAnchor: 'dental',
    products: DENTAL_CATALOG,
    whatsAppUrl: (product) => getDentalWhatsAppUrl(product),
  },
  {
    slug: 'maternity',
    name: 'Maternity Equipment',
    title: 'Maternity & Delivery Room Equipment Kenya',
    description:
      'Delivery beds, fetal monitors, infant warmers and resuscitation equipment for maternity units in Kenya, with prices and installation.',
    intro:
      'Equipment for maternity wards and delivery rooms: delivery beds, fetal monitoring, newborn care and resuscitation.',
    othersAnchor: 'maternity',
    products: MATERNITY_CATALOG,
    whatsAppUrl: (product) => getMaternityWhatsAppUrl(product),
  },
  {
    slug: 'theater-and-icu',
    name: 'Theatre & ICU Equipment',
    title: 'Operating Theatre & ICU Equipment Kenya',
    description:
      'Operating tables, theatre lights, anaesthesia machines, patient monitors and ICU equipment in Kenya, with prices and installation.',
    intro:
      'Equipment for operating theatres, ICU and HDU: tables, lights, anaesthesia, monitoring and ventilation.',
    othersAnchor: 'theatre',
    products: THEATER_ICU_CATALOG as DepartmentProduct[],
    whatsAppUrl: (product) =>
      getTheaterIcuWhatsAppUrl(product as (typeof THEATER_ICU_CATALOG)[number]),
  },
  {
    slug: 'hospital-furniture',
    name: 'Hospital Furniture',
    title: 'Hospital Beds & Furniture Prices in Kenya',
    description:
      'Hospital beds, examination couches, bedside lockers, trolleys and ward furniture in Kenya, with prices and delivery.',
    intro: 'Beds, couches, trolleys and ward furniture for hospitals and clinics.',
    othersAnchor: '',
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

/** Where to link for a department: its own page once it has products, otherwise /products/others. */
export function getDepartmentHref(slug: string): string {
  const department = DEPARTMENTS.find((d) => d.slug === slug);
  if (department && department.products.length > 0) return `/products/${department.slug}`;
  return department?.othersAnchor ? `/products/others#${department.othersAnchor}` : '/products/others';
}
