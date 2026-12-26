import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { STORE_FAQS } from "@/lib/faqs";
import { SHOWCASE } from "@/lib/showcase";

export const metadata: Metadata = {
  title: "Gunsmithing & Custom AR Builds in Oklahoma City",
  description:
    "On-site gunsmithing at Rainier Arms OKC: triggers, sights, optics mounting, and custom AR builds. Cerakote, pin-and-weld, and slide milling coordinated from 3208 Cooke Way.",
  alternates: { canonical: "/gunsmithing/" },
};

export default function GunsmithingPage() {
  return (
    <ServicePage
      kicker="On-Site Gunsmithing · Oklahoma City"
      title="Gunsmithing and custom AR builds in OKC"
      body="Bring the rifle or pistol to 3208 Cooke Way. We install triggers, sights, and optics, build ARs, and coordinate Cerakote, pin-and-weld, and slide milling when the job needs a specialist."
      image={SHOWCASE.customAr.src}
      imageAlt={SHOWCASE.customAr.alt}
      specs={[
        { label: "On site", value: "Triggers, sights, optics, AR builds" },
        { label: "Coordinated", value: "Cerakote, pin-and-weld, slide milling" },
        { label: "Facility", value: "Retail showroom + on-site gunsmithing" },
        { label: "Phone", value: "(405) 764-0750" },
      ]}
      sections={[
        {
          heading: "Work that happens on site",
          copy: "The most requested jobs are trigger installs, sight installs, optics mounting, and AR building services. Talk through parts in the showroom, then let the bench handle the install.",
        },
        {
          heading: "Finishes and specialty machine work",
          copy: "Cerakote, pinning and welding, and slide milling are handled off site. We still manage the entire process from drop-off to pickup so you are not chasing vendors yourself.",
        },
      ]}
      splits={[
        {
          kicker: "Custom Builds",
          title: "A finished AR on the bench",
          body: "Custom AR builds at OKC are meant to be handled. Texture, furniture, and a complete setup matter as much as the parts list.",
          image: SHOWCASE.customArSuppressed.src,
          imageAlt: SHOWCASE.customArSuppressed.alt,
          specs: [
            { label: "Builds", value: "Custom AR rifles and pistols" },
            { label: "On site", value: "Optics, lights, triggers" },
          ],
        },
        {
          kicker: "Showroom Rifles",
          title: "Counter displays ready to compare",
          body: "Olive-stock ARs and suppressed hosts sit on the OKC counter so you can compare optic height, light placement, and furniture before the gunsmith starts work.",
          image: SHOWCASE.showroomRifle.src,
          imageAlt: SHOWCASE.showroomRifle.alt,
          tone: "charcoal",
          specs: [
            { label: "Display", value: "Showroom counter rifles" },
            { label: "Ask", value: "(405) 764-0750" },
          ],
        },
      ]}
      faqs={STORE_FAQS.filter((faq) =>
        ["gunsmith", "hours", "located", "showroom"].some((key) =>
          `${faq.question} ${faq.answer}`.toLowerCase().includes(key),
        ),
      ).slice(0, 4)}
    />
  );
}
