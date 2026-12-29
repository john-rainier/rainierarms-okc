import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { getStoreContact } from "@/lib/cms";
import { SUPPRESSOR_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, faqSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { TRANSFER_FEES } from "@/lib/site-config";

const PAGE_TITLE = "Buy a Suppressor in Oklahoma City, OK | 4473, Same Day | Rainier Arms OKC";
const PAGE_DESCRIPTION =
  "Buy a suppressor in Oklahoma City at Rainier Arms OKC. Eligible buyers complete Form 4473 and a NICS check, then take an in-stock suppressor home the same day.";

export const metadata = pageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/suppressors/",
  absoluteTitle: true,
  image: SHOWCASE.suppressors.src,
});

const STEPS = [
  {
    number: "01",
    title: "Pick your can",
    copy: "Choose a suppressor on the OKC counter, or have a seller ship one to Rainier Arms OKC. Staff can help match the can to the host gun.",
  },
  {
    number: "02",
    title: "Fill out Form 4473",
    copy: "Complete ATF Form 4473 at the counter and bring a valid government photo ID. This is the same federal form used for a handgun or rifle purchase.",
  },
  {
    number: "03",
    title: "Pass the NICS background check",
    copy: "Staff run the NICS background check. The sale still depends on standard federal and Oklahoma firearm eligibility and a proceed result.",
  },
  {
    number: "04",
    title: "Take an in-stock suppressor home",
    copy: "After NICS approval, eligible buyers can take an in-stock suppressor home the same day during posted store hours.",
  },
] as const;

export default async function SuppressorsPage() {
  const contact = await getStoreContact();

  return (
    <>
      <JsonLd
        data={[
          faqSchema(SUPPRESSOR_FAQS),
          breadcrumbListSchema([
            { name: "Home", path: "/" },
            { name: "Suppressors", path: "/suppressors/" },
          ]),
        ]}
      />
      <PageHero
        kicker="Form 4473 · Oklahoma City"
        title="Buy a suppressor in Oklahoma City, OK"
        body="Rainier Arms OKC is an authorized dealer for SilencerCo, HUXWRX, Dead Air, and SureFire. Eligible buyers complete Form 4473 and a NICS background check, then take an in-stock suppressor home the same day."
        image={SHOWCASE.suppressors.src}
        imageAlt={SHOWCASE.suppressors.alt}
        showDirections={false}
      />
      <VisitBar />

      <section className="border-b border-hairline">
        <div className="container-pad py-16">
          <p className="kicker">Plain English</p>
          <h2 className="display mt-3 max-w-3xl text-[clamp(1.8rem,4vw,3.2rem)]">
            How a 4473 suppressor sale works in Oklahoma City
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-[26px] text-bone/80">
            This is the shop-floor version for eligible Oklahoma buyers. Form 4473 and NICS still
            apply, just like buying a handgun or rifle. This page is shop process, not legal advice.
          </p>
          <ol className="mt-10 grid gap-8 md:grid-cols-2">
            {STEPS.map((step) => (
              <li key={step.number} className="border-t border-hairline pt-5">
                <p className="kicker">{step.number}</p>
                <h3 className="display mt-3 text-[clamp(1.4rem,3vw,2rem)]">{step.title}</h3>
                <p className="mt-3 max-w-xl text-base leading-[26px] text-bone/80">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SplitSection
        kicker="Authorized dealer"
        title="SilencerCo, HUXWRX, Dead Air, and SureFire"
        body="Rainier Arms OKC is an authorized dealer for SilencerCo, HUXWRX, Dead Air, and SureFire. See the can on the gun at the counter so you can judge length, balance, and the host before you buy."
        image={SHOWCASE.showroomSuppressed2.src}
        imageAlt={SHOWCASE.showroomSuppressed2.alt}
        specs={[
          { label: "Brands", value: "SilencerCo, HUXWRX, Dead Air, SureFire" },
          { label: "Counter", value: "Suppressor setups on the OKC floor" },
        ]}
      />
      <SplitSection
        reverse
        tone="charcoal"
        kicker="In the showroom"
        title="Compare cans on the OKC floor"
        body="A suppressor is easier to choose in person. Handle current inventory at 3208 Cooke Way and ask staff about host fit, mounts, and what to bring for Form 4473."
        image={SHOWCASE.huxwrxDemoTable.src}
        imageAlt={SHOWCASE.huxwrxDemoTable.alt}
        specs={[
          { label: "Address", value: "3208 Cooke Way, Oklahoma City, OK 73179" },
          { label: "Hours", value: contact.hoursShort },
        ]}
      />

      <section className="border-b border-hairline bg-charcoal">
        <div className="container-pad py-16">
          <p className="kicker">Published fees</p>
          <h2 className="display mt-3 max-w-3xl text-[clamp(1.8rem,4vw,3.2rem)]">
            Transfer pricing at the OKC counter
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-[26px] text-bone/80">
            A suppressor transfer on Form 4473, including one shipped in, is {TRANSFER_FEES.nfa}.
            A non-NFA firearm transfer is {TRANSFER_FEES.nonNfa}.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div className="border-t border-hairline pt-6">
              <p className="kicker">Non-NFA transfer</p>
              <p className="display mt-3 text-[clamp(2.6rem,6vw,4.4rem)]">{TRANSFER_FEES.nonNfa}</p>
              <p className="mt-2 text-base leading-[26px] text-bone/70">
                Standard firearm transfer for pistols, rifles, and shotguns that are not NFA items.
              </p>
            </div>
            <div className="border-t border-hairline pt-6">
              <p className="kicker">NFA transfer</p>
              <p className="display mt-3 text-[clamp(2.6rem,6vw,4.4rem)]">{TRANSFER_FEES.nfa}</p>
              <p className="mt-2 text-base leading-[26px] text-bone/70">
                For suppressor transfers on Form 4473, including ones shipped in, plus SBRs, SBSs, and optional Form 4 filings.
              </p>
            </div>
          </div>
          <p className="mt-8 max-w-2xl text-base leading-[26px] text-bone/80">
            Call{" "}
            <a className="tap-link underline underline-offset-4" href={`tel:${contact.phoneTel}`}>
              {contact.phoneDisplay}
            </a>{" "}
            before an item ships so we can confirm we can accept it.
          </p>
        </div>
      </section>

      <section className="container-pad pb-20 pt-16">
        <p className="kicker">FAQ</p>
        <h2 className="display mt-3 mb-8 text-[clamp(2rem,4vw,3.2rem)]">
          Suppressor questions in Oklahoma City
        </h2>
        <FaqList items={SUPPRESSOR_FAQS} />
      </section>
    </>
  );
}
