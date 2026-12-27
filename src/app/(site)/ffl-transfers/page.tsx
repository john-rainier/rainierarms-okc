import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SpecTable } from "@/components/SpecTable";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { getStoreContact } from "@/lib/cms";
import { FFL_TRANSFER_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, faqSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { TRANSFER_FEES } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "FFL Transfers in Oklahoma City",
  description:
    "Transfer a firearm to Rainier Arms OKC at 3208 Cooke Way. Non-NFA transfers are $35. NFA / Class 3 transfers are $75. Call (405) 764-0750 before you ship. Mon–Sat 10–6 CT.",
  path: "/ffl-transfers/",
});

export default async function FflTransfersPage() {
  const contact = await getStoreContact();

  return (
    <>
      <JsonLd
        data={[
          faqSchema(FFL_TRANSFER_FAQS),
          breadcrumbListSchema([
            { name: "Home", path: "/" },
            { name: "FFL Transfers", path: "/ffl-transfers/" },
          ]),
        ]}
      />
      <PageHero
        kicker="FFL Transfers · Oklahoma City"
        title="Oklahoma City FFL Transfers ($35 Firearm / $75 NFA)"
        body="Bought a firearm online or from another dealer? Have it sent to our Oklahoma City FFL. Non-NFA firearm transfers are $35. NFA / Class 3 transfers are $75. Call ahead so we can confirm the firearm, the sending party, and what you need to bring."
        image={SHOWCASE.showroomCounter.src}
        imageAlt={SHOWCASE.showroomCounter.alt}
      />
      <VisitBar />

      <section className="border-b border-hairline bg-charcoal">
        <div className="container-pad grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="kicker">OKC transfer fees</p>
            <h2 className="display mt-4 max-w-3xl text-[clamp(2.2rem,5vw,4.2rem)]">
              Clear pricing before you ship
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-bone/80">
              Rainier Arms OKC posts the transfer fee up front. A standard non-NFA firearm transfer is{" "}
              {TRANSFER_FEES.nonNfa}. An NFA / Class 3 transfer for suppressors, SBRs, and similar
              items is {TRANSFER_FEES.nfa}. Call{" "}
              <a className="tap-link underline underline-offset-4" href={`tel:${contact.phoneTel}`}>
                {contact.phoneDisplay}
              </a>{" "}
              before the firearm leaves the seller so we can confirm it is a transfer we can accept.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div className="border-t border-hairline pt-6">
                <p className="kicker min-h-[2.6rem]">{TRANSFER_FEES.nonNfaLabel}</p>
                <p className="display mt-3 text-[clamp(3rem,6vw,4.8rem)]">{TRANSFER_FEES.nonNfa}</p>
                <p className="mt-2 text-sm text-bone/70">Pistols, rifles, and shotguns</p>
              </div>
              <div className="border-t border-hairline pt-6">
                <p className="kicker min-h-[2.6rem]">NFA / Class 3 Transfer</p>
                <p className="display mt-3 text-[clamp(3rem,6vw,4.8rem)]">{TRANSFER_FEES.nfa}</p>
                <p className="mt-2 text-sm text-bone/70">Suppressors, SBRs, etc.</p>
              </div>
            </div>
          </div>
          <SpecTable
            rows={[
              { label: TRANSFER_FEES.nonNfaLabel, value: TRANSFER_FEES.nonNfa },
              { label: TRANSFER_FEES.nfaLabel, value: TRANSFER_FEES.nfa },
              { label: "FFL", value: "Inbound transfers accepted" },
              { label: "Call first", value: contact.phoneDisplay },
              { label: "Bring", value: "Government ID and any required paperwork" },
              { label: "Hours", value: contact.hoursDisplay },
            ]}
          />
        </div>
      </section>

      <SplitSection
        kicker="The Process"
        title="A clean transfer from ship to pickup"
        body="Give the seller our store name and address: Rainier Arms OKC, 3208 Cooke Way, Oklahoma City, OK 73179. Once the firearm arrives, we will contact you for pickup during posted hours. Bring a government ID and complete the required paperwork in store."
        image={SHOWCASE.packedShowroomCounter.src}
        imageAlt={SHOWCASE.packedShowroomCounter.alt}
        specs={[
          { label: "Non-NFA", value: `${TRANSFER_FEES.nonNfa} firearm transfer` },
          { label: "NFA / Class 3", value: `${TRANSFER_FEES.nfa} suppressor, SBR, and similar` },
          { label: "Address", value: "3208 Cooke Way, Oklahoma City, OK 73179" },
          { label: "Phone", value: contact.phoneDisplay },
        ]}
      />

      <SplitSection
        reverse
        tone="charcoal"
        kicker="While You Are Here"
        title="Transfers, optics, and a suppressor conversation"
        body="Most transfer customers also use the visit to handle optics, magazines, or a suppressor conversation. The showroom is built for that kind of one-stop stop. NFA / Class 3 transfers, including suppressors and SBRs, are $75."
        image={SHOWCASE.suppressors.src}
        imageAlt={SHOWCASE.suppressors.alt}
        href="/suppressors/"
        cta="Suppressors & NFA"
        specs={[
          { label: "Non-NFA transfer", value: TRANSFER_FEES.nonNfa },
          { label: "NFA / Class 3 transfer", value: TRANSFER_FEES.nfa },
          { label: "Hours", value: contact.hoursShort },
          { label: "Ask", value: contact.phoneDisplay },
        ]}
      />

      <section className="container-pad grid gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-10">
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">What the fees cover</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              The {TRANSFER_FEES.nonNfa} non-NFA fee is for a standard firearm transfer: pistols,
              rifles, and shotguns that are not NFA items. The {TRANSFER_FEES.nfa} NFA / Class 3 fee
              covers suppressors, SBRs, and other NFA transfers that require Class 3 handling. Call
              ahead if you are unsure which fee applies to the item you are shipping.
            </p>
          </article>
          <article>
            <h2 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Call before you ship</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              Have the seller send the firearm to Rainier Arms OKC only after we confirm the transfer.
              We will tell you what to bring, when the item is ready, and whether the {TRANSFER_FEES.nonNfa}{" "}
              or {TRANSFER_FEES.nfa} fee applies.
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
              { label: TRANSFER_FEES.nonNfaLabel, value: TRANSFER_FEES.nonNfa },
              { label: TRANSFER_FEES.nfaLabel, value: TRANSFER_FEES.nfa },
              { label: "Call first", value: contact.phoneDisplay },
              { label: "Hours", value: contact.hoursDisplay },
            ]}
          />
        </aside>
      </section>

      <section className="container-pad pb-20">
        <p className="kicker">FAQ</p>
        <h2 className="display mt-3 mb-8 text-[clamp(2rem,4vw,3.2rem)]">Questions we hear in store</h2>
        <FaqList items={FFL_TRANSFER_FAQS} />
      </section>
    </>
  );
}
