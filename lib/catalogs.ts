import { PRODUCTS_CATALOG, CATEGORIES_CONFIG, type Product, type ProductCategoryConfig } from '@/lib/products';
import { ORTHO_CATALOG, ORTHO_CATEGORIES_CONFIG } from '@/lib/orthopaedics';
import { FURNITURE_CATALOG, FURNITURE_CATEGORIES_CONFIG } from '@/lib/hospital-furniture';
import { DENTAL_CATALOG, DENTAL_CATEGORIES_CONFIG } from '@/lib/dental';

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
];

export const ALL_PRODUCTS: Product[] = PRODUCT_CATALOGS.flatMap((catalog) => catalog.products);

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
