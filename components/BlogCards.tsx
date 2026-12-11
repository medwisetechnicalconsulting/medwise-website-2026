import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import type { BlogPostMeta } from '@/lib/mdx';

export default function BlogCards({ posts, headingLevel = 3 }: { posts: BlogPostMeta[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <article
          key={post.slug}
          className="service-card group relative flex flex-col rounded-lg bg-white border border-[hsl(var(--border))] overflow-hidden"
        >
          <div className="relative aspect-[16/10] w-full bg-slate-100">
            <Image
              src={post.image || '/images/blog-default.jpg'}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <span className="chip-label">{post.category}</span>
            <Heading className="mt-2 font-semibold text-lg leading-snug group-hover:text-[hsl(var(--primary))]">
              {/* The link covers the whole card. */}
              <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                {post.title}
              </Link>
            </Heading>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))] line-clamp-3">
              {post.metaDescription}
            </p>
            <p className="mt-auto pt-5 text-sm text-[hsl(var(--muted-foreground))]">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true"> · </span>
              {post.readTimeMinutes} min read
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
