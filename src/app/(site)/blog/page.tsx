import { BlogCard } from "@/components/BlogCard";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { getMergedPosts } from "@/lib/cms";
import { pageMetadata } from "@/lib/metadata";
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
      <section className="py-10 md:py-16">
        <div className="md-container-pad grid md:grid-cols-2 md:gap-6 xl:grid-cols-3">
          {posts.map((post) => (
            <BlogCard
              key={post.slug}
              href={`/${post.slug}/`}
              title={post.title}
              excerpt={post.excerpt}
              date={post.date}
              image={post.featuredImage}
            />
          ))}
        </div>
      </section>
    </>
  );
}
