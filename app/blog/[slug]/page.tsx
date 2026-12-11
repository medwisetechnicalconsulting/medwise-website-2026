import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import { getAllPosts, getPostBySlug } from '@/lib/mdx';
import { getArticleSchema, getBreadcrumbSchema, SITE_CONFIG } from '@/lib/seo/schema';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Image from 'next/image';
import { isValidElement } from 'react';
import FinalCtaSection from '@/components/FinalCtaSection';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-');
}

function getTextFromChildren(children: React.ReactNode): string {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(getTextFromChildren).join('');
  if (isValidElement<{ children?: React.ReactNode }>(children) && children.props.children) {
    return getTextFromChildren(children.props.children);
  }
  return '';
}

const SectionHeading = ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
  const text = getTextFromChildren(children);
  const id = text ? slugify(text) : undefined;
  return (
    <h2 id={id} className="mt-14 mb-5 scroll-mt-24 text-2xl sm:text-[1.75rem] font-bold leading-snug tracking-tight first:mt-0" {...props}>
      {children}
    </h2>
  );
};

const mdxComponents = {
  // The page already renders the post title as the only <h1>, so a "# Heading"
  // inside a post is rendered as an <h2> to keep one H1 per page.
  h1: SectionHeading,
  h2: SectionHeading,
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold leading-snug" {...props} />
  ),
  h4: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4 className="mt-8 mb-2 text-lg font-semibold" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="mb-5 text-[1.0625rem] leading-[1.75] text-[hsl(215_25%_22%)]" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="my-5 ml-6 list-outside list-disc space-y-2 text-[1.0625rem] text-[hsl(215_25%_22%)] marker:text-[hsl(var(--primary))]" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="my-5 ml-6 list-outside list-decimal space-y-2 text-[1.0625rem] text-[hsl(215_25%_22%)] marker:font-semibold" {...props} />
  ),
  li: (props: React.LiHTMLAttributes<HTMLLIElement>) => <li className="pl-1.5 leading-[1.7]" {...props} />,
  blockquote: (props: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-7 border-l-4 border-[hsl(var(--primary))] bg-[hsl(var(--muted))] px-5 py-4 not-italic text-[1rem] leading-relaxed [&_p]:mb-0"
      {...props}
    />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      className="font-medium text-[hsl(var(--primary))] underline decoration-[hsl(var(--primary)/0.4)] underline-offset-4 hover:decoration-[hsl(var(--primary))]"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-t border-[hsl(var(--border))]" />,
  strong: (props: React.HTMLAttributes<HTMLElement>) => <strong className="font-semibold text-[hsl(var(--foreground))]" {...props} />,
  table: ({ children, className = '', ...props }: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="my-8 w-full overflow-hidden rounded-lg border border-[hsl(var(--border))] bg-white not-prose">
      <div className="table-scroll-wrapper overflow-x-auto overscroll-x-contain touch-pan-x">
        <table className={`w-max min-w-full border-collapse text-left text-sm ${className}`} {...props}>
          {children}
        </table>
      </div>
    </div>
  ),
  thead: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead className="border-b border-[hsl(var(--border))] bg-[hsl(var(--muted))]" {...props} />
  ),
  tbody: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <tbody className="divide-y divide-[hsl(var(--border))] bg-white" {...props} />
  ),
  tr: (props: React.HTMLAttributes<HTMLTableRowElement>) => <tr {...props} />,
  th: ({ className = '', ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th className={`min-w-[160px] whitespace-nowrap px-4 py-3 text-sm font-semibold ${className}`} {...props} />
  ),
  td: ({ className = '', ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td className={`min-w-[160px] px-4 py-3 align-top text-sm leading-relaxed text-[hsl(215_25%_22%)] ${className}`} {...props} />
  ),
};

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found',
    };
  }

  const imageUrl = post.image
    ? post.image.startsWith('http')
      ? post.image
      : `${SITE_CONFIG.url}${post.image}`
    : `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`;

  const pageTitle = post.seoTitle || post.title;

  return {
    title: pageTitle,
    description: post.metaDescription,
    keywords: [post.targetKeyword, 'medical equipment Kenya', 'Medwise Technical Consulting'],
    authors: [{ name: post.author || SITE_CONFIG.name }],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: pageTitle,
      description: post.metaDescription,
      type: 'article',
      url: `${SITE_CONFIG.url}/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [post.author || SITE_CONFIG.name],
      images: [
        {
          url: imageUrl,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: post.metaDescription,
      images: [imageUrl],
    },
  };
}

function prepareContent(content: string): string {
  return content.replace(
    /(?:<div[^>]*class(?:Name)?="[^"]*table-scroll-wrapper[^"]*"[\s\S]*?<\/div>\s*<\/div>)|(<table[\s\S]*?<\/table>)/gi,
    (match, tableGroup) => {
      if (!tableGroup) return match;
      return `<div className="my-8 rounded-lg border border-border bg-white overflow-hidden not-prose">
  <div className="table-scroll-wrapper overflow-x-auto overscroll-x-contain touch-pan-x p-0">
    ${tableGroup}
  </div>
</div>`;
    }
  );
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const processedContent = prepareContent(post.content);

  const articleLd = getArticleSchema({
    title: post.title,
    description: post.metaDescription,
    slug: post.slug,
    datePublished: post.date,
    authorName: post.author,
    image: post.image,
  });

  const breadcrumbLd = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: post.title, url: `/blog/${post.slug}` },
  ]);

  // Extract H2 headings for Table of Contents
  const toc = post.content
    .split('\n')
    .filter((line) => line.startsWith('## '))
    .map((line) => {
      const raw = line.replace(/^##\s+/, '').trim();
      const clean = raw.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
      return {
        title: clean,
        id: slugify(clean),
      };
    })
    .filter((item) => item.title.length > 0 && !item.title.toLowerCase().includes('partner with medwise'));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <article className="bg-white">
        <header className="border-b border-[hsl(var(--border))] bg-[hsl(var(--muted))]">
          <div className="container-site py-10 sm:py-14">
            <div className="mx-auto max-w-3xl">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[hsl(var(--muted-foreground))]">
                  <li><Link href="/" className="hover:text-[hsl(var(--primary))] hover:underline underline-offset-4">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href="/blog" className="hover:text-[hsl(var(--primary))] hover:underline underline-offset-4">Blog</Link></li>
                  <li aria-hidden="true">/</li>
                  <li className="text-[hsl(var(--foreground))]">{post.category}</li>
                </ol>
              </nav>
              <h1 className="mt-5 font-bold tracking-tight leading-[1.15] text-3xl sm:text-4xl lg:text-[2.75rem]">{post.title}</h1>
              <p className="mt-5 text-[0.9375rem] text-[hsl(var(--muted-foreground))]">
                By <span className="font-semibold text-[hsl(var(--foreground))]">{post.author}</span>
                <span aria-hidden="true"> · </span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span aria-hidden="true"> · </span>
                {post.readTimeMinutes} min read
              </p>
            </div>
          </div>
        </header>

        <div className="container-site py-10 sm:py-14">
          <div className="mx-auto max-w-3xl">
            {post.image && (
              <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden rounded-lg bg-slate-100">
                <Image src={post.image} alt={post.title} fill priority sizes="(max-width: 800px) 100vw, 768px" className="object-cover" />
              </div>
            )}

            {toc.length >= 2 && (
              <nav aria-label="On this page" className="mb-12 border-y border-[hsl(var(--border))] py-6">
                <h2 className="text-base font-semibold">On this page</h2>
                <ol className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 text-[0.9375rem]">
                  {toc.map((item, i) => (
                    <li key={item.id} className="flex gap-2">
                      <span className="w-5 shrink-0 text-[hsl(var(--muted-foreground))]">{i + 1}.</span>
                      <a href={`#${item.id}`} className="py-1 text-[hsl(var(--primary))] hover:underline underline-offset-4">
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="max-w-none">
              <MDXRemote source={processedContent} components={mdxComponents} />
            </div>

            <aside className="mt-14 rounded-lg border border-[hsl(var(--border))] p-6 sm:p-8">
              <h2 className="font-semibold text-xl">Questions about this guide?</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
                Our biomedical engineers help facilities across Kenya choose, install and maintain equipment. Ask us about
                anything in this article.
              </p>
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hello Medwise, I read your guide "${post.title}" and have a question.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  Ask on WhatsApp
                </a>
                <Link href="/services" className="btn-pill-secondary">
                  Our services
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <FinalCtaSection />
    </>
  );
}
