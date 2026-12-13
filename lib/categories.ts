import { PRODUCTS_CATALOG } from '@/lib/products';
import { CONSUMABLES_CATALOG } from '@/lib/consumables';
import { DEPARTMENTS } from '@/lib/departments';

// The product catalogue is organised the way buyers search: by product type,
// in four groups. A category only appears in the menu, on /products and in the
// sitemap once it has products. To launch one, give it products (and a page at
// /products/<slug>); until then it stays hidden so the site never shows empty pages.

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
  },
  {
    slug: 'lab-consumables',
    name: 'Lab consumables and reagents',
    note: 'Rapid test kits, blood collection tubes, stains and plasticware',
    group: 'diagnostics',
    productCount: CONSUMABLES_CATALOG.length,
  },
  {
    slug: 'imaging-radiology',
    name: 'Imaging and radiology',
    note: 'X-ray, ultrasound and radiation protection',
    group: 'diagnostics',
    productCount: 0,
  },
  {
    slug: 'clinic-diagnostics',
    name: 'Clinic diagnostics and scales',
    note: 'BP machines, ECG, diagnostic sets and weighing scales',
    group: 'diagnostics',
    productCount: 0,
  },

  // Departments
  {
    slug: 'theatre-surgical',
    name: 'Theatre and surgical',
    note: 'Operating tables, theatre lights, anaesthesia, instruments and suction',
    group: 'departments',
    productCount: departmentCount('theatre-surgical'),
  },
  {
    slug: 'icu-critical-care',
    name: 'ICU and critical care',
    note: 'Patient monitors, ventilators, infusion pumps and defibrillators',
    group: 'departments',
    productCount: departmentCount('icu-critical-care'),
  },
  {
    slug: 'emergency-ambulance',
    name: 'Emergency and ambulance',
    note: 'Stretchers, resuscitation, first aid and ambulance fit-out',
    group: 'departments',
    productCount: 0,
  },
  {
    slug: 'maternal-newborn',
    name: 'Maternal and newborn',
    note: 'Delivery beds, fetal monitors, infant warmers and NICU',
    group: 'departments',
    productCount: departmentCount('maternal-newborn'),
  },
  {
    slug: 'dental',
    name: 'Dental',
    note: 'Dental chairs, compressors, dental X-ray and handpieces',
    group: 'departments',
    productCount: departmentCount('dental'),
  },
  {
    slug: 'renal-dialysis',
    name: 'Renal care and dialysis',
    note: 'Dialysis machines, water treatment and dialysis chairs',
    group: 'departments',
    productCount: 0,
  },

  // Infrastructure
  {
    slug: 'hospital-furniture',
    name: 'Hospital furniture and beds',
    note: 'Hospital beds, couches, trolleys, lockers and ward furniture',
    group: 'infrastructure',
    productCount: departmentCount('hospital-furniture'),
  },
  {
    slug: 'sterilization',
    name: 'Sterilization and infection control',
    note: 'Autoclaves, sterilizers and disinfection equipment',
    group: 'infrastructure',
    productCount: 0,
  },
  {
    slug: 'medical-gases-oxygen',
    name: 'Medical gases and oxygen therapy',
    note: 'Oxygen concentrators, cylinders, regulators and flowmeters',
    group: 'infrastructure',
    productCount: 0,
  },
  {
    slug: 'cold-chain',
    name: 'Cold chain',
    note: 'Vaccine and blood bank refrigerators and laboratory freezers',
    group: 'infrastructure',
    productCount: 0,
  },

  // Care and supplies
  {
    slug: 'orthopaedics-home-care',
    name: 'Orthopaedics, physiotherapy and home care',
    note: 'Supports, mobility aids, physiotherapy and home care equipment',
    group: 'care',
    productCount: 0,
  },
  {
    slug: 'medical-consumables',
    name: 'Medical consumables',
    note: 'Gloves, syringes, cannulas, dressings and ward supplies',
    group: 'care',
    productCount: 0,
  },
];

/** Categories that have products and therefore a live page. */
export function getLiveCategories(): CatalogCategory[] {
  return CATALOG_CATEGORIES.filter((c) => c.productCount > 0);
}

export interface CategoryGroupLinks {
  id: CategoryGroupId;
  name: string;
  categories: { href: string; name: string; note: string; productCount: number }[];
}

/** Live categories by group, without empty groups. Plain data, so it can be passed to client components. */
export function getLiveCategoryGroups(): CategoryGroupLinks[] {
  const live = getLiveCategories();
  return CATEGORY_GROUPS.map((group) => ({
    ...group,
    categories: live
      .filter((c) => c.group === group.id)
      .map((c) => ({ href: `/products/${c.slug}`, name: c.name, note: c.note, productCount: c.productCount })),
  })).filter((group) => group.categories.length > 0);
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
