import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { STORE_FAQS } from "@/lib/faqs";
import { SHOWCASE } from "@/lib/showcase";

export const metadata: Metadata = {
  title: "FFL Transfers in Oklahoma City",
  description:
    "Transfer a firearm to Rainier Arms OKC at 3208 Cooke Way, Oklahoma City. Call (405) 764-0750 before you ship. Mon–Sat 10–6 CT.",
  alternates: { canonical: "/ffl-transfers/" },
};

export default function FflTransfersPage() {
  return (
    <ServicePage
      kicker="FFL Transfers · Oklahoma City"
      title="Ship it to Rainier Arms OKC"
      body="Bought a firearm online or from another dealer? Have it sent to our Oklahoma City FFL. Call ahead so we can confirm the firearm, the sending party, and what you need to bring."
      image={SHOWCASE.showroomCounter.src}
      imageAlt={SHOWCASE.showroomCounter.alt}
      specs={[
        { label: "FFL", value: "Inbound transfers accepted" },
        { label: "Call first", value: "(405) 764-0750" },
        { label: "Bring", value: "Government ID and any required paperwork" },
        { label: "Hours", value: "Mon–Sat 10:00 AM – 6:00 PM CT" },
      ]}
      sections={[
        {
          heading: "A clean transfer process",
          copy: "Give the seller our store name and address: Rainier Arms OKC, 3208 Cooke Way, Oklahoma City, OK 73179. Once the firearm arrives, we will contact you for pickup during posted hours.",
        },
        {
          heading: "While you are here",
          copy: "Most transfer customers also use the visit to handle optics, magazines, or a suppressor conversation. The showroom is built for that kind of one-stop stop.",
        },
      ]}
      faqs={STORE_FAQS.filter((faq) =>
        ["transfer", "hours", "located", "showroom"].some((key) =>
          `${faq.question} ${faq.answer}`.toLowerCase().includes(key),
        ),
      ).slice(0, 4)}
    />
  );
}
