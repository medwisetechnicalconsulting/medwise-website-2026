import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { SITE_CONFIG } from '@/lib/seo/schema';
import { SERVICES_DATA } from '@/lib/services-data';
import { getProductPath } from '@/lib/products';
import { PRODUCT_CATALOGS } from '@/lib/catalogs';
import { CATALOG_CATEGORIES } from '@/lib/categories';

type Entry = MetadataRoute.Sitemap[number];

const baseUrl = SITE_CONFIG.url;
const abs = (p: string) => (p.startsWith('http') ? p : `${baseUrl}${p}`);

// When each part of the site last really changed. Update the date when you change
// that part, so Google can trust lastmod (a date that is always "today" gets ignored).
const LAST_CHANGED: Record<string, string> = {
  default: '2026-12-13',
  '/blog': '2026-12-12',
  '/products/spare-parts': '2026-12-12',
  '/products': '2026-12-23',
  '/products/orthopaedics-home-care': '2026-12-14',
  '/products/hospital-furniture': '2026-12-15',
  '/products/dental': '2026-12-15',
  '/products/maternal-newborn': '2026-12-22',
  '/products/theatre-surgical': '2026-12-23',
};
const changed = (route: string) => new Date(LAST_CHANGED[route] ?? LAST_CHANGED.default);

const page = (
  route: string,
  priority: number,
  changeFrequency: Entry['changeFrequency'],
  extra: Partial<Entry> = {}
): Entry => ({ url: abs(route || '/'), lastModified: changed(route), changeFrequency, priority, ...extra });

function blogPosts(): Entry[] {
  const dir = path.join(process.cwd(), 'content/blog');
  if (!fs.existsSync(dir)) return [];
  try {
    return fs
      .readdirSync(dir)
      .filter((file) => file.endsWith('.mdx'))
      .map((file) => ({ slug: file.replace(/\.mdx$/, ''), data: matter(fs.readFileSync(path.join(dir, file), 'utf8')).data }))
      .sort((a, b) => String(b.data.date ?? '').localeCompare(String(a.data.date ?? '')))
      .map(({ slug, data }) => ({
        url: `${baseUrl}/blog/${slug}`,
        lastModified: new Date(data.updated ?? data.date ?? LAST_CHANGED.default),
        changeFrequency: 'yearly' as const,
        priority: 0.5,
        ...(data.image && { images: [abs(String(data.image))] }),
      }));
  } catch (error) {
    console.error('Failed to read the blog directory for the sitemap:', error);
    return [];
  }
}

// Ordered by importance: home, the two hubs, services, contact, product categories,
// individual products, then company and blog pages.
export default function sitemap(): MetadataRoute.Sitemap {
  // Core business pages
  const core = [
    page('', 1.0, 'weekly'),
    page('/services', 0.9, 'monthly'),
    page('/products', 0.9, 'weekly'),
  ];

  // Consulting and engineering services: what sets Medwise apart
  const services = Object.values(SERVICES_DATA).map((service) => page(`/services/${service.slug}`, 0.9, 'monthly'));

  const contact = [page('/contact', 0.8, 'yearly')];

  // Product categories: pages with listed products first, then the rest
  const categories = [...CATALOG_CATEGORIES]
    .sort((a, b) => b.productCount - a.productCount)
    .map((category) =>
      category.productCount > 0
        ? page(`/products/${category.slug}`, 0.8, 'weekly')
        : page(`/products/${category.slug}`, 0.6, 'monthly')
    );

  const productHubs = [
    page('/products/solutions-by-department', 0.7, 'monthly'),
    page('/products/spare-parts', 0.6, 'monthly'),
  ];

  // Individual products, grouped by catalogue, with their photos
  const products = PRODUCT_CATALOGS.flatMap((catalog) =>
    catalog.products.map((product) =>
      page(getProductPath(product.id), 0.7, 'monthly', {
        // A product changes with its catalogue page
        lastModified: changed(`/products/${catalog.slug}`),
        ...(product.image && { images: [abs(product.image)] }),
      })
    )
  );

  const company = [page('/about', 0.6, 'yearly'), page('/blog', 0.6, 'weekly')];

  const all = [...core, ...services, ...contact, ...categories, ...productHubs, ...products, ...company, ...blogPosts()];

  // Never list the same page twice, even if a route is added to two lists by mistake
  const seen = new Set<string>();
  return all.filter((entry) => !seen.has(entry.url) && seen.add(entry.url));
}
