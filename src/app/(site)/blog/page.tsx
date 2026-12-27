import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { getMergedPosts } from "@/lib/cms";
import { pageMetadata } from "@/lib/metadata";
import { formatPostDate } from "@/lib/posts";
import { breadcrumbListSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Oklahoma City Gun Store Journal",
  description:
    "Rainier Arms OKC journal: Staccato launches, suppressor updates, Cars & Calibers, AR builds, and Oklahoma City gun-store guides.",
  path: "/blog/",
});

export default async function BlogPage() {
  const posts = await getMergedPosts();

  return (
    <>
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
        ])}
      />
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
