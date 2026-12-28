import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { BRAND_CATEGORIES } from "@/lib/brands";
import { getStoreContact } from "@/lib/cms";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";

export const metadata = pageMetadata({
  title: "Top Brands We Carry",
  description:
    "Shop top enthusiast brands at Rainier Arms OKC: Staccato, Nighthawk Custom, Wilson Combat, Daniel Defense, Knight's Armament, Noveske, HUXWRX, SilencerCo, Nightforce, Aimpoint, and more at 3208 Cooke Way.",
  path: "/brands/",
});

export default async function BrandsPage() {
  const contact = await getStoreContact();

  return (
    <>
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Home", path: "/" },
          { name: "Top Brands", path: "/brands/" },
        ])}
      />
      <PageHero
        kicker="Top Brands · Oklahoma City"
        title="Top brands we carry"
        body="Rainier Arms Oklahoma City stocks the pistols, rifles, suppressors, and optics enthusiasts actually ask to handle. Walk the floor, compare the names below, and talk with staff who shoot what they sell."
        image={SHOWCASE.mezzanine.src}
        imageAlt={SHOWCASE.mezzanine.alt}
      />
      <VisitBar />

      <section className="border-b border-hairline bg-charcoal">
        <div className="container-pad grid gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="kicker">On the OKC floor</p>
            <h2 className="display mt-4 max-w-3xl text-[clamp(2rem,4vw,3.6rem)]">
              Specialty counters for Staccato and suppressors
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-bone/80">
              Two categories draw people across Oklahoma City: Staccato 2011 pistols and NFA
              suppressors. Those pages stay live so you can go deeper on models, setup, and paperwork
              after you scan the full brand list.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="btn btn-primary" href="/staccato/">
                Staccato dealer in OKC
              </Link>
              <Link className="btn btn-ghost" href="/suppressors/">
                Suppressors & NFA
              </Link>
            </div>
          </div>
          <SpecTable
            rows={[
              { label: "Pistols", value: "Staccato, Nighthawk Custom, Wilson Combat, SIG Sauer, Glock" },
              { label: "Rifles", value: "Daniel Defense, Knight's Armament, Noveske, LMT, Radian, Rainier Arms" },
              { label: "NFA", value: "HUXWRX, SilencerCo, Dead Air, SureFire, Rugged" },
              { label: "Optics", value: "Nightforce, Aimpoint, Trijicon, EOTech, SureFire" },
            ]}
          />
        </div>
      </section>

      {BRAND_CATEGORIES.map((category, index) => {
        const image = SHOWCASE[category.imageKey];
        return (
          <div key={category.id}>
            <SplitSection
              reverse={index % 2 === 1}
              tone={index % 2 === 1 ? "charcoal" : "graphite"}
              kicker={category.kicker}
              title={category.title}
              body={category.body}
              image={image.src}
              imageAlt={image.alt}
              href={category.href}
              cta={category.cta}
              secondaryHref={category.id === "optics" ? "/gunsmithing/pricing/" : undefined}
              secondaryCta={category.id === "optics" ? "See gunsmithing prices" : undefined}
              specs={[
                { label: "Category", value: category.kicker.replace(/^\d+\s+\/\s+/, "") },
                { label: "Brands", value: category.brands.map((brand) => brand.name).join(", ") },
                { label: "Where", value: "3208 Cooke Way, Oklahoma City" },
                { label: "Ask", value: contact.phoneDisplay },
              ]}
            />
            <section className="border-b border-hairline">
              <div className="container-pad grid gap-10 py-14 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="kicker">{category.kicker}</p>
                  {category.href && category.cta ? (
                    <Link className="btn btn-primary mt-8" href={category.href}>
                      {category.cta}
                    </Link>
                  ) : (
                    <Link className="btn btn-ghost mt-8" href="/showroom/">
                      See them on the floor
                    </Link>
                  )}
                </div>
                <SpecTable
                  rows={category.brands.map((brand) => ({
                    label: brand.name,
                    value: brand.note,
                  }))}
                />
              </div>
            </section>
          </div>
        );
      })}

      <section className="bg-charcoal">
        <div className="container-pad grid gap-10 py-16 lg:grid-cols-2">
          <div>
            <p className="kicker">Keep exploring</p>
            <h2 className="display mt-4 text-[clamp(2rem,4vw,3.4rem)]">
              Handle the brands, then finish the setup
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-bone/80">
              After you pick a pistol, rifle, can, or optic, the OKC team can mount, fit, and transfer
              the rest of the kit. Call{" "}
              <a className="tap-link underline underline-offset-4" href={`tel:${contact.phoneTel}`}>
                {contact.phoneDisplay}
              </a>{" "}
              or visit 3208 Cooke Way.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-4">
            <Link className="btn btn-primary w-fit" href="/staccato/">
              See Staccato 2011s in OKC
            </Link>
            <Link className="btn btn-ghost w-fit" href="/suppressors/">
              Shop suppressors and NFA support
            </Link>
            <Link className="btn btn-ghost w-fit" href="/showroom/">
              Tour the showroom
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
