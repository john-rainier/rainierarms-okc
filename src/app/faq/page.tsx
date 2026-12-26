import type { Metadata } from "next";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { VisitBar } from "@/components/VisitBar";
import { STORE_FAQS } from "@/lib/faqs";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about Rainier Arms OKC hours, gunsmithing, FFL transfers, suppressors, Staccato, and visiting the Oklahoma City showroom.",
  alternates: { canonical: "/faq/" },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(STORE_FAQS)} />
      <PageHero
        kicker="FAQ"
        title="Straight answers from the OKC store"
        body="Hours, gunsmithing, transfers, Staccato, suppressors, and visiting the OKC showroom."
        image="/images/okc-counter-crowd.jpg"
        imageAlt="Customers asking questions at the Rainier Arms OKC counter"
      />
      <VisitBar />
      <section className="container-pad py-16">
        <FaqList items={STORE_FAQS} />
      </section>
    </>
  );
}
