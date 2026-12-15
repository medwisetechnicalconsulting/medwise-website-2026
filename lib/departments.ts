import { MATERNITY_CATALOG, getMaternityWhatsAppUrl } from '@/lib/maternity';
import { THEATRE_CATALOG, getTheatreWhatsAppUrl } from '@/lib/theater';
import { ICU_CATALOG, getIcuWhatsAppUrl } from '@/lib/icu';

// All department catalogs share the same product shape.
export interface DepartmentProduct {
  id: string;
  name: string;
  unit?: string;
  department: string;
  tagline: string;
  badge: string;
  image: string;
  description: string;
  highlights: string[];
  keySpecs: { label: string; value: string }[];
  price: number | null;
  priceFormatted: string;
  warranty?: string;
  deliveryTime: string;
}

export interface Department {
  /** Matches the category slug in lib/categories.ts; the page lives at /products/<slug>. */
  slug: string;
  products: DepartmentProduct[];
  whatsAppUrl: (product: DepartmentProduct) => string;
}

// Category pages with their own product catalog in lib/<department>.ts.
// Page titles, intros and descriptions come from lib/categories.ts.
export const DEPARTMENTS: Department[] = [
  { slug: 'maternal-newborn', products: MATERNITY_CATALOG, whatsAppUrl: (p) => getMaternityWhatsAppUrl(p) },
  { slug: 'theatre-surgical', products: THEATRE_CATALOG, whatsAppUrl: (p) => getTheatreWhatsAppUrl(p) },
  { slug: 'icu-critical-care', products: ICU_CATALOG, whatsAppUrl: (p) => getIcuWhatsAppUrl(p) },
];

export function getDepartment(slug: string): Department {
  const department = DEPARTMENTS.find((d) => d.slug === slug);
  if (!department) throw new Error(`Unknown department: ${slug}`);
  return department;
}
