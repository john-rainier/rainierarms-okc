import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { formatPostDate, getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Rainier Arms OKC journal: Staccato launches, suppressor updates, Cars & Calibers, AR builds, and Oklahoma City gun-store guides.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageHero
        kicker="Journal"
        title="Notes from the OKC showroom"
        body="Product launches, event recaps, and practical guides from the Rainier Arms Oklahoma City floor."
        image="/images/okc-staccato-sico-booths.jpg"
        imageAlt="Staccato, SilencerCo, and Trijicon booths inside Rainier Arms OKC"
      />
      <section className="container-pad py-16">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/${post.slug}/`} className="group border border-hairline">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={post.featuredImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5">
                <p className="kicker">{formatPostDate(post.date)}</p>
                <h2 className="mt-3 font-display text-2xl leading-tight">{post.title}</h2>
                <p className="mt-3 text-sm leading-6 text-bone/70">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
