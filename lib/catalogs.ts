import { PRODUCTS_CATALOG, CATEGORIES_CONFIG, type Product, type ProductCategoryConfig } from '@/lib/products';
import { ORTHO_CATALOG, ORTHO_CATEGORIES_CONFIG } from '@/lib/orthopaedics';
import { FURNITURE_CATALOG, FURNITURE_CATEGORIES_CONFIG } from '@/lib/hospital-furniture';
import { DENTAL_CATALOG, DENTAL_CATEGORIES_CONFIG } from '@/lib/dental';
import { MATERNITY_CATALOG, MATERNITY_CATEGORIES_CONFIG } from '@/lib/maternity';
import { THEATRE_CATALOG, THEATRE_CATEGORIES_CONFIG } from '@/lib/theatre';

// Every product catalogue that has its own product pages at /products/<id>.
// Add a catalogue here and its products get pages, sitemap entries and breadcrumbs.

export interface ProductCatalog {
  /** Category slug, also the catalogue page path under /products. */
  slug: string;
  /** Breadcrumb and heading label. */
  label: string;
  products: Product[];
  categories: ProductCategoryConfig[];
  /** Shown under the specifications on each product page. */
  specsNote?: string;
}

export const PRODUCT_CATALOGS: ProductCatalog[] = [
  {
    slug: 'laboratory-equipment',
    label: 'Laboratory equipment',
    products: PRODUCTS_CATALOG,
    categories: CATEGORIES_CONFIG,
  },
  {
    slug: 'orthopaedics-home-care',
    label: 'Orthopaedics, physiotherapy and home care',
    products: ORTHO_CATALOG,
    categories: ORTHO_CATEGORIES_CONFIG,
    specsNote:
      'Typical specifications for this type of product. The exact model, sizes and ratings are confirmed with your quotation.',
  },
  {
    slug: 'dental',
    label: 'Dental',
    products: DENTAL_CATALOG,
    categories: DENTAL_CATEGORIES_CONFIG,
    specsNote:
      'Typical specifications for this type of product. The exact model and ratings are confirmed with your quotation.',
  },
  {
    slug: 'hospital-furniture',
    label: 'Hospital furniture and beds',
    products: FURNITURE_CATALOG,
    categories: FURNITURE_CATEGORIES_CONFIG,
    specsNote:
      'Typical specifications for this type of product. The exact model, sizes and ratings are confirmed with your quotation.',
  },
  {
    // Also lists four hospital furniture products; their pages stay under hospital furniture.
    slug: 'maternal-newborn',
    label: 'Maternal and newborn',
    products: MATERNITY_CATALOG,
    categories: MATERNITY_CATEGORIES_CONFIG,
    specsNote:
      'Typical specifications for this type of product. The exact model and ratings are confirmed with your quotation.',
  },
  {
    // Also lists five furniture and maternity products; their pages stay under those catalogues.
    slug: 'theatre-surgical',
    label: 'Theatre and surgical',
    products: THEATRE_CATALOG,
    categories: THEATRE_CATEGORIES_CONFIG,
    specsNote:
      'Typical specifications for this type of product. The exact model and ratings are confirmed with your quotation.',
  },
];

// A product listed in more than one catalogue still gets one page,
// under the first catalogue that lists it (see findProduct).
export const ALL_PRODUCTS: Product[] = [
  ...new Map(PRODUCT_CATALOGS.flatMap((catalog) => catalog.products).map((p) => [p.id, p] as const)).values(),
];

export function catalogPath(catalog: ProductCatalog): string {
  return `/products/${catalog.slug}`;
}

/** The product with this id and the catalogue it belongs to. */
export function findProduct(id: string): { product: Product; catalog: ProductCatalog } | undefined {
  for (const catalog of PRODUCT_CATALOGS) {
    const product = catalog.products.find((p) => p.id === id);
    if (product) return { product, catalog };
  }
  return undefined;
}
