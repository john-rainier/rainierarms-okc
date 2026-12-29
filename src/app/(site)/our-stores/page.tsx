import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { getStoreContact } from "@/lib/cms";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { OTHER_STORES } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Rainier Arms Store Locations",
  description:
    "Rainier Arms has locations in Oklahoma City, Auburn, Washington, and Wichita, Kansas. Visit the OKC flagship at 3208 Cooke Way.",
  path: "/our-stores/",
});

export default async function OurStoresPage() {
  const contact = await getStoreContact();

  return (
    <>
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Home", path: "/" },
          { name: "Our Stores", path: "/our-stores/" },
        ])}
      />
      <PageHero
        kicker="Our Stores"
        title="Oklahoma City, Auburn, and Wichita"
        body="Come visit us. The OKC flagship is the high-end showroom and gunsmithing floor for Oklahoma."
        image={SHOWCASE.buildingFront.src}
        imageAlt={SHOWCASE.buildingFront.alt}
        showDirections={false}
      />
      <VisitBar />
      <SplitSection
        kicker="OKC Flagship"
        title="The Oklahoma City storefront"
        body="Rainier Arms OKC is the flagship retail showroom and on-site gunsmithing floor at 3208 Cooke Way. Auburn remains the original storefront, and the Firearms Academy trains in Wichita."
        image={SHOWCASE.buildingEntrance.src}
        imageAlt={SHOWCASE.buildingEntrance.alt}
        href="/contact/"
        cta="Contact OKC"
        specs={[
          { label: "OKC", value: "3208 Cooke Way, Oklahoma City, OK 73179" },
          { label: "Phone", value: contact.phoneDisplay },
          { label: "Hours", value: contact.hoursDisplay },
        ]}
      />
      <section className="container-pad grid gap-6 py-16 md:grid-cols-3">
        {OTHER_STORES.map((store) => (
          <article key={store.name} className="border border-hairline p-6">
            <p className="kicker">{store.current ? "You are here" : "Rainier Arms"}</p>
            <h2 className="display mt-3 text-3xl">{store.name}</h2>
            <p className="mt-3 text-base leading-[26px] text-bone/70">{store.role}</p>
            <p className="mt-4 text-base leading-[26px]">{store.address}</p>
            {store.phone ? <p className="mt-2 font-mono text-base leading-[26px]">{store.phone}</p> : null}
            <a className="btn btn-ghost mt-6" href={store.href}>
              {store.current ? "OKC home" : "Rainier Arms site"}
            </a>
          </article>
        ))}
      </section>
    </>
  );
}
