import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { STORE_FAQS } from "@/lib/faqs";
import { SHOWCASE } from "@/lib/showcase";

export const metadata: Metadata = {
  title: "Cars & Calibers and Demo Days in Oklahoma City",
  description:
    "Cars & Calibers and manufacturer demo days at Rainier Arms OKC. Car meets, Staccato, SilencerCo, Trijicon, Noveske, and HUXWRX events outside 3208 Cooke Way.",
  alternates: { canonical: "/events/" },
};

export default function EventsPage() {
  return (
    <ServicePage
      kicker="Community · Oklahoma City"
      title="Cars & Calibers and industry demo days"
      body="The OKC lot becomes a car meet, and the showroom fills with manufacturer booths. Follow the blog for the next Cars & Calibers date and partner demo day."
      image={SHOWCASE.carsCalibers1.src}
      imageAlt={SHOWCASE.carsCalibers1.alt}
      specs={[
        { label: "Signature event", value: "Cars & Calibers" },
        { label: "Industry days", value: "Staccato, SilencerCo, Trijicon, Noveske, HUXWRX" },
        { label: "Location", value: "3208 Cooke Way, Oklahoma City, OK 73179" },
        { label: "Updates", value: "Blog and @rainierarms_okc" },
      ]}
      sections={[
        {
          heading: "A meet built by enthusiasts",
          copy: "Cars & Calibers brings Oklahoma car culture to the Rainier Arms storefront: rows of enthusiast builds, food trucks, giveaways, and a packed showroom behind the glass.",
        },
        {
          heading: "Manufacturer days on the floor",
          copy: "Industry partners set up inside the two-story showroom so you can handle current Staccato pistols, suppressor lines, and optics with factory reps on site.",
        },
      ]}
      splits={[
        {
          kicker: "The Lot",
          title: "Sports cars along the OKC building",
          body: "Cars & Calibers lines the side of the Rainier Arms building with enthusiast cars, a walking crowd, and the showroom doors open behind them.",
          image: SHOWCASE.carsCalibers1.src,
          imageAlt: SHOWCASE.carsCalibers1.alt,
          specs: [
            { label: "Where", value: "Outside 3208 Cooke Way" },
            { label: "Scene", value: "Cars, crowd, and storefront" },
          ],
        },
        {
          kicker: "The Meet",
          title: "Tents, builds, and a full parking lot",
          body: "The wider lot view shows how the meet takes over the property: tents, rows of cars, and the Rainier Arms sign still visible at the edge of the building.",
          image: SHOWCASE.carsCalibers2.src,
          imageAlt: SHOWCASE.carsCalibers2.alt,
          tone: "charcoal",
          specs: [
            { label: "Signature", value: "Cars & Calibers" },
            { label: "Updates", value: "Blog and Instagram" },
          ],
        },
      ]}
      faqs={STORE_FAQS.filter((faq) =>
        ["cars", "hours", "located", "showroom"].some((key) =>
          `${faq.question} ${faq.answer}`.toLowerCase().includes(key),
        ),
      ).slice(0, 4)}
    />
  );
}
