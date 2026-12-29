import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PortableBody } from "@/components/PortableBody";
import { getMergedPostBySlug, getMergedRelatedPosts, getSanityPostSlugs, metadataWithSeo } from "@/lib/cms";
import { formatPostDate, getAllPosts, stripFeaturedImageFromHtml } from "@/lib/posts";
import { blogPostingSchema, breadcrumbListSchema } from "@/lib/schema";

type Props = {
  params: Promise<{ slug: string }>;
};

const STORE_SERVICE_LINKS = [
  { href: "/gunsmithing/", label: "Gunsmithing and custom AR builds" },
  { href: "/ffl-transfers/", label: "FFL transfers ($35 firearm / $75 NFA)" },
  { href: "/suppressors/", label: "Suppressors and NFA support" },
  { href: "/contact/", label: "Visit the Oklahoma City store" },
] as const;

export async function generateStaticParams() {
  const sanitySlugs = await getSanityPostSlugs();
  const slugs = new Set([...getAllPosts().map((post) => post.slug), ...sanitySlugs]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getMergedPostBySlug(slug);
  if (!post) return {};
  return metadataWithSeo(
    {
      title: post.title,
      description: post.excerpt,
      path: `/${post.slug}/`,
      image: post.featuredImage,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.modified,
    },
    post.seo,
  );
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getMergedPostBySlug(slug);
  if (!post) notFound();
  const related = await getMergedRelatedPosts(post.slug);

  return (
    <>
      <JsonLd
        data={[
          blogPostingSchema(post),
          breadcrumbListSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog/" },
            { name: post.title, path: `/${post.slug}/` },
          ]),
        ]}
      />
      <article>
        <header className="relative isolate min-h-[58svh] overflow-hidden">
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/80 to-graphite/45" />
          <div className="relative z-10 flex min-h-[58svh] flex-col justify-end container-pad pb-12 pt-28">
            <p className="kicker kicker-hero">
              {formatPostDate(post.date)}
              {post.author ? ` · ${post.author}` : post.categories[0] ? ` · ${post.categories[0].name}` : ""}
            </p>
            <h1 className="display mt-4 max-w-5xl text-[clamp(2.2rem,6vw,4.8rem)]">{post.title}</h1>
          </div>
        </header>
        <div className="container-pad grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_280px]">
          {post.source === "sanity" && post.body ? (
            <PortableBody value={post.body} />
          ) : (
            <div
              className="prose-raokc min-w-0"
              dangerouslySetInnerHTML={{
                __html: stripFeaturedImageFromHtml(post.contentHtml, post.featuredImage),
              }}
            />
          )}
          <aside className="h-fit border border-hairline p-5">
            <p className="kicker">More from OKC</p>
            <div className="mt-4 flex flex-col gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  className="flex min-h-11 items-center text-base leading-[26px] hover:text-white"
                >
                  {item.title}
                </Link>
              ))}
            </div>
            <Link href="/blog/" className="btn btn-ghost mt-6 w-full">
              Back to blog
            </Link>
          </aside>
        </div>
        <section className="border-t border-hairline">
          <div className="container-pad grid gap-10 py-14 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="kicker">OKC Store Services</p>
              <h2 className="display mt-3 text-[clamp(1.8rem,3vw,2.8rem)]">
                Visit the Oklahoma City store
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-bone/80">
                Rainier Arms OKC at 3208 Cooke Way handles gunsmithing, FFL transfers, suppressors, and
                the retail floor. Call{" "}
                <a className="tap-link underline underline-offset-4" href="tel:+14057640750">
                  (405) 764-0750
                </a>{" "}
                or stop in Monday–Saturday, 10:00 AM–6:00 PM CT.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-4">
              {STORE_SERVICE_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="btn btn-ghost w-fit">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
