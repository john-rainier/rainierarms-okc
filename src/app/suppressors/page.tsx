import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { STORE_FAQS } from "@/lib/faqs";
import { SHOWCASE } from "@/lib/showcase";

export const metadata: Metadata = {
  title: "Suppressors & NFA Dealer in Oklahoma City",
  description:
    "Buy suppressors in Oklahoma City at Rainier Arms OKC. NFA paperwork support, SilencerCo and other top cans, mounts, and in-store guidance at 3208 Cooke Way.",
  alternates: { canonical: "/suppressors/" },
};

export default function SuppressorsPage() {
  return (
    <ServicePage
      kicker="NFA · Suppressors · Oklahoma City"
      title="Suppressors and NFA support in OKC"
      body="Shop a working suppressor counter with SilencerCo and other proven cans, then get a clear walkthrough of current federal paperwork before you file."
      image={SHOWCASE.showroomSuppressed1.src}
      imageAlt={SHOWCASE.showroomSuppressed1.alt}
      specs={[
        { label: "Service", value: "Suppressor and NFA dealer" },
        { label: "Brands", value: "SilencerCo and other premium cans" },
        { label: "Add-ons", value: "Mounts, muzzle devices, pin-and-weld coordination" },
        { label: "Address", value: "3208 Cooke Way, Oklahoma City, OK 73179" },
      ]}
      sections={[
        {
          heading: "Quiet power, explained in person",
          copy: "Suppressors change recoil, flash, and the way a rifle or pistol feels on the gun. Our team helps you match caliber, host, and mount so the can you buy is the can you will actually run.",
        },
        {
          heading: "Paperwork without the runaround",
          copy: "Federal rules still apply even when tax-stamp costs change. We walk Oklahoma City buyers through the current process, realistic timelines, and what to bring on pickup day.",
        },
      ]}
      splits={[
        {
          kicker: "Showroom Hosts",
          title: "Suppressed rifles on the Rainier mat",
          body: "See the can on the gun, not just on a shelf. OKC counter displays put suppressed rifles in front of the gun wall so you can judge length, balance, and furniture.",
          image: SHOWCASE.showroomSuppressed2.src,
          imageAlt: SHOWCASE.showroomSuppressed2.alt,
          specs: [
            { label: "Display", value: "Showroom suppressed rifles" },
            { label: "Kit", value: "Magnifier, light, can" },
          ],
        },
        {
          kicker: "Complete Setups",
          title: "FDE suppressed AR, optic, and light",
          body: "A finished suppressed rifle is easier to understand in person. Compare a studio-clean FDE host with the rifles already staged on the OKC floor.",
          image: SHOWCASE.customArStudio.src,
          imageAlt: SHOWCASE.customArStudio.alt,
          tone: "charcoal",
          specs: [
            { label: "Host", value: "FDE suppressed AR" },
            { label: "Add-ons", value: "Optic and light" },
          ],
        },
      ]}
      faqs={STORE_FAQS.filter((faq) =>
        ["suppressor", "gunsmith", "hours", "located"].some((key) =>
          `${faq.question} ${faq.answer}`.toLowerCase().includes(key),
        ),
      ).slice(0, 4)}
    />
  );
}
