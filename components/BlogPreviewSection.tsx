import Link from 'next/link';
import { getAllPosts } from '@/lib/mdx';
import BlogCards from './BlogCards';

export default function BlogPreviewSection() {
  // Featured posts (front matter "featured: true") first, then the newest.
  const all = getAllPosts();
  const posts = [...all.filter((p) => p.featured), ...all.filter((p) => !p.featured)].slice(0, 3);

  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="bg-[hsl(var(--muted))] py-16 sm:py-20 lg:py-24">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">
              Guides from our engineers
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
              Buying guides, price lists and maintenance advice for clinics and labs in Kenya.
            </p>
          </div>
          <Link href="/blog" className="btn-pill-secondary self-start md:self-auto">
            All guides
          </Link>
        </div>

        <BlogCards posts={posts} />
      </div>
    </section>
  );
}
