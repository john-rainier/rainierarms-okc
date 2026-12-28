import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { GunsmithingPricePreview } from "@/components/GunsmithingPricePreview";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { getStoreContact } from "@/lib/cms";
import { GUNSMITHING_FAQS } from "@/lib/faqs";
import {
  GUNSMITHING_PRICE_SHEET_HREF,
  GUNSMITHING_PRICING_PATH,
} from "@/lib/gunsmithing-prices";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, faqSchema, gunsmithingServiceSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { STORE_ADDRESS } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Gunsmith in Oklahoma City | Custom AR Builds | Rainier Arms",
  description:
    "On-site gunsmithing in Oklahoma City: custom AR-15 builds, optic mounting, handgun upgrades and cleaning. Prices start at $15. Visit 3208 Cooke Way.",
  path: "/gunsmithing/",
  absoluteTitle: true,
});

export default async function GunsmithingPage() {
  const contact = await getStoreContact();

  return (
    <>
      <JsonLd
        data={[
          gunsmithingServiceSchema(),
          faqSchema(GUNSMITHING_FAQS),
          breadcrumbListSchema([
            { name: "Home", path: "/" },
            { name: "Gunsmithing", path: "/gunsmithing/" },
          ]),
        ]}
      />
      <PageHero
        kicker="On-Site Gunsmithing · Oklahoma City"
        title="Gunsmithing and custom AR builds in OKC"
        body="Bring the rifle or pistol to 3208 Cooke Way. We install triggers, sights, and optics, build ARs, and coordinate Cerakote, pin-and-weld, and slide milling when the job needs a specialist."
        image={SHOWCASE.customAr.src}
        imageAlt="Custom AR-15 with textured furniture resting on a weathered ammo crate at Rainier Arms OKC"
        secondaryCta={{ href: GUNSMITHING_PRICING_PATH, label: "View Pricing" }}
      />
      <VisitBar />
      <SplitSection
        kicker="Custom Builds"
        title="A finished AR on the bench"
        body="Custom AR builds at OKC are meant to be handled. Texture, furniture, and a complete setup matter as much as the parts list."
        image={SHOWCASE.customArSuppressed.src}
        imageAlt="Tan suppressed AR-15 with holographic sight and a suppressed pistol on a wood bench at Rainier Arms OKC"
        specs={[
          { label: "Builds", value: "Custom AR rifles and pistols" },
          { label: "On site", value: "Optics, lights, triggers" },
        ]}
      />
      <SplitSection
        reverse
        tone="charcoal"
        kicker="Showroom Rifles"
        title="Counter displays ready to compare"
        body="Suppressed ARs on the OKC counter let you compare optic height, light placement, and furniture before the gunsmith starts work."
        image={SHOWCASE.showroomSuppressed2.src}
        imageAlt="Black suppressed AR with magnifier and light on a showroom counter stand at Rainier Arms OKC"
        specs={[
          { label: "Display", value: "Showroom counter rifles" },
          { label: "Ask", value: contact.phoneDisplay },
        ]}
      />
      <GunsmithingPricePreview />
      <section className="container-pad grid gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-10">
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">
              Finishes and specialty machine work
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              Cerakote, pinning and welding, and slide milling are handled off site. We still manage
              the entire process from drop-off to pickup so you are not chasing vendors yourself.
              Posted bench prices start at $15. Open the{" "}
              <Link href={GUNSMITHING_PRICING_PATH} className="underline decoration-crimson/70 underline-offset-4">
                full Oklahoma City price list
              </Link>{" "}
              for every published job, or{" "}
              <a
                href={GUNSMITHING_PRICE_SHEET_HREF}
                className="underline decoration-crimson/70 underline-offset-4"
              >
                download the PDF
              </a>{" "}
              before you visit 3208 Cooke Way.
            </p>
          </article>
          <a className="btn btn-primary" href={`tel:${contact.phoneTel}`}>
            Call {contact.phoneDisplay}
          </a>
        </div>
        <aside>
          <p className="kicker mb-4">OKC details</p>
          <SpecTable
            rows={[
              { label: "Address", value: STORE_ADDRESS.full },
              { label: "Hours", value: contact.hoursDisplay },
              { label: "Phone", value: contact.phoneDisplay },
              { label: "Facility", value: "Retail showroom with an on-site bench" },
            ]}
          />
        </aside>
      </section>
      <section className="container-pad pb-20">
        <p className="kicker">FAQ</p>
        <h2 className="display mt-3 mb-8 text-[clamp(2rem,4vw,3.2rem)]">Questions we hear in store</h2>
        <FaqList items={GUNSMITHING_FAQS} />
      </section>
    </>
  );
}
