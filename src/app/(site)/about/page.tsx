import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { getStoreContact } from "@/lib/cms";
import { getGoogleReviews } from "@/lib/google-reviews";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { formatStoreRatingLabel } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "About Rainier Arms Oklahoma City",
  description:
    "Rainier Arms OKC is a premier Oklahoma City firearms retailer and FFL at 3208 Cooke Way, with a high-end showroom and on-site gunsmithing.",
  path: "/about/",
});

export default async function AboutPage() {
  const [reviews, contact] = await Promise.all([getGoogleReviews(), getStoreContact()]);
  const ratingLabel = formatStoreRatingLabel(reviews.rating, reviews.reviewCount, reviews.live);

  return (
    <>
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/" },
        ])}
      />
      <PageHero
        kicker="About RAOKC"
        title="About Rainier Arms Oklahoma City"
        body="Rainier Arms was started by enthusiasts for enthusiasts. If we will not use it, we will not sell it. The Oklahoma City showroom carries that standard into a two-story flagship floor."
        image={SHOWCASE.buildingEntrance.src}
        imageAlt={SHOWCASE.buildingEntrance.alt}
      />
      <VisitBar />
      <SplitSection
        kicker="The Building"
        title="A flagship storefront at 3208 Cooke Way"
        body="The OKC building is the first thing you see from the lot: Rainier Arms sign, address 3208, and a showroom built for comparison shopping. Come in, handle the product, and talk with staff who shoot what they sell."
        image={SHOWCASE.buildingWide.src}
        imageAlt={SHOWCASE.buildingWide.alt}
        href="/contact/"
        cta="Visit the Store"
        specs={[
          { label: "Opened", value: "Rainier Arms OKC flagship showroom" },
          { label: "Company", value: "Founded 2005" },
          { label: "Rating", value: ratingLabel },
          { label: "Hours", value: contact.hoursDisplay },
        ]}
      />
      <section className="container-pad grid gap-12 py-16 lg:grid-cols-2">
        <div className="space-y-5 text-base leading-8 text-bone/80">
          <p>
            Rainier Arms Oklahoma City is a premier firearms retailer and OKC FFL with a deep selection
            of guns, gear, and ammunition, plus staff who stand on the floor with you. You can put
            your hands on products you normally only see online.
          </p>
          <p>
            Founded in 2005, Rainier Arms built its name on high-end tactical rifles, pistols, shotguns,
            parts, optics, and accessories. The OKC store brings that catalog into a facility designed
            around conversation, comparison, and after-sale support.
          </p>
          <p>
            Whether you shoot competition, carry every day, or are buying a first firearm, you are
            welcome here. Come see why the reviews stay this strong.
          </p>
        </div>
        <SpecTable
          rows={[
            { label: "Opened", value: "Rainier Arms OKC flagship showroom" },
            { label: "Company", value: "Founded 2005" },
            { label: "Rating", value: ratingLabel },
            { label: "Hours", value: contact.hoursDisplay },
            { label: "Services", value: "Retail, FFL, gunsmithing, NFA" },
          ]}
        />
      </section>
    </>
  );
}
