import { ServicePage } from "@/components/ServicePage";
import { STACCATO_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { SHOWCASE } from "@/lib/showcase";

export const metadata = pageMetadata({
  title: "Staccato 2011 Dealer in Oklahoma City",
  description:
    "Shop Staccato 2011 pistols at Rainier Arms OKC, 3208 Cooke Way. Optic-ready models, Nighthawk and high-end pistols, on-site setup, and Oklahoma City FFL support.",
  path: "/staccato/",
});

export default function StaccatoPage() {
  return (
    <ServicePage
      kicker="Staccato Dealer · Oklahoma City"
      title="Staccato 2011 pistols on the OKC floor"
      body="Handle optic-ready Staccato pistols in a showroom built for high-end buyers. Compare models, talk optics, and leave with a setup that matches how you shoot."
      image={SHOWCASE.staccatoPair.src}
      imageAlt={SHOWCASE.staccatoPair.alt}
      path="/staccato/"
      breadcrumbName="Staccato"
      specs={[
        { label: "Dealer", value: "Staccato 2011, Oklahoma City" },
        { label: "Also on floor", value: "Nighthawk and other high-end pistols" },
        { label: "Support", value: "Optics mounting and sight installs" },
        { label: "Address", value: "3208 Cooke Way, Oklahoma City, OK 73179" },
      ]}
      sections={[
        {
          heading: "A 2011 destination in southwest OKC",
          copy: "Rainier Arms Oklahoma City keeps Staccato at the center of the pistol counter. Demo-day booths and a deep 2011 selection make it easy to compare grip, optic cut, and intended use before you buy.",
        },
        {
          heading: "Setup after the sale",
          copy: "Our on-site gunsmiths mount optics, install sights, and help you choose a holster-ready configuration. If you want slide milling or Cerakote, we coordinate the work and keep you updated.",
        },
      ]}
      splits={[
        {
          kicker: "Staccato",
          title: "A suppressed Staccato 2011 P",
          body: "Red dot, light, and suppressor on a Staccato is the kind of complete pistol OKC customers ask to handle. We will walk you through the host and the can.",
          image: SHOWCASE.staccatoSuppressed.src,
          imageAlt: SHOWCASE.staccatoSuppressed.alt,
          specs: [
            { label: "Pistol", value: "Staccato 2011 P" },
            { label: "Kit", value: "Optic, light, suppressor" },
          ],
        },
        {
          kicker: "Custom 2011s",
          title: "Engraved steel with a Trijicon SRO",
          body: "Custom and engraved 2011s sit with the Staccato selection. If you want a pistol with finish work as serious as the trigger, start on this counter.",
          image: SHOWCASE.engraved2011.src,
          imageAlt: SHOWCASE.engraved2011.alt,
          tone: "charcoal",
          specs: [
            { label: "Pistols", value: "Custom and engraved 2011s" },
            { label: "Optic", value: "Trijicon SRO and other red dots" },
          ],
        },
      ]}
      faqs={STACCATO_FAQS}
    />
  );
}
