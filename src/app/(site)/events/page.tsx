import { EventsBoard } from "@/components/EventsBoard";
import { ServicePage } from "@/components/ServicePage";
import { getActiveEvents, getFeaturedPhotoMap, metadataWithSeo, resolvePhoto } from "@/lib/cms";
import { EVENTS_FAQS } from "@/lib/faqs";
import { SHOWCASE } from "@/lib/showcase";

const EVENTS_METADATA = {
  title: "Cars & Calibers and Demo Days in Oklahoma City",
  description:
    "Cars & Calibers and manufacturer demo days at Rainier Arms OKC. Car meets, Staccato, SilencerCo, Trijicon, Noveske, and HUXWRX events outside 3208 Cooke Way.",
  path: "/events/",
} as const;

export async function generateMetadata() {
  const events = await getActiveEvents();
  const seoEvent = events.find((event) => event.featured && event.seo) ?? events.find((event) => event.seo);
  return metadataWithSeo(EVENTS_METADATA, seoEvent?.seo);
}

export default async function EventsPage() {
  const [events, photos] = await Promise.all([getActiveEvents(), getFeaturedPhotoMap()]);
  const hero = resolvePhoto(photos, "events-hero", SHOWCASE.carsCalibers1);

  return (
    <>
      <ServicePage
        kicker="Community · Oklahoma City"
        title="Cars & Calibers and industry demo days"
        body="The OKC lot becomes a car meet, and the showroom fills with manufacturer booths. Follow the blog for the next Cars & Calibers date and partner demo day."
        image={hero.src}
        imageAlt={hero.alt}
        imageObjectPosition={hero.objectPosition}
        path="/events/"
        breadcrumbName="Events"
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
            kicker: "The Floor",
            title: "A packed showroom on event day",
            body: "Inside 3208 Cooke Way, customers fill the counter and the floor during demo days and Cars & Calibers, with enthusiast cars lined up right outside the windows.",
            image: SHOWCASE.packedShowroomCounter.src,
            imageAlt: SHOWCASE.packedShowroomCounter.alt,
            specs: [
              { label: "Where", value: "Inside the OKC showroom" },
              { label: "Scene", value: "Packed counter on event day" },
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
        faqs={EVENTS_FAQS}
      />
      <EventsBoard events={events} />
    </>
  );
}
