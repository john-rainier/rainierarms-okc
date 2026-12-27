import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PhotoMosaic } from "@/components/PhotoMosaic";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { SHOWROOM_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, faqSchema } from "@/lib/schema";
import { BUILD_GALLERY, SHOWCASE } from "@/lib/showcase";
import { STORE_PHONE_DISPLAY } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "OKC Showroom, Custom Builds & Featured Firearms",
  description:
    "Tour the Rainier Arms Oklahoma City showroom at 3208 Cooke Way. Custom AR builds, suppressed rifles, Staccato and custom 2011s, and a packed optics counter.",
  path: "/showroom/",
});

export default function ShowroomPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(SHOWROOM_FAQS),
          breadcrumbListSchema([
            { name: "Home", path: "/" },
            { name: "Showroom", path: "/showroom/" },
          ]),
        ]}
      />
      <PageHero
        kicker="Flagship Showroom · Oklahoma City"
        title="Oklahoma City Gun Store Showroom & Custom Builds"
        body="Walk the OKC floor for custom ARs, suppressed rifles, Staccato and engraved 2011s, and a glass counter packed with optics."
        image={SHOWCASE.showroomCounter.src}
        imageAlt={SHOWCASE.showroomCounter.alt}
      />
      <VisitBar />

      <SplitSection
        kicker="01  /  Custom ARs"
        title="Textured builds with a hard-use finish"
        body="Custom AR work at OKC starts with the rifle in your hands. Compare furniture, triggers, and furniture texture, then let the bench finish the setup."
        image={SHOWCASE.customAr.src}
        imageAlt={SHOWCASE.customAr.alt}
        href="/gunsmithing/"
        cta="Talk Builds"
        specs={[
          { label: "Platform", value: "Custom AR rifles" },
          { label: "On site", value: "Triggers, sights, optics" },
          { label: "Ask", value: STORE_PHONE_DISPLAY },
        ]}
      />

      <SplitSection
        reverse
        tone="charcoal"
        kicker="02  /  Suppressed Hosts"
        title="Tan suppressed AR and pistol pairing"
        body="A suppressed rifle and matching pistol on the bench is the kind of setup OKC customers come to handle. We help you match host, can, optic, and light."
        image={SHOWCASE.customArSuppressed.src}
        imageAlt={SHOWCASE.customArSuppressed.alt}
        href="/suppressors/"
        cta="NFA Counter"
        specs={[
          { label: "Hosts", value: "Suppressed rifles and pistols" },
          { label: "Support", value: "Mounts, lights, paperwork" },
          { label: "Ask", value: STORE_PHONE_DISPLAY },
        ]}
      />

      <SplitSection
        kicker="03  /  Studio Builds"
        title="FDE suppressed rifle, ready to run"
        body="Some builds are finished to a studio standard: FDE furniture, a compact optic, a light, and a can that belongs on the gun. See current examples on the OKC floor."
        image={SHOWCASE.customArStudio.src}
        imageAlt={SHOWCASE.customArStudio.alt}
        specs={[
          { label: "Finish", value: "FDE custom AR" },
          { label: "Kit", value: "Optic, light, suppressor" },
          { label: "Where", value: "3208 Cooke Way" },
        ]}
      />

      <SplitSection
        reverse
        tone="charcoal"
        kicker="04  /  Showroom Rifles"
        title="Suppressed rifles on the Rainier mat"
        body="Counter displays put the rifle at eye level with the gun wall behind it. Handle the host, check the can, and talk through the rest of the kit with the floor team."
        image={SHOWCASE.showroomSuppressed2.src}
        imageAlt={SHOWCASE.showroomSuppressed2.alt}
        specs={[
          { label: "Display", value: "Showroom counter stands" },
          { label: "Kit", value: "Magnifier, light, suppressor" },
          { label: "Ask", value: STORE_PHONE_DISPLAY },
        ]}
      />

      <SplitSection
        tone="bone"
        kicker="05  /  Staccato"
        title="Two Staccatos, one with a weapon light"
        body="Staccato 2011 pistols are a core OKC draw. Compare a clean pair on the mat, then add a light, optic, or suppressor with the gunsmith team."
        image={SHOWCASE.staccatoPair.src}
        imageAlt={SHOWCASE.staccatoPair.alt}
        href="/staccato/"
        cta="Staccato Dealer"
        specs={[
          { label: "Dealer", value: "Staccato 2011" },
          { label: "Setup", value: "Lights, optics, suppressors" },
          { label: "Ask", value: STORE_PHONE_DISPLAY },
        ]}
      />

      <SplitSection
        reverse
        kicker="06  /  Custom 2011s"
        title="Engraved steel and optic-ready slides"
        body="Custom and engraved 2011s sit beside the Staccato counter. If you want a pistol that looks as considered as it shoots, start here."
        image={SHOWCASE.engraved2011.src}
        imageAlt={SHOWCASE.engraved2011.alt}
        specs={[
          { label: "Pistols", value: "Custom and engraved 2011s" },
          { label: "Optics", value: "Red-dot ready slides" },
          { label: "Ask", value: STORE_PHONE_DISPLAY },
        ]}
      />

      <PhotoMosaic
        kicker="Gallery"
        title="Custom builds and product photos"
        images={BUILD_GALLERY}
      />

      <section className="container-pad pb-20 pt-16">
        <p className="kicker">FAQ</p>
        <h2 className="display mt-3 mb-8 text-[clamp(2rem,4vw,3.2rem)]">Questions we hear in store</h2>
        <FaqList items={SHOWROOM_FAQS} />
      </section>
    </>
  );
}
