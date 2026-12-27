import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { getStoreContact } from "@/lib/cms";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { DIRECTIONS_URL, STORE_ADDRESS } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Contact Our Oklahoma City Gun Store",
  description:
    "Contact Rainier Arms Oklahoma City at 3208 Cooke Way. Call (405) 764-0750 or email storefrontOKC@rainierarms.com. Serving Edmond, Norman, Moore, and the OKC metro. Mon–Sat 10–6 CT, closed Sunday.",
  path: "/contact/",
});

export default async function ContactPage() {
  const contact = await getStoreContact();

  return (
    <>
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ])}
      />
      <PageHero
        kicker="Contact"
        title="Visit or Contact Rainier Arms Oklahoma City"
        body="Call, email, or visit the showroom. We will help with inventory, transfers, gunsmithing, and event questions."
        image={SHOWCASE.buildingWide.src}
        imageAlt={SHOWCASE.buildingWide.alt}
      />
      <VisitBar />
      <SplitSection
        kicker="Find the Store"
        title="Look for the Rainier Arms sign at 3208"
        body="The entrance sits on the corner of the building under the Rainier Arms sign. Park in the lot, walk in, and the floor team will take it from there. Customers drive in from Edmond, Norman, Moore, Yukon, Mustang, Midwest City, Del City, and Bethany for transfers, gunsmithing, and the showroom floor."
        image={SHOWCASE.buildingEntrance.src}
        imageAlt={SHOWCASE.buildingEntrance.alt}
        href={DIRECTIONS_URL}
        cta="Get Directions"
        specs={[
          { label: "Address", value: STORE_ADDRESS.full },
          { label: "Phone", value: contact.phoneDisplay },
          { label: "Email", value: contact.emailDisplay },
          { label: "Hours", value: contact.hoursDisplay },
        ]}
      />
      <section className="container-pad grid gap-12 py-16 lg:grid-cols-2">
        <div>
          <h2 className="display text-4xl">Showroom details</h2>
          <p className="mt-4 max-w-xl text-base leading-8 text-bone/80">
            Please read the FAQ before you write. For transfers and gunsmithing, a phone call is usually
            the fastest way to get a clear answer.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={`tel:${contact.phoneTel}`}>
              Call {contact.phoneDisplay}
            </a>
            <a className="btn btn-ghost" href={`mailto:${contact.emailDisplay}`}>
              Email the store
            </a>
            <a className="btn btn-ghost" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
              Directions
            </a>
          </div>
        </div>
        <SpecTable
          rows={[
            { label: "Address", value: STORE_ADDRESS.full },
            { label: "Phone", value: contact.phoneDisplay },
            { label: "Email", value: contact.emailDisplay },
            { label: "Hours", value: contact.hoursDisplay },
            { label: "Landmark", value: "SW OKC, near Will Rogers World Airport" },
          ]}
        />
      </section>
    </>
  );
}
