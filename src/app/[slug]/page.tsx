import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { formatPostDate, getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { blogPostingSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site-config";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/${post.slug}/` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/${post.slug}/`,
      images: [{ url: post.featuredImage }],
      publishedTime: post.date,
      modifiedTime: post.modified,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const related = getRelatedPosts(post.slug);

  return (
    <>
      <JsonLd data={blogPostingSchema(post)} />
      <article>
        <header className="relative isolate min-h-[58svh] overflow-hidden">
          <Image src={post.featuredImage} alt={post.title} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/70 to-graphite/20" />
          <div className="relative z-10 flex min-h-[58svh] flex-col justify-end container-pad pb-12 pt-28">
            <p className="kicker">
              {formatPostDate(post.date)}
              {post.categories[0] ? ` · ${post.categories[0].name}` : ""}
            </p>
            <h1 className="display mt-4 max-w-5xl text-[clamp(2.2rem,6vw,4.8rem)]">{post.title}</h1>
          </div>
        </header>
        <div className="container-pad grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="prose-raokc" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
          <aside className="h-fit border border-hairline p-5">
            <p className="kicker">More from OKC</p>
            <div className="mt-4 flex flex-col gap-4">
              {related.map((item) => (
                <Link key={item.slug} href={`/${item.slug}/`} className="text-sm leading-6 hover:text-white">
                  {item.title}
                </Link>
              ))}
            </div>
            <Link href="/blog/" className="btn btn-ghost mt-6 w-full">
              Back to blog
            </Link>
          </aside>
        </div>
      </article>
    </>
  );
}
