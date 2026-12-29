import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { VisitBar } from "@/components/VisitBar";
import { STORE_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, faqSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Oklahoma City Gun Store FAQ",
  description:
    "Answers about Rainier Arms OKC hours, gunsmithing, FFL transfers, suppressors, Staccato, training, and visiting from Edmond, Norman, Moore, and nearby OKC suburbs.",
  path: "/faq/",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(STORE_FAQS),
          breadcrumbListSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq/" },
          ]),
        ]}
      />
      <PageHero
        kicker="FAQ"
        title="Rainier Arms OKC Frequently Asked Questions"
        body="Hours, gunsmithing, transfers, Staccato, suppressors, training, and visiting the OKC showroom from across the metro."
        image="/images/okc-counter-crowd.jpg"
        imageAlt="Customers asking questions at the Rainier Arms OKC counter"
        showDirections={false}
      />
      <VisitBar />
      <section className="container-pad py-16">
        <FaqList items={STORE_FAQS} />
      </section>
    </>
  );
}
