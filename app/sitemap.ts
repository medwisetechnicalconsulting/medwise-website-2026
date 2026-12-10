import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { SITE_CONFIG } from '@/lib/seo/schema';
import { SERVICES_DATA } from '@/lib/services-data';
import { PRODUCTS_CATALOG, getProductPath } from '@/lib/products';
import { getLiveDepartments } from '@/lib/departments';

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;
  const now = new Date();

  // 1. Core static pages
  const staticPages: { route: string; priority: number; changeFrequency: ChangeFrequency }[] = [
    { route: '', priority: 1.0, changeFrequency: 'weekly' },
    { route: '/services', priority: 0.9, changeFrequency: 'monthly' },
    { route: '/products', priority: 0.9, changeFrequency: 'weekly' },
    { route: '/products/consumables', priority: 0.8, changeFrequency: 'weekly' },
    { route: '/products/spare-parts', priority: 0.8, changeFrequency: 'weekly' },
    { route: '/products/others', priority: 0.8, changeFrequency: 'weekly' },
    { route: '/about', priority: 0.7, changeFrequency: 'monthly' },
    { route: '/contact', priority: 0.7, changeFrequency: 'monthly' },
    { route: '/blog', priority: 0.8, changeFrequency: 'weekly' },
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${baseUrl}${page.route}`,
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  // 2. Individual service pages (/services/[slug])
  const serviceRoutes: MetadataRoute.Sitemap = Object.values(SERVICES_DATA).map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // 3. Individual product pages (/products/[id])
  const productRoutes: MetadataRoute.Sitemap = PRODUCTS_CATALOG.map((product) => ({
    url: `${baseUrl}${getProductPath(product.id)}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  // Department pages only exist once their catalog has products.
  const departmentRoutes: MetadataRoute.Sitemap = getLiveDepartments().map((department) => ({
    url: `${baseUrl}/products/${department.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // 4. Blog posts from the MDX content directory
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const blogDirectory = path.join(process.cwd(), 'content/blog');
    if (fs.existsSync(blogDirectory)) {
      blogRoutes = fs
        .readdirSync(blogDirectory)
        .filter((file) => file.endsWith('.mdx'))
        .map((file) => {
          const { data } = matter(fs.readFileSync(path.join(blogDirectory, file), 'utf8'));
          return {
            url: `${baseUrl}/blog/${file.replace(/\.mdx$/, '')}`,
            lastModified: data.date ? new Date(data.date) : now,
            changeFrequency: 'monthly' as const,
            priority: 0.6,
          };
        });
    }
  } catch (error) {
    console.error('Failed to parse blog directory for sitemap:', error);
  }

  return [...staticRoutes, ...serviceRoutes, ...productRoutes, ...departmentRoutes, ...blogRoutes];
}
