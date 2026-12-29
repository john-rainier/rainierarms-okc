import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PhotoMosaic } from "@/components/PhotoMosaic";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import type { FaqItem } from "@/lib/faqs";
import { breadcrumbListSchema, faqSchema } from "@/lib/schema";
import type { ShowcaseImage } from "@/lib/showcase";
import { getStoreContact } from "@/lib/cms";

type ServiceSplit = {
  kicker: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  specs: { label: string; value: string }[];
  href?: string;
  cta?: string;
  tone?: "graphite" | "charcoal" | "bone";
};

export async function ServicePage({
  kicker,
  title,
  body,
  image,
  imageAlt,
  imageObjectPosition,
  specs,
  sections,
  faqs,
  splits = [],
  gallery,
  path,
  breadcrumbName,
}: {
  kicker: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  imageObjectPosition?: string;
  specs: { label: string; value: string }[];
  sections: { heading: string; copy: string }[];
  faqs: FaqItem[];
  splits?: ServiceSplit[];
  gallery?: { kicker: string; title: string; images: ShowcaseImage[] };
  path: string;
  breadcrumbName: string;
}) {
  const contact = await getStoreContact();

  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbListSchema([
            { name: "Home", path: "/" },
            { name: breadcrumbName, path },
          ]),
        ]}
      />
      <PageHero
        kicker={kicker}
        title={title}
        body={body}
        image={image}
        imageAlt={imageAlt}
        imageObjectPosition={imageObjectPosition}
        showDirections={false}
      />
      <VisitBar />
      {splits.map((split, index) => (
        <SplitSection key={split.title} {...split} reverse={index % 2 === 1} />
      ))}
      {gallery ? <PhotoMosaic {...gallery} /> : null}
      <section className="container-pad grid gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-10">
          {sections.map((section) => (
            <article key={section.heading}>
              <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">{section.heading}</h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">{section.copy}</p>
            </article>
          ))}
          <a className="btn btn-primary" href={`tel:${contact.phoneTel}`}>
            Call {contact.phoneDisplay}
          </a>
        </div>
        <aside>
          <p className="kicker mb-4">OKC details</p>
          <SpecTable rows={specs} />
        </aside>
      </section>
      <section className="container-pad pb-20">
        <p className="kicker">FAQ</p>
        <h2 className="display mt-3 mb-8 text-[clamp(2rem,4vw,3.2rem)]">Questions we hear in store</h2>
        <FaqList items={faqs} />
      </section>
    </>
  );
}
